const { Client } = require('pg');
const c = new Client({ host: '168.119.64.101', port: 5432, database: 'shyle879', user: 'shyle879', password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV', ssl: false });

async function run() {
  await c.connect();
  const res = await c.query("UPDATE products SET industries = array_append(industries, 'Laboratory Equipment') WHERE 'Laboratory' = ANY(industries) AND NOT ('Laboratory Equipment' = ANY(industries))");
  console.log('Updated Lab industries:', res.rowCount);
  await c.end();
}

run().catch(console.error);
