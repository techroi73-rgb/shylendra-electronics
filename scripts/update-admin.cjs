const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

async function main() {
  const newPass = 'ShylendraElectronics@2026';
  const newUsername = 'shylendraelectronics@gmail.com';
  const hash = await bcrypt.hash(newPass, 10);
  console.log('Hash generated successfully.');

  const pool = new Pool({
    host: '127.0.0.1',
    port: 5432,
    database: 'shyle879',
    user: 'shyle879',
    password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV'
  });

  await pool.query(
    'UPDATE admin_users SET username = $1, email = $2, password_hash = $3 WHERE id = 1',
    [newUsername, newUsername, hash]
  );
  console.log('admin_users updated!');

  const res = await pool.query('SELECT id, username, email, password_hash FROM admin_users WHERE id = 1');
  console.log('User in DB:', res.rows[0].username, res.rows[0].email);

  const testValid = await bcrypt.compare(newPass, res.rows[0].password_hash);
  console.log('Bcrypt test compare result:', testValid);

  await pool.end();
}

main().catch(console.error);
