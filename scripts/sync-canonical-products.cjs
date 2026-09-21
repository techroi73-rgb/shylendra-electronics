const fs = require('fs');
const { Client } = require('pg');

const mod = require('./bundled-products.cjs');
const staticProducts = mod.products || [];

console.log(`Loaded ${staticProducts.length} static products from frontend catalog.`);

// Proper image path mapping for each static product
staticProducts.forEach(p => {
  const slug = p.slug;
  if (slug === 'mtx-3297ex') p.image = '/assets/product-mtx-3297ex.png';
  else if (slug === 'relay-test-kit-drts64') p.image = '/assets/product-drts64.png';
  else if (slug === 'oil-bdv-test-kit') p.image = '/assets/product-oil-bdv-kit.png';
  else if (slug === 'multitester-machine-electrical-tester') p.image = '/assets/product-multitester.png';
  else if (slug === 'power-quality-analyzer-ca-8345') p.image = '/assets/product-ca8345.png';
  else if (slug === 'thermal-imaging-camera') p.image = '/assets/product-ca1950.png';
  else if (slug === '3rd-rail-voltage-detector-vde') p.image = '/assets/product-3rd-rail-vde.png';
  else if (slug === 'circuit-breaker-test-kit') p.image = '/assets/product-circuit-breaker-kit.png';
  else if (slug === 'capacitance-tan-delta-test-kit') p.image = '/assets/product-tan-delta-kit.png';
  else if (slug === 'dc-micro-ohmmeter-200a') p.image = '/assets/product-dc-micro-ohmmeter.png';
  else if (slug === 'winding-resistance-test-set') p.image = '/assets/product-winding-resistance.png';
  else if (slug === 'insulation-resistance-tester-1kv-15kv') p.image = '/assets/product-ir-tester-15kv.png';
  else if (slug === 'portable-pd-detector') p.image = '/assets/product-portable-pd-detector.png';
  else if (slug === 'substation-test-system') p.image = '/assets/product-substation-test-system.png';
  else if (slug === 'earth-and-resistivity-tester') p.image = '/assets/product-earth-resistivity-tester.png';
  else if (slug === 'ct-pt-analyser') p.image = '/assets/product-ct-pt-analyser.png';
  else if (slug === 'step-touch-line-impedance-test') p.image = '/assets/product-step-touch-line-impedance.png';
  else if (slug === 'earthing-short-circuiting-voltage-detector-safety-tools') p.image = '/assets/product-earthing-safety-tools.png';
  else if (slug === 'primary-injection-high-current-test-set') p.image = '/assets/product-primary-injection.png';
  else if (slug === 'insulation-tester-1kv') p.image = '/assets/product-insulation-tester-1kv.png';
  else if (slug === 'earth-tester') p.image = '/assets/product-earth-tester.png';
  else if (slug === 'ac-dc-current-clamp') p.image = '/assets/product-ac-dc-current-clamp.png';
  else if (slug === 'multisafe-voltage-detector') p.image = '/assets/product-multisafe-vd.png';
  else if (slug === 'tietzsch') p.image = '/assets/product-tietzsch.png';
  else if (slug === 'relay-testing-rdso-specification') p.image = '/assets/product-relay-rdso.png';
  else if (slug === 'insulation-resistance-tester') p.image = '/assets/product-ir-tester-5kv.png';
  else if (slug === 'micro-ohm-meter') p.image = '/assets/product-micro-ohm-meter.png';
  else if (slug === 'clamp-on-earth-tester') p.image = '/assets/product-clamp-earth-tester.png';
  else if (slug === 'dissolved-gas-analyser') p.image = '/assets/product-lab-dga.png';
  else if (slug === 'digital-storage-oscilloscope') p.image = '/assets/product-lab-dso.png';
  else if (slug === 'handheld-multifunction-calibrator') p.image = '/assets/product-lab-hmc.png';
  else if (slug === 'high-precision-multimeter') p.image = '/assets/product-lab-hpm.png';
  else if (slug === 'intrinsically-safe-trms-digital-multimeter') p.image = '/assets/product-pr-is-multimeter.png';
  else if (slug === 'partial-discharge-test') p.image = '/assets/product-pr-pd-test.png';
  else if (slug === 'explosion-proof-digital-multimeter-ir-tester') p.image = '/assets/product-pr-explosion-dmm.png';
  else if (slug === 'insulation-tester-intrinsically-safe') p.image = '/assets/product-pr-insulation.png';
  else if (slug === 'clamp-on-power-meter') p.image = '/assets/product-pr-clamp.png';
  else if (slug === 'voltage-absence-tester') p.image = '/assets/product-pm-vat.png';
  else if (slug === 'high-current-leakage-clamp-meter') p.image = '/assets/product-pm-clamp.png';
  else if (slug === 'installation-tester') p.image = '/assets/product-pm-it.png';
  else if (slug === 'ir-thermometer') p.image = '/assets/product-pm-ir.png';
  else {
    p.image = `/assets/product-${slug}.png`;
  }
});

