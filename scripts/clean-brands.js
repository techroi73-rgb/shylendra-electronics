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

async function fixBrands() {
  const client = await pool.connect();
  try {
    await client.query("TRUNCATE TABLE brands RESTART IDENTITY");
    const brandsData = [
      { id: 'chauvin-arnoux', slug: 'chauvin-arnoux', name: 'Chauvin Arnoux', logo: '/assets/brands/chauvin-arnoux-new.png', country: 'France', description: 'Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors and for measuring physical quantities.', website: 'https://www.chauvin-arnoux.com' },
      { id: 'doble', slug: 'doble', name: 'Doble', logo: '/assets/brands/doble.png', country: 'USA', description: 'The world\'s most trusted brand in electrical diagnostics — equipping power system operators with tools, knowledge and insights to meet tomorrow\'s demands.', website: 'https://www.doble.com' },
      { id: 'tietzsch', slug: 'tietzsch', name: 'Tietzsch', logo: '/assets/brands/tietzsch-logo.png', country: 'Germany', description: 'Voltage testers and testing devices — trust in safety, 60+ years of experience and quality, including Ex-proof devices.', website: 'https://www.tietzsch.de' },
    ];
    for (const b of brandsData) {
      await client.query(
        "INSERT INTO brands (id, slug, name, logo, country, description, website) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        [b.id, b.slug, b.name, b.logo, b.country, b.description, b.website]
      );
    }
    console.log("Successfully truncated and inserted ONLY 3 official brands!");
  } finally {
    client.release();
    await pool.end();
  }
}

fixBrands();
