import http from 'http';

async function testUploadAndCrud() {
  console.log("=== TESTING POSTGRESQL MULTIPART BINARY FILE UPLOAD & PRODUCT CRUD ===");

  // Create boundary for multipart form-data
  const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';
  const fileContent = Buffer.from('RIFF....WEBPVP8 ... (Mock Binary Image Data stored in PostgreSQL BYTEA column)');

  let body = '';
  body += `--${boundary}\r\n`;
  body += `Content-Disposition: form-data; name="bucket"\r\n\r\n`;
  body += `media\r\n`;
  body += `--${boundary}\r\n`;
  body += `Content-Disposition: form-data; name="file"; filename="test_instrument.png"\r\n`;
  body += `Content-Type: image/png\r\n\r\n`;
  
  const headerBuffer = Buffer.from(body, 'utf-8');
  const footerBuffer = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf-8');
  const fullBody = Buffer.concat([headerBuffer, fileContent, footerBuffer]);

  // Step 1: Upload binary file to PostgreSQL
  const uploadRes = await new Promise((resolve) => {
    const req = http.request('http://localhost:8080/api/storage/upload', {
      method: 'POST',
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': fullBody.length
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, json: JSON.parse(data) }));
    });
    req.write(fullBody);
    req.end();
  });

  if (uploadRes.status === 200 && uploadRes.json.success) {
    console.log(`✓ FILE UPLOAD PASSED: Saved to PostgreSQL storage (URL: ${uploadRes.json.file.url})`);
  } else {
    console.error(`✗ FILE UPLOAD FAILED:`, uploadRes);
    return;
  }

  // Step 2: Fetch uploaded file from PostgreSQL
  const fileUrl = uploadRes.json.file.url;
  const downloadRes = await new Promise((resolve) => {
    http.get(`http://localhost:8080${fileUrl}`, (res) => {
      let len = 0;
      res.on('data', chunk => len += chunk.length);
      res.on('end', () => resolve({ status: res.statusCode, length: len, contentType: res.headers['content-type'] }));
    });
  });

  if (downloadRes.status === 200 && downloadRes.length === fileContent.length) {
    console.log(`✓ FILE RETRIEVAL PASSED: Served binary data directly from PostgreSQL BYTEA column (Size: ${downloadRes.length} bytes, Type: ${downloadRes.contentType})`);
  } else {
    console.error(`✗ FILE RETRIEVAL FAILED:`, downloadRes);
    return;
  }

  // Step 3: Create new Product using uploaded image URL in PostgreSQL
  const newProduct = {
    name: "Automated HV Circuit Tester 2026",
    slug: "automated-hv-circuit-tester-2026",
    category: "Circuit Breaker Test Equipment",
    brand: "Chauvin Arnoux",
    image: fileUrl,
    description: "High-precision automated EHV circuit breaker diagnostic test kit with 200A DC contact resistance",
    features: ["16-channel static & dynamic measurement", "200A true DC source", "Bluetooth & USB export"],
    specs: [{ label: "Current Output", value: "200 A DC" }, { label: "Accuracy", value: "0.1%" }],
    featured: true
  };

  const createProdPayload = JSON.stringify(newProduct);
  const createProdRes = await new Promise((resolve) => {
    const req = http.request('http://localhost:8080/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(createProdPayload) }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, json: JSON.parse(data) }));
    });
    req.write(createProdPayload);
    req.end();
  });

  if (createProdRes.status === 201 && createProdRes.json.success) {
    console.log(`✓ PRODUCT CREATION PASSED: Created product '${newProduct.name}' in PostgreSQL database!`);
  } else {
    console.error(`✗ PRODUCT CREATION FAILED:`, createProdRes);
    return;
  }

  // Step 4: Verify Product exists in PostgreSQL by fetching details
  const getProdRes = await new Promise((resolve) => {
    http.get(`http://localhost:8080/api/products/${newProduct.slug}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, json: JSON.parse(data) }));
    });
  });

  if (getProdRes.status === 200 && getProdRes.json.slug === newProduct.slug) {
    console.log(`✓ PRODUCT VERIFICATION PASSED: Retrieved '${getProdRes.json.name}' from PostgreSQL!`);
  } else {
    console.error(`✗ PRODUCT VERIFICATION FAILED:`, getProdRes);
    return;
  }

  console.log("\nALL POSTGRESQL BINARY STORAGE & CRUD TESTS PASSED PERFECTLY!");
}

testUploadAndCrud();