const client = new Client({
  host: '168.119.64.101',
  port: 5432,
  database: 'shyle879',
  user: 'shyle879',
  password: 'mhYwv0VQC8NF3ioX9ZJ5mBazV',
  ssl: false
});

async function run() {
  await client.connect();
  console.log('Connected to PostgreSQL database.');

  let inserted = 0;
  let updated = 0;

  for (const p of staticProducts) {
    const prodId = p.id || p.slug;
    const prodSlug = p.slug;
    const prodName = p.name;
    const prodCategory = p.category;
    const prodBrand = p.brand;
    const prodImage = p.image || '';
    const prodGallery = p.gallery || [];
    const prodDesc = p.description || p.overview || '';
    const prodOverview = p.overview || p.description || '';
    const prodFeatures = p.features || [];
    const prodSpecs = JSON.stringify(p.specs || []);
    const prodApps = p.applications || [];
    const prodInds = p.industries || [];
    const prodDownloads = JSON.stringify(p.downloads || []);
    const prodFeatured = Boolean(p.featured);
    const prodPowerCat = p.powerSectorCategory || null;
    const prodRailwayCat = p.railwayCategory || null;

    // Check if product exists by slug OR by id
    const existing = await client.query(
      'SELECT id, slug FROM products WHERE slug = $1 OR id = $2',
      [prodSlug, prodId]
    );

    if (existing.rows.length > 0) {
      const targetId = existing.rows[0].id;
      await client.query(
        `UPDATE products SET
          id = $1, slug = $2, name = $3, category = $4, brand = $5, image = $6, gallery = $7,
          description = $8, overview = $9, features = $10, specs = $11, applications = $12,
          industries = $13, downloads = $14, featured = $15, power_sector_category = $16,
          railway_category = $17, updated_at = CURRENT_TIMESTAMP
        WHERE id = $18`,
        [
          prodId, prodSlug, prodName, prodCategory, prodBrand, prodImage, prodGallery,
          prodDesc, prodOverview, prodFeatures, prodSpecs, prodApps, prodInds,
          prodDownloads, prodFeatured, prodPowerCat, prodRailwayCat, targetId
        ]
      );
      updated++;
      console.log(`[UPDATE] (${prodId}) ${prodSlug} - "${prodName}"`);
    } else {
      await client.query(
        `INSERT INTO products (
          id, slug, name, category, brand, image, gallery, description, overview,
          features, specs, applications, industries, downloads, featured,
          power_sector_category, railway_category, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
        [
          prodId, prodSlug, prodName, prodCategory, prodBrand, prodImage, prodGallery,
          prodDesc, prodOverview, prodFeatures, prodSpecs, prodApps, prodInds,
          prodDownloads, prodFeatured, prodPowerCat, prodRailwayCat
        ]
      );
      inserted++;
      console.log(`[INSERT] (${prodId}) ${prodSlug} - "${prodName}"`);
    }
  }

  console.log(`\nSync Completed: ${inserted} inserted, ${updated} updated.`);

  const countRes = await client.query('SELECT COUNT(*) FROM products');
  console.log(`Total products in PostgreSQL database now: ${countRes.rows[0].count}`);

  await client.end();
}

run().catch(err => {
  console.error('Sync failed:', err);
  process.exit(1);
});
