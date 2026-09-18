import pg from 'pg';
import fs from 'fs';
import path from 'path';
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

function transpileToJS(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  // Replace png imports with const string
  content = content.replace(/import\s+(\w+)\s+from\s+["'].*?\.png["'];?/g, 'const $1 = "/assets/placeholder.png";');
  // Remove type definitions
  content = content.replace(/export type [\s\S]*?;\n\n/g, '');
  content = content.replace(/import type [\s\S]*?;\n/g, '');
  content = content.replace(/:\s*Product\[\]/g, '');
  content = content.replace(/:\s*CaseStudy\[\]/g, '');
  content = content.replace(/:\s*Service\[\]/g, '');
  content = content.replace(/:\s*string\[\]/g, '');
  content = content.replace(/:\s*string/g, '');
  content = content.replace(/:\s*boolean/g, '');
  content = content.replace(/:\s*LucideIcon/g, '');
  content = content.replace(/as const/g, '');

  const outPath = filePath + '.tmp.js';
  fs.writeFileSync(outPath, content, 'utf-8');
  return outPath;
}

async function seed() {
  const prodTmp = transpileToJS(path.join(__dirname, '../src/data/products.ts'));
  const csTmp = transpileToJS(path.join(__dirname, '../src/data/caseStudies.ts'));

  const client = await pool.connect();
  try {
    const prodUrl = 'file:///' + prodTmp.replace(/\\/g, '/');
    const csUrl = 'file:///' + csTmp.replace(/\\/g, '/');

    const { products } = await import(prodUrl);
    const { caseStudies } = await import(csUrl);

    console.log(`Seeding ${products.length} products into PostgreSQL...`);
    for (const p of products) {
      await client.query(`
        INSERT INTO products (
          id, slug, name, category, brand, image, gallery, description, overview, features, specs, applications, industries, downloads, featured, power_sector_category, railway_category
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
        ON CONFLICT (slug) DO UPDATE SET
          name = EXCLUDED.name,
          category = EXCLUDED.category,
          brand = EXCLUDED.brand,
          image = EXCLUDED.image,
          gallery = EXCLUDED.gallery,
          description = EXCLUDED.description,
          overview = EXCLUDED.overview,
          features = EXCLUDED.features,
          specs = EXCLUDED.specs,
          applications = EXCLUDED.applications,
          industries = EXCLUDED.industries,
          downloads = EXCLUDED.downloads,
          featured = EXCLUDED.featured,
          power_sector_category = EXCLUDED.power_sector_category,
          railway_category = EXCLUDED.railway_category
      `, [
        p.id,
        p.slug,
        p.name,
        p.category,
        p.brand || '',
        typeof p.image === 'string' ? p.image : '/assets/product-placeholder.png',
        (p.gallery || []).map(g => typeof g === 'string' ? g : '/assets/product-placeholder.png'),
        p.description || '',
        p.overview || '',
        p.features || [],
        JSON.stringify(p.specs || []),
        p.applications || [],
        p.industries || [],
        JSON.stringify(p.downloads || []),
        p.featured || false,
        p.powerSectorCategory || null,
        p.railwayCategory || null
      ]);
    }
    console.log(`Successfully seeded ${products.length} products!`);

    console.log(`Seeding ${caseStudies.length} projects into PostgreSQL...`);
    for (const cs of caseStudies) {
      await client.query(`
        INSERT INTO projects (
          id, slug, title, industry, service_type, product_category, client_type, image, challenge, solution, result, products_used, services_provided, results_achieved, gallery
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          industry = EXCLUDED.industry,
          service_type = EXCLUDED.service_type,
          product_category = EXCLUDED.product_category,
          client_type = EXCLUDED.client_type,
          image = EXCLUDED.image,
          challenge = EXCLUDED.challenge,
          solution = EXCLUDED.solution,
          result = EXCLUDED.result,
          products_used = EXCLUDED.products_used,
          services_provided = EXCLUDED.services_provided,
          results_achieved = EXCLUDED.results_achieved,
          gallery = EXCLUDED.gallery
      `, [
        cs.slug,
        cs.slug,
        cs.title,
        cs.industry,
        cs.serviceType,
        cs.productCategory,
        cs.clientType,
        cs.image,
        cs.challenge,
        cs.solution,
        cs.result,
        cs.productsUsed,
        cs.servicesProvided,
        cs.resultsAchieved,
        cs.gallery || []
      ]);
    }
    console.log(`Successfully seeded ${caseStudies.length} projects!`);
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    if (fs.existsSync(prodTmp)) fs.unlinkSync(prodTmp);
    if (fs.existsSync(csTmp)) fs.unlinkSync(csTmp);
    client.release();
    await pool.end();
  }
}

seed();
