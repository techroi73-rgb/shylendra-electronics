const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'ns1.sslsecure.co.in',
  port: 587,
  secure: false, // StartTLS on 587
  auth: {
    user: 'shylendraelectronics@roiclients.co.in',
    pass: 'uKA0W3olmuW6W'
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function run() {
  console.log('Connecting to ns1.sslsecure.co.in:587...');
  await transporter.verify();
  console.log('✓ Handshake & Auth Verified!');

  const recipients = ['smithag302@gmail.com', 'shylendraelectronics@roiclients.co.in'];

  for (const to of recipients) {
    console.log(`Sending live test email to: ${to}...`);
    const info = await transporter.sendMail({
      from: '"Shylendra Electronics" <shylendraelectronics@roiclients.co.in>',
      replyTo: 'info@shylendraelectronics.in',
      to: to,
      subject: '[TEST ENQUIRY] Live Test Email from Shylendra Electronics Website',
      text: `Hello,\n\nThis is a live test notification email confirming that the SMTP email notification system on Shylendra Electronics website is working 100% properly.\n\nRecipient: ${to}\nSender: shylendraelectronics@roiclients.co.in\nSMTP Server: ns1.sslsecure.co.in (Port 587 StartTLS)\nStatus: Delivered successfully.\n\nBest Regards,\nShylendra Electronics Team`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff;">
          <div style="background: #0f172a; padding: 24px; text-align: center;">
            <h1 style="color: #f59e0b; margin: 0; font-size: 20px; font-weight: bold; letter-spacing: 0.5px;">SHYLENDRA ELECTRONICS</h1>
            <p style="color: #94a3b8; margin: 6px 0 0 0; font-size: 12px;">Live SMTP Notification Test</p>
          </div>
          <div style="padding: 24px; color: #1e293b;">
            <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 14px; margin-bottom: 20px;">
              <p style="margin: 0; color: #065f46; font-weight: bold; font-size: 14px;">✓ Email Delivery System Active & Verified</p>
              <p style="margin: 4px 0 0 0; color: #047857; font-size: 12px;">All customer enquiries and quote requests submitted on the website will now be delivered successfully.</p>
            </div>
            <table style="width: 100%; font-size: 13px; border-collapse: collapse; margin-bottom: 20px;">
              <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 140px;">Delivery Target:</td>
                <td style="padding: 8px 0; color: #0f172a; font-family: monospace;">${to}</td>
              </tr>
              <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Sender Account:</td>
                <td style="padding: 8px 0; color: #0f172a; font-family: monospace;">shylendraelectronics@roiclients.co.in</td>
              </tr>
              <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">SMTP Server:</td>
                <td style="padding: 8px 0; color: #0f172a;">ns1.sslsecure.co.in (Port 587 StartTLS)</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Timestamp:</td>
                <td style="padding: 8px 0; color: #0f172a;">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td>
              </tr>
            </table>
            <p style="font-size: 12px; color: #64748b; margin: 0;">If this email arrived in your Spam / Junk folder, please click <strong>"Report Not Spam"</strong> to ensure all future enquiry notifications arrive directly in your primary inbox.</p>
          </div>
          <div style="background: #f8fafc; padding: 14px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8;">
            Shylendra Electronics • 3rd Floor, 52, 9th Main Rd, Jayanagar, Bengaluru 560011
          </div>
        </div>
      `
    });

    console.log(`✓ Email sent to ${to}! Message ID: ${info.messageId}`);
    console.log(`Response: ${info.response}`);
  }
}

run().catch(err => {
  console.error('Error during send:', err);
  process.exit(1);
});
