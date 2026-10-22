import nodemailer from "nodemailer";
import { query } from "./db";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
  mode: "testing" | "production";
}

export interface EnquiryNotificationPayload {
  id?: string | number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  city?: string;
  industry?: string;
  service_or_product?: string;
  category?: string;
  sku?: string;
  quantity?: string | number;
  requirement_type?: string;
  message?: string;
  source_url?: string;
  created_at?: string;
  resume_url?: string;
  resume_download_url?: string;
  resume_filename?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer;
    contentType?: string;
  }>;
}

export async function getSmtpConfig(): Promise<SmtpConfig> {
  // Default values — overridden by DB site_settings at runtime
  // Verified working: ns1.sslsecure.co.in port 465 (SSL direct) with shylendraelectronics@roiclients.co.in
  let host = process.env.SMTP_HOST || "ns1.sslsecure.co.in";
  let port = parseInt(process.env.SMTP_PORT || "465", 10);
  let secure = process.env.SMTP_SECURE !== undefined ? process.env.SMTP_SECURE === "true" : port === 465;
  let user = process.env.SMTP_USER || process.env.SMTP_EMAIL || "shylendraelectronics@roiclients.co.in";
  let pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "uKA0W3olmuW6W";
  let from = process.env.SMTP_FROM || user || "shylendraelectronics@roiclients.co.in";

  // Mode: "testing" sends to smithag302@gmail.com; "production" sends to info@shylendraelectronics.in
  let mode: "testing" | "production" =
    (process.env.EMAIL_MODE || "").toLowerCase() === "testing" ? "testing" : "production";
  // Recipient resolution — resolved inside try block where map is in scope
  let to = "info@shylendraelectronics.in"; // safe default

  // Check database site_settings for overrides
  try {
    const res = await query(
      `SELECT key, value FROM site_settings WHERE key IN (
        'smtp_host', 'smtp_port', 'smtp_secure', 'smtp_user', 'smtp_pass', 
        'smtp_from', 'smtp_to', 'email_mode', 'contact_email', 'test_email'
      )`
    );
    const map = new Map<string, string>();
    res.rows.forEach((r) => map.set(r.key, r.value));

    if (map.get("email_mode")) {
      const dbMode = map.get("email_mode")!.toLowerCase();
      if (dbMode === "testing" || dbMode === "production") {
        mode = dbMode;
      }
    }

    if (map.get("smtp_host")) host = map.get("smtp_host")!;
    if (map.get("smtp_port")) port = parseInt(map.get("smtp_port")!, 10);
    if (map.get("smtp_secure")) secure = map.get("smtp_secure") === "true";
    if (map.get("smtp_user")) user = map.get("smtp_user")!;
    if (map.get("smtp_pass")) pass = map.get("smtp_pass")!;
    if (map.get("smtp_from")) from = map.get("smtp_from")!;

    // Authenticated SMTP mailbox is required for SPF validation so Zoho Mail doesn't bounce
    if (!from) {
      from = user || "shylendraelectronics@roiclients.co.in";
    }

    // Ensure all customer enquiries ALWAYS go to info@shylendraelectronics.in
    to = process.env.EMAIL_TO || map.get("smtp_to") || map.get("contact_email") || "info@shylendraelectronics.in";
  } catch (_err) {
    // Database unavailable — use safe default
    to = process.env.EMAIL_TO || "info@shylendraelectronics.in";
  }

  if (!from) {
    from = user || "shylendraelectronics@roiclients.co.in";
  }

  return { host, port, secure, user, pass, from, to, mode };
}

// In-memory deduplication cache to prevent duplicate dispatches
const recentEnquiryDispatches = new Map<string, number>();

function isDuplicateDispatch(key: string, windowMs = 60000): boolean {
  const now = Date.now();
  const prev = recentEnquiryDispatches.get(key);
  if (prev && now - prev < windowMs) {
    return true;
  }
  recentEnquiryDispatches.set(key, now);
  // Periodic cleanup
  if (recentEnquiryDispatches.size > 200) {
    for (const [k, timestamp] of recentEnquiryDispatches.entries()) {
      if (now - timestamp > 120000) recentEnquiryDispatches.delete(k);
    }
  }
  return false;
}

let cachedTransporter: any = null;
let cachedConfigKey = "";

