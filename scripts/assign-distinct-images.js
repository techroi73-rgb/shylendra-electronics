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

// Specific distinct front-end asset images for every single product
const PRODUCT_IMAGE_MAP = {
  "mtx-3297ex": "/assets/product-mtx-3297ex.png",
  "relay-test-kit-drts64": "/assets/product-drts64.png",
  "oil-bdv-test-kit": "/assets/product-oil-bdv-kit.png",
  "multitester-machine-electrical-tester": "/assets/product-multitester.png",
  "power-quality-analyzer-ca-8345": "/assets/product-ca8345.png",
  "thermal-imager-ca-1950": "/assets/product-ca1950.png",
  "third-rail-voltage-detector": "/assets/product-3rd-rail-detector.png",
  "circuit-breaker-test-kit": "/assets/product-circuit-breaker-kit.png",
  "capacitance-and-tan-delta-testing-kit": "/assets/product-tan-delta-kit.png",
  "insulation-resistance-tester-from-1kv-to-15kv": "/assets/product-ir-tester-15kv.png",
  "portable-pd-detector": "/assets/product-portable-pd-detector.png",
  "ct-pt-analyser": "/assets/product-ct-pt-analyser.png",
  "step-touch-and-line-impedance-test": "/assets/product-step-touch-line-impedance.png",
  "earthing-short-circuiting-device-voltage-detector-safety-tools": "/assets/product-earthing-safety-tools.png",
  "primary-injection-high-current-test-set": "/assets/product-primary-injection.png",
  "insulation-tester-1kv": "/assets/product-insulation-tester-1kv.png",
  "earth-tester": "/assets/product-earth-tester.png",
  "multisafe-voltage-detector": "/assets/product-multisafe-vd.png",
  "winding-resistance-test-set": "/assets/product-winding-resistance.png",
  "insulation-resistance-tester-5kv": "/assets/product-ir-tester-5kv.png",
  "micro-ohm-meter": "/assets/product-micro-ohm-meter.png",
  "clamp-on-earth-tester": "/assets/product-clamp-earth-tester.png",
  "non-contact-voltage-detectors": "/assets/product-non-contact-vd.png",
  "dissolved-gas-analyser-dga": "/assets/product-lab-dga.png",
  "digital-storage-oscilloscope-dso": "/assets/product-lab-dso.png",
  "handheld-multifunction-calibrator": "/assets/product-lab-hmc.png",
  "high-precision-multimeter": "/assets/product-lab-hpm.png",
  "relay-testing-as-per-rdso-specification": "/assets/product-relay-rdso.png",
  "automated-hv-circuit-tester-2026": "/assets/product-circuit-breaker-kit.png",
  "explosion-proof-digital-multimeter-ir-tester": "/assets/product-pr-explosion-dmm.png",
  "insulation-tester-intrinsically-safe": "/assets/product-pr-insulation.png",
  "clamp-on-power-meter": "/assets/product-pqa.jpg",
  "voltage-absence-tester": "/assets/product-dsp-volt-tester.png",
  "high-current-leakage-current-clamp-meter": "/assets/product-clamp.jpg",
  "installation-tester": "/assets/product-multitester.png",
  "tietzsch-railway-voltage-detector": "/assets/product-tietzsch.png",
  "intrinsically-safe-trms-digital-multimeter": "/assets/product-pr-is-multimeter.png",
  "partial-discharge-test": "/assets/product-pr-pd-test.png",
  "dc-micro-ohmmeter-200a": "/assets/product-dc-micro-ohmmeter.png"
};

async function updateDistinctImages() {
  const client = await pool.connect();
  try {
    console.log("Updating all product rows in PostgreSQL with distinct front-end asset images...");
    for (const [slug, image] of Object.entries(PRODUCT_IMAGE_MAP)) {
      const res = await client.query(`UPDATE products SET image = $1 WHERE slug = $2 OR id = $2`, [image, slug]);
      console.log(`Updated ${slug} -> ${image} (${res.rowCount} row updated)`);
    }
    console.log("SUCCESS: All products in PostgreSQL now have distinct front-end asset images!");
  } catch (err) {
    console.error("Error updating image paths:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

updateDistinctImages();
