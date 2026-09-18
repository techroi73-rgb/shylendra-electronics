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

// Parse products directly from src/data/products.ts by extracting object literal
function getProductsData() {
  const content = fs.readFileSync(path.join(__dirname, '../src/data/products.ts'), 'utf-8');
  // extract products array string
  const match = content.match(/export const products:\s*Product\[\]\s*=\s*(\[[\s\S]*\]);/);
  if (!match) throw new Error("Could not find products array in products.ts");
  
  let arrayStr = match[1];
  // Replace imported identifiers with string literal paths
  arrayStr = arrayStr.replace(/\b(mtx3297ex|drts64|oilBdvKit|multitester|ca8345|ca1950|thirdRailDetector|cbKit|tanDelta|dcMicroOhmmeter|windingResistance|irTester15kv|portablePdDetector|ctPtAnalyser|stepTouchLineImpedance|earthingSafetyTools|primaryInjection|insulationTester1kv|earthTester|multisafeVd|tietzschVd|relayRdso|irTester5kv|microOhmMeter|clampEarthTester|nonContactVd|labDga|labDso|labHmc|labHpm|prIsMultimeter|prPdTest|prExplosionDmm|prInsulation|prClamp|pmVat|pmClamp|pmIt)\b/g, '"/assets/$1.png"');
  
  return eval('(' + arrayStr + ')');
}

function getCaseStudiesData() {
  const content = fs.readFileSync(path.join(__dirname, '../src/data/caseStudies.ts'), 'utf-8');
  const match = content.match(/export const caseStudies:\s*CaseStudy\[\]\s*=\s*(\[[\s\S]*\]);/);
  if (!match) throw new Error("Could not find caseStudies array in caseStudies.ts");
  return eval('(' + match[1] + ')');
}

async function seed() {
  const client = await pool.connect();
  try {
    const products = getProductsData();
    const caseStudies = getCaseStudiesData();

    console.log(`Seeding ${products.length} products into PostgreSQL database 'shyle879'...`);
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
        p.image || '/assets/product-placeholder.png',
        p.gallery || [],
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
    console.log(`Successfully seeded ${products.length} products into PostgreSQL!`);

    console.log(`Seeding ${caseStudies.length} projects/case studies into PostgreSQL...`);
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
    console.log(`Successfully seeded ${caseStudies.length} projects into PostgreSQL!`);
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
