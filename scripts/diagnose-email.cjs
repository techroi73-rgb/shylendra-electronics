const { Client } = require('pg');
const nodemailer = require('nodemailer');

const c = new Client({
  host: '168.119.64.101', port: 5432,
  database: 'shyle879', user: 'shyle879',
  password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV', ssl: false
});

async function run() {
  await c.connect();

  // 1. Check recent enquiries and their email_status
  console.log('\n=== RECENT ENQUIRIES & EMAIL STATUS ===');
  const inq = await c.query(
    "SELECT id, name, email, service_or_product, email_status, email_error, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 10"
  );
  inq.rows.forEach(r => {
    console.log(`[${r.id}] ${r.name} | ${r.email_status} | ${r.email_error || 'no error'} | ${new Date(r.created_at).toLocaleString('en-IN', {timeZone:'Asia/Kolkata'})}`);
  });

  await c.end();

  // 2. Try sending test email to info@shylendraelectronics.in
  console.log('\n=== TESTING DIRECT SEND TO info@shylendraelectronics.in ===');
  const transporter = nodemailer.createTransport({
    host: 'ns1.sslsecure.co.in',
    port: 587,
    secure: false,
    auth: {
      user: 'shylendraelectronics@roiclients.co.in',
      pass: 'uKA0W3olmuW6W'
    },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 10000
  });

  try {
    const info = await transporter.sendMail({
      from: '"Shylendra Electronics" <shylendraelectronics@roiclients.co.in>',
      to: 'info@shylendraelectronics.in',
      subject: '[TEST] Live Enquiry Notification Test to info@shylendraelectronics.in',
      text: 'This is a test notification email sent directly to info@shylendraelectronics.in to verify delivery is working correctly.\n\nIf you received this, the SMTP system is working and enquiry emails will arrive here.\n\nShylendra Electronics Website',
    });
    console.log('✓ SUCCESS! Email sent to info@shylendraelectronics.in');
    console.log('  Message ID:', info.messageId);
    console.log('  Server Response:', info.response);
  } catch (err) {
    console.log('✕ FAILED sending to info@shylendraelectronics.in');
    console.log('  Error:', err.message);
  }
}

run().catch(console.error);
