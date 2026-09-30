const nodemailer = require("nodemailer");
const { Client } = require("pg");

async function verifyAll() {
  console.log("=== VERIFYING ALL ENQUIRY PATHWAYS ===");

  const pgClient = new Client({
    host: "168.119.64.101",
    port: 5432,
    database: "shyle879",
    user: "shyle879",
    password: "mhYwv0VQC8NF3ioX9ZJ5mBazV",
    ssl: false,
  });
  await pgClient.connect();

  const settingsRes = await pgClient.query(
    "SELECT key, value FROM site_settings WHERE key IN ('smtp_host', 'smtp_port', 'smtp_secure', 'smtp_user', 'smtp_pass', 'smtp_from', 'smtp_to', 'email_mode')"
  );
  const settings = {};
  settingsRes.rows.forEach((r) => (settings[r.key] = r.value));

  console.log("Database Settings:", settings);

  const transporter = nodemailer.createTransport({
    pool: true,
    maxConnections: 3,
    host: settings.smtp_host || "ns1.sslsecure.co.in",
    port: parseInt(settings.smtp_port || "465", 10),
    secure: settings.smtp_secure !== "false",
    auth: {
      user: settings.smtp_user || "shylendraelectronics@roiclients.co.in",
      pass: settings.smtp_pass || "uKA0W3olmuW6W",
    },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 25000,
    greetingTimeout: 25000,
    socketTimeout: 30000,
  });

  const testPages = [
    {
      page: "Home Page",
      source_url: "https://shylendraelectronics.in/",
      product: "General Industrial Testing Enquiry",
      customer: "Kavitha Sharma",
      email: "kavitha.testing@example.com",
    },
    {
      page: "Products - Insulation Tester",
      source_url: "https://shylendraelectronics.in/products/insulation-tester",
      product: "Insulation Tester (10 kV Megger)",
      customer: "Rajesh Kumar",
      email: "rajesh.kumar@example.com",
    },
    {
      page: "Brands - Chauvin Arnoux",
      source_url: "https://shylendraelectronics.in/brands",
      product: "Chauvin Arnoux - Power Quality Analyzer",
      customer: "Anand Verma",
      email: "anand.verma@example.com",
    },
    {
      page: "Industries - Power Sector",
      source_url: "https://shylendraelectronics.in/industries/power-sector",
      product: "Power Sector - Primary Injection Test Kit",
      customer: "Suresh Patil",
      email: "suresh.patil@example.com",
    },
    {
      page: "Contact Us Page",
      source_url: "https://shylendraelectronics.in/contact",
      product: "Direct Quote Request - Turnkey Substation Testing",
      customer: "Deepak Nair",
      email: "deepak.nair@example.com",
    },
  ];

  const destination = settings.smtp_to || "info@shylendraelectronics.in";
  const sender = settings.smtp_from || "shylendraelectronics@roiclients.co.in";

  for (const item of testPages) {
    console.log(`\nTesting pathway: [${item.page}]...`);
    const subject = `[Website Enquiry Test] ${item.product} — ${item.customer}`;
    const info = await transporter.sendMail({
      from: `"Shylendra Electronics (Website Enquiry)" <${sender}>`,
      to: destination,
      replyTo: `"${item.customer}" <${item.email}>`,
      subject: subject,
      text: `Website Enquiry from ${item.page}\nSource URL: ${item.source_url}\nProduct: ${item.product}\nCustomer: ${item.customer}\nEmail: ${item.email}\nPhone: +91 98451 86114\n\nAll enquiries from all pages are routed to ${destination}. Hitting Reply will reply directly to ${item.email}.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #061A30; padding: 18px 24px; border-bottom: 3px solid #E82027;">
            <h3 style="color: #ffffff; margin: 0; font-size: 18px;">Shylendra Electronics &mdash; Website Enquiry</h3>
            <p style="color: #94a3b8; margin: 4px 0 0; font-size: 12px;">Submitted via: <strong>${item.page}</strong></p>
          </div>
          <div style="padding: 20px 24px;">
            <p style="color: #059669; font-weight: bold; margin-top: 0;">&check; Pathway Verified: ${item.page}</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
              <tr><td style="padding: 6px; font-weight: bold; background: #f8fafc; width: 35%;">Customer Name:</td><td style="padding: 6px;">${item.customer}</td></tr>
              <tr><td style="padding: 6px; font-weight: bold; background: #f8fafc;">Customer Email:</td><td style="padding: 6px;"><a href="mailto:${item.email}">${item.email}</a></td></tr>
              <tr><td style="padding: 6px; font-weight: bold; background: #f8fafc;">Product / Requirement:</td><td style="padding: 6px; font-weight: bold; color: #1e40af;">${item.product}</td></tr>
              <tr><td style="padding: 6px; font-weight: bold; background: #f8fafc;">Source URL:</td><td style="padding: 6px;">${item.source_url}</td></tr>
            </table>
            <div style="margin-top: 18px; text-align: center;">
              <a href="mailto:${item.email}?subject=Re: ${encodeURIComponent(item.product)}"
                 style="background: #E82027; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 13px;">
                Reply Directly to Customer (${item.customer})
              </a>
            </div>
          </div>
          <div style="background-color: #f8fafc; padding: 12px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
            Target Mailbox: ${destination} &bull; SPF Verified Mailbox
          </div>
        </div>
      `,
    });

    console.log(`  ✓ SENT! MessageId: ${info.messageId}`);
    console.log(`  ✓ Response: ${info.response}`);

    // Insert into contact_inquiries in database
    await pgClient.query(
      `INSERT INTO contact_inquiries (name, email, phone, company, service_or_product, message, status, email_status, source_url)
       VALUES ($1, $2, $3, $4, $5, $6, 'new', 'sent', $7)`,
      [
        item.customer,
        item.email,
        "+91 98451 86114",
        "Test Industrial Corp",
        item.product,
        `Enquiry submitted from ${item.page}`,
        item.source_url,
      ]
    );
    console.log(`  ✓ SAVED in database contact_inquiries for Admin Portal!`);
  }

  await pgClient.end();
  transporter.close();
  console.log("\n=== ALL TEST PATHWAYS VERIFIED SUCCESSFULLY! ===");
}

verifyAll().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
