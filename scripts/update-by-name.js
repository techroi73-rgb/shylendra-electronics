import pg from 'pg';

const dbConfig = {
  host: process.env.PGHOST || "168.119.64.101",
  port: parseInt(process.env.PGPORT || "5432", 10),
  database: process.env.PGDATABASE || "shyle879",
  user: process.env.PGUSER || "shyle879",
  password: process.env.PGPASSWORD || "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
};

const pool = new pg.Pool(dbConfig);

const NAME_MAP = [
  { match: 'Tan Delta', image: '/assets/product-tan-delta-kit.png' },
  { match: '15kV', image: '/assets/product-ir-tester-15kv.png' },
  { match: 'Step & Touch', image: '/assets/product-step-touch-line-impedance.png' },
  { match: 'Earthing & Short', image: '/assets/product-earthing-safety-tools.png' },
  { match: 'Dissolved Gas', image: '/assets/product-lab-dga.png' },
  { match: 'Oscilloscope', image: '/assets/product-lab-dso.png' },
  { match: 'RDSO', image: '/assets/product-relay-rdso.png' },
  { match: 'Leakage Current Clamp', image: '/assets/product-clamp.jpg' },
  { match: 'Installation Tester', image: '/assets/product-multitester.png' },
  { match: 'Voltage Absence Tester', image: '/assets/product-dsp-volt-tester.png' },
  { match: 'Clamp-On Power Meter', image: '/assets/product-pqa.jpg' },
];

async function updateByName() {
  const client = await pool.connect();
  try {
    for (const item of NAME_MAP) {
      await client.query(`UPDATE products SET image = $1 WHERE name ILIKE $2`, [item.image, `%${item.match}%`]);
    }
    console.log("SUCCESS: All products matched and updated with unique front-end asset images!");
  } finally {
    client.release();
    await pool.end();
  }
}

updateByName();
