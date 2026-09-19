const { Client } = require('pg');
const c = new Client({
  host: process.env.PGHOST || '168.119.64.101',
  port: parseInt(process.env.PGPORT || '5432', 10),
  database: process.env.PGDATABASE || 'shyle879',
  user: process.env.PGUSER || 'shyle879',
  password: process.env.PGPASSWORD || 'mhYwv0VQC8NF3ioX9ZJ5mBazV',
  ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false
});

async function run() {
  await c.connect();
  console.log('Connected to PostgreSQL');
  await c.query("ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS email_status VARCHAR(50) DEFAULT 'pending'");
  await c.query("ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS email_sent_at TIMESTAMP WITH TIME ZONE");
  await c.query("ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS email_error TEXT");
  await c.query("ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS source_url TEXT");
  console.log('contact_inquiries columns migrated successfully');
  
  const cols = await c.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'contact_inquiries'");
  console.log('Updated columns:', cols.rows.map(r => r.column_name));
  await c.end();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
