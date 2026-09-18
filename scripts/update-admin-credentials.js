/**
 * One-time script to update admin credentials in the live database.
 * Run: node scripts/update-admin-credentials.js
 */
import pg from 'pg';
import bcrypt from 'bcryptjs';

const dbConfig = {
  host: process.env.PGHOST || "168.119.64.101",
  port: parseInt(process.env.PGPORT || "5432", 10),
  database: process.env.PGDATABASE || "shyle879",
  user: process.env.PGUSER || "shyle879",
  password: process.env.PGPASSWORD || "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
};

const NEW_USERNAME = 'shylendraelectronics@gmail.com';
const NEW_PASSWORD = 'Shylendra@2026';
const NEW_EMAIL    = 'shylendraelectronics@gmail.com';

async function updateAdmin() {
  const pool = new pg.Pool(dbConfig);
  const client = await pool.connect();
  try {
    console.log('Connecting to database...');

    // Hash the new password
    const hashedPw = await bcrypt.hash(NEW_PASSWORD, 10);

    // Delete old admin user(s) and insert fresh one
    await client.query("DELETE FROM admin_users WHERE role = 'superadmin'");
    await client.query(
      "INSERT INTO admin_users (username, password_hash, email, role) VALUES ($1, $2, $3, $4)",
      [NEW_USERNAME, hashedPw, NEW_EMAIL, 'superadmin']
    );

    console.log('✅ Admin credentials updated successfully!');
    console.log(`   Username : ${NEW_USERNAME}`);
    console.log(`   Password : ${NEW_PASSWORD}`);
    console.log(`   Role     : superadmin`);
  } catch (err) {
    console.error('❌ Error updating admin credentials:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

updateAdmin();
