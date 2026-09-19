const { Client } = require('pg');
const c = new Client({
  host: '168.119.64.101', port: 5432,
  database: 'shyle879', user: 'shyle879',
  password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV', ssl: false
});
async function run() {
  await c.connect();
  const res = await c.query("SELECT key, value FROM site_settings WHERE key IN ('email_mode','smtp_to','smtp_from','smtp_user','smtp_host','smtp_port') ORDER BY key");
  console.log('\nCurrent SMTP routing config from database:');
  res.rows.forEach(r => console.log(`  ${r.key.padEnd(12)} = ${r.value}`));
  await c.end();
}
run().catch(console.error);
