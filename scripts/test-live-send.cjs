const nodemailer = require("nodemailer");

async function run() {
  const t = nodemailer.createTransport({
    host: "ns1.sslsecure.co.in",
    port: 465,
    secure: true,
    auth: { user: "shylendraelectronics@roiclients.co.in", pass: "uKA0W3olmuW6W" },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 30000,
    greetingTimeout: 30000,
    socketTimeout: 35000,
  });

  console.log("Sending test enquiry email to info@shylendraelectronics.in...");
  try {
    const info = await t.sendMail({
      from: '"Shylendra Electronics (Website Enquiry)" <shylendraelectronics@roiclients.co.in>',
      to: "info@shylendraelectronics.in",
      replyTo: '"Test Customer" <testcustomer@gmail.com>',
      subject: "[Test Enquiry] Customer Enquiry: Insulation Tester",
      text: `Hello Admin,

This is a test enquiry to confirm delivery to info@shylendraelectronics.in.
Customer: Test Customer
Email: testcustomer@gmail.com
Phone: +91 98451 86114
Product: Insulation Tester
Requirement: I am interested in acquiring a quotation, price details and technical specifications for: Insulation Tester.

Enquiry system status: OPERATIONAL
`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #061A30; padding: 20px; text-align: center;">
            <h2 style="color: #ffffff; margin: 0; font-size: 20px;">Shylendra Electronics &mdash; Website Enquiry</h2>
          </div>
          <div style="padding: 24px;">
            <p style="color: #059669; font-weight: bold; font-size: 15px;">&check; Website Enquiry System Live &amp; Verified</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
              <tr><td style="padding: 8px; font-weight: bold; background: #f8fafc; width: 35%;">Customer Name:</td><td style="padding: 8px;">Test Customer</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; background: #f8fafc;">Email:</td><td style="padding: 8px;">testcustomer@gmail.com</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; background: #f8fafc;">Phone:</td><td style="padding: 8px;">+91 98451 86114</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; background: #f8fafc;">Product:</td><td style="padding: 8px;">Insulation Tester</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; background: #f8fafc;">Message:</td><td style="padding: 8px;">I am interested in acquiring a quotation, price details and technical specifications for: Insulation Tester.</td></tr>
            </table>
          </div>
          <div style="background-color: #f8fafc; padding: 12px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
            This email was sent to info@shylendraelectronics.in. You can reply directly to reply to the customer.
          </div>
        </div>
      `,
    });
    console.log("SUCCESS! Message ID:", info.messageId);
    console.log("Response:", info.response);
  } catch (err) {
    console.error("FAILED:", err.message);
  }
}

run();
