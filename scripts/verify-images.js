import pg from 'pg';

const pool = new pg.Pool({
  host: "168.119.64.101",
  port: 5432,
  database: "shyle879",
  user: "shyle879",
  password: "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
});

async function verify() {
  const res = await pool.query("SELECT name, image FROM products ORDER BY name ASC");
  console.log("=== DISTINCT PRODUCT IMAGES IN POSTGRESQL ===");
  res.rows.forEach(r => console.log(`${r.name.padEnd(50)} -> ${r.image}`));
  await pool.end();
}

verify();