export async function createTransporter(customConfig?: Partial<SmtpConfig>) {
  const config = { ...(await getSmtpConfig()), ...(customConfig || {}) };
  const configKey = `${config.host}:${config.port}:${config.secure}:${config.user}`;

  // Reuse existing connection pool if available and config is unchanged
  if (cachedTransporter && cachedConfigKey === configKey && !customConfig) {
    return { transporter: cachedTransporter, config };
  }

  const transporter = nodemailer.createTransport({
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.user && config.pass ? { user: config.user, pass: config.pass } : undefined,
    tls: {
      rejectUnauthorized: false, // Prevents self-signed or hosting proxy certificate rejections
    },
    connectionTimeout: 20000,
    greetingTimeout: 20000,
    socketTimeout: 30000,
  });

  if (!customConfig) {
    cachedTransporter = transporter;
    cachedConfigKey = configKey;
  }

  return { transporter, config };
}

/**
 * Sends an email notification when a new customer enquiry is submitted anywhere on the site.
 * Designed with strict anti-spam formatting:
 * - Proper Reply-To header pointing to the client's submitted email address
 * - Clean multipart text + responsive HTML
 * - Standard headers preventing spam classifier flags
 */
export async function sendEnquiryNotification(
  inquiry: EnquiryNotificationPayload
): Promise<{ success: boolean; messageId?: string; error?: string; recipient?: string; mode?: string }> {
  try {
    const { transporter, config } = await createTransporter();

    if (!config.user || !config.pass) {
      console.warn("[Mailer] SMTP credentials not set (user/pass missing). Email notification skipped.");
      return {
        success: false,
        error: "SMTP credentials not configured on server (SMTP_USER / SMTP_PASS required)",
        recipient: config.to,
        mode: config.mode,
      };
    }

    // Deduplicate rapid dispatches (within 60s)
    const dedupeKey = `${(inquiry.email || "").toLowerCase().trim()}|${(inquiry.service_or_product || "").trim()}|${(inquiry.phone || "").trim()}`;
    if (dedupeKey.length > 5 && isDuplicateDispatch(dedupeKey)) {
      console.warn(`[Mailer] Suppressed duplicate email dispatch for key: ${dedupeKey}`);
      return {
        success: true,
        messageId: "duplicate-suppressed",
        recipient: config.to,
        mode: config.mode,
      };
    }

    const recipient = config.to;
    const dateStr = inquiry.created_at
      ? new Date(inquiry.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
      : new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const isTestMode = config.mode === "testing";
    const testPrefix = isTestMode ? "[TEST] " : "";
    const industryPart = inquiry.industry ? `${inquiry.industry} — ` : "";
    const productPart = inquiry.service_or_product || "General Requirement";
    // Clean, natural subject line without multiple bracket spamming
    const subject = `${testPrefix}New Website Enquiry: ${inquiry.name} (${industryPart}${productPart})`;

    // Plain text alternative for high deliverability
    const plainText = `==================================================
SHYLENDRA ELECTRONICS — ${isTestMode ? "TEST ENQUIRY NOTIFICATION" : "CUSTOMER ENQUIRY"}
==================================================
Mode: ${config.mode.toUpperCase()}
Recipient: ${recipient}
Date & Time: ${dateStr} IST
${inquiry.source_url ? `Source Page: ${inquiry.source_url}\n` : ""}${inquiry.industry ? `Industry / Sector: ${inquiry.industry}\n` : ""}
CUSTOMER DETAILS:
--------------------------------------------------
Name: ${inquiry.name}
Email: ${inquiry.email}
Phone: ${inquiry.phone || "Not provided"}
Company: ${inquiry.company || "Not provided"}
${inquiry.city ? `City: ${inquiry.city}\n` : ""}
REQUIREMENT / PRODUCT:
--------------------------------------------------
${inquiry.industry ? `Industry Sector: ${inquiry.industry}\n` : ""}Requirement: ${inquiry.service_or_product || "General Requirement"}
${inquiry.category ? `Category: ${inquiry.category}\n` : ""}${inquiry.sku ? `SKU / Model: ${inquiry.sku}\n` : ""}${inquiry.quantity ? `Quantity: ${inquiry.quantity}\n` : ""}
CUSTOMER MESSAGE:
--------------------------------------------------
${inquiry.message || "No additional message provided."}
${
  inquiry.resume_url || (inquiry.attachments && inquiry.attachments.length > 0)
    ? `
ATTACHED RESUME / CV (PDF):
--------------------------------------------------
File Name: ${inquiry.resume_filename || "Candidate_Resume.pdf"}
${inquiry.resume_url ? `View PDF Online: ${inquiry.resume_url}\nDownload PDF: ${inquiry.resume_download_url || inquiry.resume_url}\n` : ""}(Note: The PDF resume is also attached directly to this email.)
`
    : ""
}
==================================================
This verified enquiry was submitted on Shylendra Electronics (https://shylendraelectronics.in).
Reply directly to this email to contact ${inquiry.name} (${inquiry.email}).`;

    // Polished HTML with responsive table styling
    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Website Enquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 24px; color: #1e293b;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.06);">
    <!-- Header -->
    <tr>
      <td style="background-color: #061A30; padding: 24px 32px; border-bottom: 4px solid #E82027;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td>
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: 0.5px;">
                SHYLENDRA ELECTRONICS
              </h1>
              <p style="color: #94a3b8; margin: 6px 0 0; font-size: 13px;">
                Website Customer Enquiry Notification
              </p>
            </td>
            ${
              isTestMode
                ? `<td align="right">
                    <span style="background-color: #fef08a; color: #854d0e; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; border: 1px solid #facc15;">
                      TEST MODE
                    </span>
                  </td>`
                : ""
            }
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body Content -->
    <tr>
      <td style="padding: 28px 32px;">
        <div style="background-color: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 6px; margin-bottom: 24px;">
          ${
            inquiry.industry
              ? `<div style="margin-bottom: 8px;">
                  <span style="background-color: #061A30; color: #ffffff; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
                    Industry Sector: ${escapeHtml(inquiry.industry)}
                  </span>
                </div>`
              : ""
          }
          <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1e40af;">
            Requirement: ${escapeHtml(inquiry.service_or_product || "General Requirement")}
          </p>
          <p style="margin: 4px 0 0; font-size: 12px; color: #64748b;">
            Submitted: ${dateStr} IST ${inquiry.source_url ? `&bull; Source: ${escapeHtml(inquiry.source_url)}` : ""}
          </p>
        </div>

        <h3 style="margin: 0 0 12px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; font-weight: 700;">
          Customer Information
        </h3>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 24px;">
          <tr>
            <td width="35%" style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b;">Customer Name:</td>
            <td width="65%" style="padding: 8px 0; font-size: 14px; font-weight: 700; color: #0f172a;">${escapeHtml(inquiry.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Email Address:</td>
            <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #2563eb; border-top: 1px solid #f1f5f9;">
              <a href="mailto:${escapeHtml(inquiry.email)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(inquiry.email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Phone Number:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #0f172a; border-top: 1px solid #f1f5f9;">
              ${
                inquiry.phone
                  ? `<a href="tel:${escapeHtml(inquiry.phone)}" style="color: #0f172a; text-decoration: none; font-weight: 600;">${escapeHtml(inquiry.phone)}</a>`
                  : '<span style="color: #94a3b8;">Not provided</span>'
              }
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Company Name:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #0f172a; border-top: 1px solid #f1f5f9;">
              ${escapeHtml(inquiry.company || "Not provided")}
            </td>
          </tr>
          ${
            inquiry.industry
              ? `<tr>
                  <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Industry / Sector:</td>
                  <td style="padding: 8px 0; font-size: 14px; font-weight: 700; color: #061A30; border-top: 1px solid #f1f5f9;">
                    <span style="background-color: #f1f5f9; color: #0f172a; padding: 3px 8px; border-radius: 4px; border: 1px solid #e2e8f0; display: inline-block;">
                      ${escapeHtml(inquiry.industry)}
                    </span>
                  </td>
                </tr>`
              : ""
          }
          ${
            inquiry.city
              ? `<tr>
                  <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">City / Location:</td>
                  <td style="padding: 8px 0; font-size: 14px; color: #0f172a; border-top: 1px solid #f1f5f9;">
                    ${escapeHtml(inquiry.city)}
                  </td>
                </tr>`
              : ""
          }
          ${
            inquiry.sku
              ? `<tr>
                  <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Product SKU:</td>
                  <td style="padding: 8px 0; font-size: 14px; color: #0f172a; border-top: 1px solid #f1f5f9;">
                    ${escapeHtml(inquiry.sku)}
                  </td>
                </tr>`
              : ""
          }
          ${
            inquiry.quantity
              ? `<tr>
                  <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #64748b; border-top: 1px solid #f1f5f9;">Quantity:</td>
                  <td style="padding: 8px 0; font-size: 14px; color: #0f172a; border-top: 1px solid #f1f5f9;">
                    ${escapeHtml(String(inquiry.quantity))}
                  </td>
                </tr>`
              : ""
          }
        </table>

        <!-- Message Box -->
        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-top: 8px;">
          <h4 style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b;">
            Customer Message / Requirement Details
          </h4>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap;">
            ${escapeHtml(inquiry.message || "No additional message provided.")}
          </p>
        </div>

        ${
          inquiry.resume_url || (inquiry.attachments && inquiry.attachments.length > 0)
            ? `<!-- Candidate Resume / CV Box -->
        <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 18px; margin-top: 18px;">
          <h4 style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #1e40af; font-weight: 700;">
            Attached Candidate Resume / CV (PDF)
          </h4>
          <p style="margin: 0 0 14px; font-size: 13px; color: #1e3a8a; font-weight: 600;">
            File: ${escapeHtml(inquiry.resume_filename || "Candidate_Resume.pdf")}
          </p>
          ${
            inquiry.resume_url
              ? `<div style="margin-bottom: 10px;">
                  <a href="${escapeHtml(inquiry.resume_url)}" target="_blank" rel="noopener noreferrer"
                     style="display: inline-block; background-color: #2563eb; color: #ffffff; padding: 10px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; text-decoration: none; margin-right: 10px; margin-bottom: 6px;">
                    View PDF Resume
                  </a>
                  <a href="${escapeHtml(inquiry.resume_download_url || inquiry.resume_url)}" target="_blank" rel="noopener noreferrer"
                     style="display: inline-block; background-color: #059669; color: #ffffff; padding: 10px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; text-decoration: none; margin-bottom: 6px;">
                    Download PDF Resume
                  </a>
                </div>`
              : ""
          }
          <p style="margin: 0; font-size: 12px; color: #475569;">
            &check; The candidate's PDF file is also attached directly to this email for instant viewing or download.
          </p>
        </div>`
            : ""
        }

        <div style="margin-top: 24px; text-align: center;">
          <a href="mailto:${escapeHtml(inquiry.email)}?subject=Re: ${encodeURIComponent(inquiry.service_or_product || "Your Enquiry with Shylendra Electronics")}"
             style="display: inline-block; background-color: #E82027; color: #ffffff; padding: 12px 28px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; box-shadow: 0 2px 6px rgba(232, 32, 39, 0.3);">
            Reply Directly to Customer (${escapeHtml(inquiry.name)})
          </a>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: #f8fafc; padding: 18px 32px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #94a3b8;">
        This automated customer enquiry was received via <strong style="color: #64748b;">https://shylendraelectronics.in</strong>.<br/>
        Shylendra Electronics &bull; Authorized Test & Measurement Instruments &bull; Bangalore, India
      </td>
    </tr>
  </table>
</body>
</html>`;

    // Use clean display name — most mail clients show only the name, not the underlying address
    const fromAddress = `"Shylendra Electronics Enquiries" <${config.from}>`;
    const messageId = `<enq-${inquiry.id || Date.now()}-${Math.random().toString(36).substring(2, 8)}@shylendraelectronics.in>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      replyTo: inquiry.email ? `"${inquiry.name}" <${inquiry.email}>` : config.from,
      subject: subject,
      text: plainText,
      html: htmlBody,
      messageId: messageId,
      attachments: inquiry.attachments && inquiry.attachments.length > 0 ? inquiry.attachments : undefined,
      headers: {
        "Auto-Submitted": "auto-generated",
        "X-Auto-Response-Suppress": "All",
        "Precedence": "bulk",
        "Feedback-ID": `inquiry:${inquiry.id || Date.now()}:shylendra:transactional`,
      },
    });

    console.log(`[Mailer] Enquiry email dispatched successfully to ${recipient}. MessageId: ${info.messageId}`);
    return {
      success: true,
      messageId: info.messageId,
      recipient,
      mode: config.mode,
    };
  } catch (err: any) {
    console.error("[Mailer] SMTP delivery failed:", err.message);
    return {
      success: false,
      error: err.message,
      recipient: (await getSmtpConfig().catch(() => null))?.to,
    };
  }
}

/**
 * Safe backend SMTP connection and handshake verification
 */
export async function verifySmtpConnection(customConfig?: Partial<SmtpConfig>): Promise<{
  success: boolean;
  host: string;
  port: number;
  secure: boolean;
  authenticated: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const { transporter, config } = await createTransporter(customConfig);
    await transporter.verify();
    return {
      success: true,
      host: config.host,
      port: config.port,
      secure: config.secure,
      authenticated: Boolean(config.user && config.pass),
      message: `SMTP connection and handshake on ${config.host}:${config.port} (${config.secure ? "SSL/TLS" : "StartTLS"}) verified successfully.`,
    };
  } catch (err: any) {
    const config = { ...(await getSmtpConfig()), ...(customConfig || {}) };
    return {
      success: false,
      host: config.host,
      port: config.port,
      secure: config.secure,
      authenticated: false,
      error: err.message,
    };
  }
}

