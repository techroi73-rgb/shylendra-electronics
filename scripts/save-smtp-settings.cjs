const { Client } = require('pg');

const c = new Client({
  host: process.env.PGHOST || '168.119.64.101',
  port: parseInt(process.env.PGPORT || '5432', 10),
  database: process.env.PGDATABASE || 'shyle879',
  user: process.env.PGUSER || 'shyle879',
  password: process.env.PGPASSWORD || 'mhYwv0VQC8NF3ioX9ZJ5mBazV',
  ssl: false
});

async function run() {
  await c.connect();
  console.log('Connected to PostgreSQL. Updating SMTP settings...');

  const updates = [
    ['smtp_host',   'ns1.sslsecure.co.in'],
    ['smtp_port',   '587'],
    ['smtp_secure', 'false'],
    ['smtp_user',   'shylendraelectronics@roiclients.co.in'],
    ['smtp_pass',   'uKA0W3olmuW6W'],
    ['smtp_from',   'shylendraelectronics@roiclients.co.in'],
    ['smtp_to',     'info@shylendraelectronics.in'],
    ['email_mode',  'production'],
  ];

  for (const [key, value] of updates) {
    await c.query(
      `INSERT INTO site_settings (key, value)
       VALUES ($1, $2)
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP`,
      [key, value]
    );
    console.log(`  ✓ Set ${key} = ${key.includes('pass') ? '***' : value}`);
  }

  const res = await c.query("SELECT key, value FROM site_settings WHERE key LIKE 'smtp%' OR key = 'email_mode' ORDER BY key");
  console.log('\nFinal SMTP settings in DB:');
  res.rows.forEach(r => {
    const val = r.key.includes('pass') ? '••••••••' : r.value;
    console.log(`  ${r.key}: ${val}`);
  });

  await c.end();
  console.log('\n✓ SMTP configuration saved to database. Production mode active.');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
