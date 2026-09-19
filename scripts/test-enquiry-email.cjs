/**
 * End-to-end test: simulates a customer enquiry and sends the full
 * notification email to info@shylendraelectronics.in
 */
const nodemailer = require('nodemailer');
const { Client } = require('pg');

async function getSmtpConfig() {
  const c = new Client({
    host: '168.119.64.101', port: 5432,
    database: 'shyle879', user: 'shyle879',
    password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV', ssl: false
  });
  await c.connect();

  const res = await c.query(
    `SELECT key, value FROM site_settings WHERE key IN (
      'smtp_host','smtp_port','smtp_secure','smtp_user','smtp_pass',
      'smtp_from','smtp_to','email_mode','contact_email','test_email'
    )`
  );
  const map = new Map();
  res.rows.forEach(r => map.set(r.key, r.value));
  await c.end();

  const mode = (map.get('email_mode') || 'production').toLowerCase();
  const host = map.get('smtp_host') || 'ns1.sslsecure.co.in';
  const port = parseInt(map.get('smtp_port') || '587', 10);
  const secure = map.get('smtp_secure') === 'true';
  const user = map.get('smtp_user') || '';
  const pass = map.get('smtp_pass') || '';
  const from = map.get('smtp_from') || user;
  const to = mode === 'testing'
    ? (map.get('test_email') || 'smithag302@gmail.com')
    : (map.get('smtp_to') || map.get('contact_email') || 'info@shylendraelectronics.in');

  console.log('\n=== SMTP CONFIG READ FROM DATABASE ===');
  console.log(`  Mode   : ${mode}`);
  console.log(`  Host   : ${host}:${port} (secure=${secure})`);
  console.log(`  From   : ${from}`);
  console.log(`  TO     : ${to}  ← enquiries go HERE`);
  console.log(`  Auth   : ${user} / ${'*'.repeat(pass.length)}`);

  return { host, port, secure, user, pass, from, to, mode };
}

async function sendEnquiryEmail(cfg, enquiry) {
  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: cfg.user && cfg.pass ? { user: cfg.user, pass: cfg.pass } : undefined,
    tls: { rejectUnauthorized: false },
    connectionTimeout: 10000
  });

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e0e0e0;border-radius:8px;overflow:hidden">
      <div style="background:#1a3a5c;padding:20px;text-align:center">
        <h1 style="color:#fff;margin:0;font-size:22px">New Enquiry — Shylendra Electronics</h1>
      </div>
      <div style="padding:24px">
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold;width:35%">Name</td><td style="padding:8px">${enquiry.name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Email</td><td style="padding:8px">${enquiry.email}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Phone</td><td style="padding:8px">${enquiry.phone || 'Not provided'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Company</td><td style="padding:8px">${enquiry.company || 'Not provided'}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Product / Service</td><td style="padding:8px">${enquiry.service_or_product || 'General Enquiry'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Message</td><td style="padding:8px">${enquiry.message}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Source Page</td><td style="padding:8px">${enquiry.source_url || 'Website'}</td></tr>
        </table>
      </div>
      <div style="background:#f5f5f5;padding:12px;text-align:center;font-size:12px;color:#666">
        This notification was sent automatically by the Shylendra Electronics website enquiry system.
      </div>
    </div>`;

  const text = `
New Enquiry from Shylendra Electronics Website
===============================================
Name    : ${enquiry.name}
Email   : ${enquiry.email}
Phone   : ${enquiry.phone || 'Not provided'}
Company : ${enquiry.company || 'Not provided'}
Product : ${enquiry.service_or_product || 'General Enquiry'}
Message : ${enquiry.message}
Source  : ${enquiry.source_url || 'Website'}
`;

  const info = await transporter.sendMail({
    from: `"Shylendra Electronics" <${cfg.from}>`,
    to: cfg.to,
    replyTo: enquiry.email,
    subject: `New Enquiry from ${enquiry.name} — Shylendra Electronics`,
    text,
    html
  });

  return info;
}

async function main() {
  const cfg = await getSmtpConfig();

  const testEnquiry = {
    name: 'Test Customer',
    email: 'testcustomer@example.com',
    phone: '+91 98765 43210',
    company: 'Sample Industries Pvt Ltd',
    service_or_product: 'Clamp Meters / Thermal Imaging',
    message: 'We are interested in your clamp meters for our plant maintenance team. Please send us a quote.',
    source_url: 'https://shylendraelectronics.com/industries/plant-maintenance'
  };

  console.log('\n=== SENDING TEST ENQUIRY EMAIL ===');
  console.log(`  Sending to: ${cfg.to}`);

  try {
    const info = await sendEnquiryEmail(cfg, testEnquiry);
    console.log(`\n✅ SUCCESS! Email delivered to: ${cfg.to}`);
    console.log(`   Message ID : ${info.messageId}`);
    console.log(`   Response   : ${info.response}`);
    console.log('\n👉 Please check info@shylendraelectronics.in inbox for the test enquiry email.');
  } catch (err) {
    console.log(`\n❌ FAILED: ${err.message}`);
  }
}

main().catch(console.error);
