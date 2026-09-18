import http from 'http';

async function testAll() {
  console.log("=== STARTING COMPREHENSIVE POSTGRESQL & API INTEGRATION TESTS ===");
  const errors = [];

  // Helper fetch function
  const fetchLocal = (path, options = {}) => {
    return new Promise((resolve, reject) => {
      const req = http.request(`http://localhost:8080${path}`, options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, headers: res.headers, json: data ? JSON.parse(data) : null, raw: data });
          } catch {
            resolve({ status: res.statusCode, headers: res.headers, json: null, raw: data });
          }
        });
      });
      req.on('error', reject);
      if (options.body) req.write(options.body);
      req.end();
    });
  };

  // Test 1: Fetch Products from PostgreSQL
  try {
    const res = await fetchLocal('/api/products');
    if (res.status === 200 && Array.isArray(res.json)) {
      console.log(`✓ TEST 1 PASSED: Fetched ${res.json.length} products from PostgreSQL`);
    } else {
      errors.push(`TEST 1 FAILED: /api/products status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 1 FAILED with exception: ${err.message}`);
  }

  // Test 2: Fetch Projects from PostgreSQL
  try {
    const res = await fetchLocal('/api/projects');
    if (res.status === 200 && Array.isArray(res.json)) {
      console.log(`✓ TEST 2 PASSED: Fetched ${res.json.length} projects/case studies from PostgreSQL`);
    } else {
      errors.push(`TEST 2 FAILED: /api/projects status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 2 FAILED with exception: ${err.message}`);
  }

  // Test 3: Contact Inquiry Submission to PostgreSQL
  try {
    const payload = JSON.stringify({
      name: "Test Customer",
      email: "test@example.com",
      phone: "+91 9876543210",
      company: "Test Power Corp",
      service_or_product: "Relay Test Kit",
      message: "Automated test inquiry for PostgreSQL storage verification"
    });
    const res = await fetchLocal('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
      body: payload
    });
    if (res.status === 201 && res.json?.success) {
      console.log(`✓ TEST 3 PASSED: Contact inquiry inserted into PostgreSQL (ID: ${res.json.inquiry.id})`);
    } else {
      errors.push(`TEST 3 FAILED: /api/contact status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 3 FAILED with exception: ${err.message}`);
  }

  // Test 4: Admin Login Authentication against PostgreSQL
  try {
    const payload = JSON.stringify({ username: "admin", password: "Admin@123456" });
    const res = await fetchLocal('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
      body: payload
    });
    if (res.status === 200 && res.json?.success) {
      console.log(`✓ TEST 4 PASSED: Admin authenticated against PostgreSQL admin_users table (Role: ${res.json.user.role})`);
    } else {
      errors.push(`TEST 4 FAILED: Admin authentication status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 4 FAILED with exception: ${err.message}`);
  }

  // Test 5: Fetch Admin Inquiries
  try {
    const res = await fetchLocal('/api/admin/inquiries');
    if (res.status === 200 && Array.isArray(res.json)) {
      console.log(`✓ TEST 5 PASSED: Fetched ${res.json.length} contact inquiries from PostgreSQL`);
    } else {
      errors.push(`TEST 5 FAILED: /api/admin/inquiries status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 5 FAILED with exception: ${err.message}`);
  }

  // Test 6: Storage List
  try {
    const res = await fetchLocal('/api/storage/list?bucket=media');
    if (res.status === 200 && res.json?.success) {
      console.log(`✓ TEST 6 PASSED: Listed PostgreSQL storage bucket 'media' (${res.json.files.length} files)`);
    } else {
      errors.push(`TEST 6 FAILED: /api/storage/list status ${res.status}`);
    }
  } catch (err) {
    errors.push(`TEST 6 FAILED with exception: ${err.message}`);
  }

  console.log("\n=== TEST SUMMARY ===");
  if (errors.length === 0) {
    console.log("ALL 6 INTEGRATION TESTS PASSED WITH ZERO ERRORS!");
  } else {
    console.error(`FOUND ${errors.length} ERROR(S):`);
    errors.forEach(e => console.error(" - " + e));
  }
}

testAll();
