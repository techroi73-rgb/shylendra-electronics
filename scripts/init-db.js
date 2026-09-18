import fs from 'fs';
import path from 'path';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbConfig = {
  host: process.env.PGHOST || "168.119.64.101",
  port: parseInt(process.env.PGPORT || "5432", 10),
  database: process.env.PGDATABASE || "shyle879",
  user: process.env.PGUSER || "shyle879",
  password: process.env.PGPASSWORD || "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
};

const pool = new pg.Pool(dbConfig);

async function init() {
  console.log("Connecting to PostgreSQL at 168.119.64.101...");
  const client = await pool.connect();
  try {
    console.log("Reading schema.sql...");
    const schemaSql = fs.readFileSync(path.join(__dirname, '../src/lib/schema.sql'), 'utf-8');
    
    console.log("Executing schema DDL on database 'shyle879'...");
    await client.query(schemaSql);
    console.log("SUCCESS: All PostgreSQL tables and storage buckets created!");

    // Create default admin user
    const adminCheck = await client.query("SELECT * FROM admin_users WHERE username = $1", ['shylendraelectronics@gmail.com']);
    if (adminCheck.rows.length === 0) {
      const hashedPw = await bcrypt.hash('Shylendra@2026', 10);
      await client.query(
        "INSERT INTO admin_users (username, password_hash, email, role) VALUES ($1, $2, $3, $4)",
        ['shylendraelectronics@gmail.com', hashedPw, 'shylendraelectronics@gmail.com', 'superadmin']
      );
      console.log("Created default admin user: 'shylendraelectronics@gmail.com' (password: 'Shylendra@2026')");
    }

    // Seed Brands
    const brandsData = [
      { id: 'chauvin-arnoux', name: 'Chauvin Arnoux', logo: '/assets/brands/chauvin-arnoux-new.png', description: 'Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors.', website: 'https://www.chauvin-arnoux.com' },
      { id: 'doble', name: 'Doble', logo: '/assets/brands/doble.png', description: 'The world\'s most trusted brand in electrical diagnostics — equipping power system operators with tools and insights.', website: 'https://www.doble.com' },
      { id: 'tietzsch', name: 'Tietzsch', logo: '/assets/brands/tietzsch-logo.png', description: 'Voltage testers and testing devices — trust in safety, 60+ years of experience and quality, including Ex-proof devices.', website: 'https://www.tietzsch.de' },
    ];
    for (const b of brandsData) {
      await client.query(`
        INSERT INTO brands (id, name, logo, description, website)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, logo = EXCLUDED.logo, description = EXCLUDED.description, website = EXCLUDED.website
      `, [b.id, b.name, b.logo, b.description, b.website]);
    }

    // Seed Careers / Job Openings
    const jobOpeningsData = [
      {
        id: 'sales-engineer-hv',
        title: 'Senior Sales Engineer (HV Testing)',
        department: 'Sales & Business Development',
        location: 'Bengaluru / Site Visits',
        type: 'Full-time',
        description: 'We are seeking an experienced Sales Engineer specializing in High Voltage electrical testing equipment and transformer diagnostics.',
        requirements: ['B.E. / B.Tech in Electrical Engineering', '3-5 years technical sales experience', 'Knowledge of relay testing and tan delta kits']
      },
      {
        id: 'calibration-technician',
        title: 'Calibration & Field Engineer',
        department: 'Service & Calibration',
        location: 'Bengaluru Laboratory',
        type: 'Full-time',
        description: 'Perform NABL accredited calibration and field testing for industrial electrical testing instruments.',
        requirements: ['Diploma / B.E. in Electrical & Electronics', 'Hands-on experience with calibrators & DMMs', 'NABL standard awareness']
      }
    ];
    for (const j of jobOpeningsData) {
      await client.query(`
        INSERT INTO job_openings (id, title, department, location, type, description, requirements)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, department = EXCLUDED.department, location = EXCLUDED.location, type = EXCLUDED.type, description = EXCLUDED.description, requirements = EXCLUDED.requirements
      `, [j.id, j.title, j.department, j.location, j.type, j.description, j.requirements]);
    }

    console.log("Database seed script completed successfully.");
  } catch (err) {
    console.error("Database initialization failed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

init();
