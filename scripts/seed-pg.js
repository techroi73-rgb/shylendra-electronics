import pg from 'pg';
import fs from 'fs';
import path from 'path';
import ts from 'typescript';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
require.extensions['.png'] = function(module, filename) {
  module.exports = '/assets/' + path.basename(filename);
};
require.extensions['.jpg'] = function(module, filename) {
  module.exports = '/assets/' + path.basename(filename);
};
require.extensions['.jpeg'] = function(module, filename) {
  module.exports = '/assets/' + path.basename(filename);
};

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

function transpileFile(filePath) {
  let code = fs.readFileSync(filePath, 'utf-8');
  code = code.replace(/import\s+\{.*?\}\s+from\s+["']lucide-react["'];?/g, '');
  
  const result = ts.transpileModule(code, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      removeComments: true,
      esModuleInterop: true
    }
  });

  const outPath = filePath + '.compiled.cjs';
  fs.writeFileSync(outPath, result.outputText, 'utf-8');
  return outPath;
}

function resolveImagePath(img) {
  if (typeof img === 'string') return img;
  if (img && typeof img === 'object' && typeof img.default === 'string') return img.default;
  return '/assets/product-placeholder.png';
}

async function seed() {
  const prodCjs = transpileFile(path.join(__dirname, '../src/data/products.ts'));
  const csCjs = transpileFile(path.join(__dirname, '../src/data/caseStudies.ts'));

  const client = await pool.connect();
  try {
    const { products } = require(prodCjs);
    const { caseStudies } = require(csCjs);

    console.log(`Updating ${products.length} products with accurate image paths in PostgreSQL...`);
    for (const p of products) {
      const mainImage = resolveImagePath(p.image);
      const gallery = (p.gallery || []).map(g => resolveImagePath(g));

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
        mainImage,
        gallery,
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
    console.log(`SUCCESS: Updated ${products.length} products with correct images!`);

    console.log(`Updating ${caseStudies.length} projects in PostgreSQL...`);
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
        resolveImagePath(cs.image),
        cs.challenge,
        cs.solution,
        cs.result,
        cs.productsUsed,
        cs.servicesProvided,
        cs.resultsAchieved,
        (cs.gallery || []).map(g => resolveImagePath(g))
      ]);
    }
    console.log(`SUCCESS: Updated ${caseStudies.length} projects!`);

  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    if (fs.existsSync(prodCjs)) fs.unlinkSync(prodCjs);
    if (fs.existsSync(csCjs)) fs.unlinkSync(csCjs);
    client.release();
    await pool.end();
  }
}

seed();
