const https = require('https');

const payload = JSON.stringify({
  name: "Live Production Test",
  email: "testcustomer@example.com",
  phone: "+91 98765 43210",
  company: "Test Industries Pvt Ltd",
  service_or_product: "Clamp Meters / Thermal Imaging",
  message: "This is a LIVE PRODUCTION TEST enquiry submitted to verify email delivery to info@shylendraelectronics.in is working correctly after deployment.",
  source_url: "https://shylendra-static-booth-wi13.vercel.app/contact"
});

const options = {
  hostname: 'shylendra-static-booth-wi13.vercel.app',
  path: '/api/contact',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
};

console.log('Sending live test enquiry to production: https://shylendra-static-booth-wi13.vercel.app/api/contact');
console.log('Payload:', JSON.parse(payload));

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('\n=== PRODUCTION API RESPONSE ===');
    console.log('HTTP Status:', res.statusCode);
    try {
      const json = JSON.parse(data);
      console.log('Response:', JSON.stringify(json, null, 2));
      if (json.emailSent) {
        console.log('\n✅ SUCCESS — Email was sent by production server!');
        console.log('   Check info@shylendraelectronics.in inbox now.');
      } else {
        console.log('\n⚠️  Enquiry saved but email_status:', json.inquiry?.email_status);
        console.log('   Reason:', json.emailError || 'Check admin panel for details');
      }
    } catch(e) {
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (err) => {
  console.error('Request error:', err.message);
});

req.setTimeout(20000, () => {
  console.error('Request timed out after 20s');
  req.destroy();
});

req.write(payload);
req.end();