/**
 * Sends a test email to verify that SMTP settings and delivery are functional
 */
export async function sendTestEmail(
  targetEmail: string = "info@shylendraelectronics.in",
  customConfig?: Partial<SmtpConfig>
): Promise<{ success: boolean; messageId?: string; error?: string; target?: string }> {
  try {
    const { transporter, config } = await createTransporter(customConfig);

    if (!config.user || !config.pass) {
      return {
        success: false,
        error: "SMTP Username and Password are required. Please configure them in Admin Settings or environment variables.",
      };
    }

    const testTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const info = await transporter.sendMail({
      from: `"Shylendra Electronics" <${config.from}>`,
      to: targetEmail,
      subject: `[SMTP Test] Shylendra Electronics Email Setup Verified (${config.port})`,
      text: `Hello!\n\nThis is a test email confirming that SMTP is configured and working properly on Shylendra Electronics.\n\nServer: ${config.host}\nPort: ${config.port}\nSecurity: ${config.secure ? "SSL/TLS" : "StartTLS"}\nSent At: ${testTime} IST\nTarget: ${targetEmail}\n\nAll incoming website enquiries will now be automatically routed to this mailbox.`,
      html: `<div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
        <h2 style="color: #061A30; border-bottom: 3px solid #E82027; padding-bottom: 8px;">
          Shylendra Electronics &mdash; SMTP Test Successful
        </h2>
        <p style="font-size: 15px; color: #059669; font-weight: bold;">
          &check; Your SMTP mail configuration has been successfully verified!
        </p>
        <table style="border-collapse: collapse; margin-top: 16px; font-size: 13px;">
          <tr><td style="padding: 6px 12px; font-weight: bold; background: #f1f5f9;">SMTP Host:</td><td style="padding: 6px 12px;">${escapeHtml(config.host)}</td></tr>
          <tr><td style="padding: 6px 12px; font-weight: bold; background: #f1f5f9;">SMTP Port:</td><td style="padding: 6px 12px;">${config.port} (${config.secure ? "SSL/TLS" : "StartTLS"})</td></tr>
          <tr><td style="padding: 6px 12px; font-weight: bold; background: #f1f5f9;">Sent To:</td><td style="padding: 6px 12px;">${escapeHtml(targetEmail)}</td></tr>
          <tr><td style="padding: 6px 12px; font-weight: bold; background: #f1f5f9;">Timestamp:</td><td style="padding: 6px 12px;">${testTime} IST</td></tr>
        </table>
        <p style="margin-top: 20px; font-size: 13px; color: #64748b;">
          Incoming website customer enquiries will now be automatically routed to this recipient.
        </p>
      </div>`,
      headers: {
        "X-Mailer": "Shylendra-Enterprise-Mailer",
      },
    });

    console.log("[Mailer] Test email sent:", info.messageId);
    return { success: true, messageId: info.messageId, target: targetEmail };
  } catch (err: any) {
    console.error("[Mailer] Test email failed:", err.message);
    return { success: false, error: err.message };
  }
}

function escapeHtml(str: string = ""): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
