const fs = require('fs');
let code = fs.readFileSync('src/data/products.ts', 'utf8');

// Replace imports with mock variables
code = code.replace(/import\s+(\w+)\s+from\s+["'].*?([^/"']+)\.png["'];/g, (match, varName, fileName) => {
  return `const ${varName} = "/src/assets/${fileName}.png";`;
});

// Strip TS types
code = code.replace(/export\s+type\s+[\s\S]*?^};/gm, '');
code = code.replace(/export\s+function\s+[\s\S]*?^}/gm, '');
code = code.replace(/:\s*(Product\[\]|IndustryHierarchyItem\[\]|Record<string,\s*string>|string\[\])/g, '');
code = code.replace(/\s+as\s+const/g, '');
code = code.replace(/export\s+const\s+/g, 'const ');

code += '\nmodule.exports = { products, BRANDS };';

const vm = require('vm');
const script = new vm.Script(code);
const context = vm.createContext({ module: {}, exports: {} });
script.runInContext(context);

const products = context.module.exports.products;
const brands = context.module.exports.BRANDS || [];
console.log('Extracted products count:', products ? products.length : 'none');

async function run() {
  if (products && products.length > 0) {
    const res = await fetch('http://localhost:8081/api/products/sync-all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(products)
    });
    const data = await res.json();
    console.log('Product sync result:', data);
  }

  // Also sync brands if any
  for (const b of brands) {
    await fetch('http://localhost:8081/api/brands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: b, website: '', description: '' })
    }).catch(() => {});
  }
  console.log('Brands synced!');
}

run().catch(console.error);
