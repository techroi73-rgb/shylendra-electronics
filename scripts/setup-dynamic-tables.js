import pg from 'pg';

const pool = new pg.Pool({
  host: "168.119.64.101",
  port: 5432,
  database: "shyle879",
  user: "shyle879",
  password: "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
});

async function setupTables() {
  const client = await pool.connect();
  try {
    console.log("Setting up PostgreSQL tables for Brands, Site Settings, and Industries...");

    // 1. BRANDS TABLE & ALTER IF NEEDED
    await client.query(`
      CREATE TABLE IF NOT EXISTS brands (
        id VARCHAR(255) PRIMARY KEY,
        slug VARCHAR(255) UNIQUE,
        name VARCHAR(255) NOT NULL,
        logo TEXT,
        country VARCHAR(100),
        description TEXT,
        website VARCHAR(255),
        featured BOOLEAN DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure columns exist on brands
    await client.query(`ALTER TABLE brands ADD COLUMN IF NOT EXISTS slug VARCHAR(255);`);
    await client.query(`ALTER TABLE brands ADD COLUMN IF NOT EXISTS country VARCHAR(100);`);
    await client.query(`ALTER TABLE brands ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT true;`);

    // 2. SITE SETTINGS TABLE
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key VARCHAR(100) PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 3. INDUSTRIES TABLE
    await client.query(`
      CREATE TABLE IF NOT EXISTS industries (
        id VARCHAR(255) PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        tagline TEXT,
        description TEXT,
        banner_image TEXT,
        icon_name VARCHAR(100),
        applications TEXT[] DEFAULT '{}',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // --- SEED BRANDS ---
    const initialBrands = [
      {
        id: "brand-chauvin-arnoux",
        slug: "chauvin-arnoux",
        name: "Chauvin Arnoux",
        logo: "/assets/logo-chauvin.png",
        country: "France",
        description: "European leader in portable test and measurement instrumentation, power quality analyzers, and thermal imagers.",
        website: "https://www.chauvin-arnoux.com",
        featured: true
      },
      {
        id: "brand-isa",
        slug: "isa-altanova",
        name: "ISA (Altanova Group)",
        logo: "/assets/logo-isa.png",
        country: "Italy",
        description: "Global specialist in relay testing equipment, primary & secondary injection test sets, and substation diagnostics.",
        website: "https://www.altanova-group.com",
        featured: true
      },
      {
        id: "brand-tietzsch",
        slug: "tietzsch",
        name: "Tietzsch",
        logo: "/assets/logo-tietzsch.png",
        country: "Germany",
        description: "German manufacturer of VDE-certified high-voltage multimeters, 3rd rail voltage detectors, and intrinsically safe meters.",
        website: "https://tietzsch.de",
        featured: true
      },
      {
        id: "brand-myrkos",
        slug: "myrkos-morgan-schaffer",
        name: "Myrkos (Morgan Schaffer)",
        logo: "/assets/logo-myrkos.png",
        country: "Canada",
        description: "Precision laboratory DGA (Dissolved Gas Analysis) instruments for insulating oil diagnostics.",
        website: "https://www.morganschaffer.com",
        featured: true
      },
      {
        id: "brand-hmc",
        slug: "hmc-electronics",
        name: "HMC Diagnostics",
        logo: "/assets/logo-hmc.png",
        country: "United States",
        description: "Specialized transformer oil breakdown voltage (BDV) testers and precision laboratory equipment.",
        website: "https://www.hmc.com",
        featured: true
      }
    ];

    for (const b of initialBrands) {
      await client.query(`
        INSERT INTO brands (id, slug, name, logo, country, description, website, featured)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          name = EXCLUDED.name,
          logo = EXCLUDED.logo,
          country = EXCLUDED.country,
          description = EXCLUDED.description,
          website = EXCLUDED.website;
      `, [b.id, b.slug, b.name, b.logo, b.country, b.description, b.website, b.featured]);
    }

    // --- SEED SITE SETTINGS ---
    const defaultSettings = [
      { key: "company_name", value: "Shylendra Electronics" },
      { key: "company_tagline", value: "Authorized Representative & Partner for World-Class Electrical Testing Solutions" },
      { key: "contact_phone", value: "+91 9876543210" },
      { key: "whatsapp_number", value: "+91 9876543210" },
      { key: "contact_email", value: "sales@shylendra.co.in" },
      { key: "support_email", value: "support@shylendra.co.in" },
      { key: "office_address", value: "No. 42, Electronics Complex, Industrial Suburb, Rajajinagar, Bengaluru, Karnataka - 560010, India" },
      { key: "working_hours", value: "Monday - Saturday: 9:00 AM - 6:30 PM (IST)" },
      { key: "google_maps_embed", value: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6186981977725!2d77.5511874!3d12.9962383!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8438bf2281%3A0x8ad93d6e5374e2d3!2sRajajinagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" }
    ];

    for (const s of defaultSettings) {
      await client.query(`
        INSERT INTO site_settings (key, value)
        VALUES ($1, $2)
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
      `, [s.key, s.value]);
    }

    // --- SEED INDUSTRIES ---
    const initialIndustries = [
      {
        id: "ind-power-sector",
        slug: "power-sector",
        name: "Power Sector",
        tagline: "Generating Plants, Transmission Lines & Distribution Networks",
        description: "Comprehensive testing solutions for generation plants, high-voltage transmission lines, and distribution utilities. Ensure grid stability and zero unplanned downtime.",
        banner_image: "/assets/power-sector-banner.jpg",
        icon_name: "Zap",
        applications: ["Generating Plant Diagnostics", "Transmission Line Testing", "Distribution Network Safety", "Substation Relay Calibration"]
      },
      {
        id: "ind-railways-metro",
        slug: "railways-metro",
        name: "Railways & Metro",
        tagline: "Third Rail Detection, Traction Substations & Depot Safety",
        description: "VDE-certified 3rd rail voltage detectors, RDSO-compliant relay testing kits, and depot earthing tools designed specifically for rail and urban metro operations.",
        banner_image: "/assets/railway-sector-banner.jpg",
        icon_name: "Train",
        applications: ["3rd Rail Voltage Detection", "Traction Substation Audits", "Relay Testing & Calibration", "Depot Safety Tools"]
      },
      {
        id: "ind-laboratory",
        slug: "laboratory",
        name: "Laboratory & Diagnostics",
        tagline: "Precision DGA Oil Diagnostics & Calibration Benches",
        description: "State-of-the-art DGA (Dissolved Gas Analysis) systems, high-voltage oil breakdown testers, and turn-key calibration workbenches for electrical diagnostic labs.",
        banner_image: "/assets/laboratory-banner.jpg",
        icon_name: "FlaskConical",
        applications: ["Dissolved Gas Analysis (DGA)", "Oil BDV & Tan Delta Testing", "Precision Oscilloscopes", "Calibration Test Benches"]
      },
      {
        id: "ind-petroleum-refinery",
        slug: "petroleum-refinery",
        name: "Petroleum & Refinery",
        tagline: "ATEX Hazardous Zone & Intrinsically Safe Testing",
        description: "Intrinsically safe ATEX multimeters, thermal imagers, and explosion-proof diagnostic instruments certified for Zone 0, Zone 1, and Zone 2 refinery environments.",
        banner_image: "/assets/petroleum-refinery-banner.jpg",
        icon_name: "Fuel",
        applications: ["Zone 0 & Zone 1 ATEX Diagnostics", "Thermal Hotspot Detection", "Refinery Earth Resistance", "Intrinsically Safe Meters"]
      },
      {
        id: "ind-plant-maintenance",
        slug: "plant-maintenance",
        name: "Plant Maintenance",
        tagline: "Power Quality Analysis & Predictive Motor Diagnostics",
        description: "Handheld power quality analyzers, insulation resistance testers, and predictive maintenance kits to prevent motor burnouts and machine breakdown in industrial plants.",
        banner_image: "/assets/plant-maintenance-banner.jpg",
        icon_name: "Wrench",
        applications: ["Power Quality & Harmonic Analysis", "Predictive Motor Insulation", "Thermal Inspection", "Earth Ground Loop Testing"]
      },
      {
        id: "ind-substations",
        slug: "substations",
        name: "Substations",
        tagline: "Primary & Secondary Relay Injection Test Sets",
        description: "High-accuracy primary injection test sets, automated secondary relay testing systems, and circuit breaker timing analyzers for 11kV to 765kV substations.",
        banner_image: "/assets/industry-substation.jpg",
        icon_name: "Building2",
        applications: ["Secondary Relay Testing (ISA DRTS64)", "Primary Current Injection", "Circuit Breaker Timing", "CT/PT Ratio & Polarity"]
      },
      {
        id: "ind-safety-audits",
        slug: "safety-audits",
        name: "Safety & Audits",
        tagline: "High Voltage Personal Safety & Earthing Discharge",
        description: "Personal voltage detectors, earthing discharge rods, insulated safety gloves, and arc-flash protective tools for electrical safety compliance.",
        banner_image: "/assets/industry-safety.jpg",
        icon_name: "ShieldCheck",
        applications: ["Personal Voltage Detection", "Discharge Grounding Rods", "Step & Touch Potential Audits", "Safety Compliance Equipment"]
      },
      {
        id: "ind-manufacturing",
        slug: "manufacturing",
        name: "Manufacturing Plants",
        tagline: "Quality Control & Assembly Line Testing Systems",
        description: "Automated production line testing benches, micro-ohm resistance meters, and quality inspection tools for electrical panel builders and motor manufacturers.",
        banner_image: "/assets/hero-manufacturing-plants.png",
        icon_name: "Factory",
        applications: ["Transformer Winding Resistance", "DC Micro-Ohmmeter Inspection", "Assembly Line Insulation", "Panel Quality Testing"]
      }
    ];

    for (const ind of initialIndustries) {
      await client.query(`
        INSERT INTO industries (id, slug, name, tagline, description, banner_image, icon_name, applications)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          tagline = EXCLUDED.tagline,
          description = EXCLUDED.description,
          banner_image = EXCLUDED.banner_image,
          icon_name = EXCLUDED.icon_name,
          applications = EXCLUDED.applications;
      `, [ind.id, ind.slug, ind.name, ind.tagline, ind.description, ind.banner_image, ind.icon_name, ind.applications]);
    }

    console.log("SUCCESS: Brands, Site Settings, and Industries setup completed!");
  } finally {
    client.release();
    await pool.end();
  }
}

setupTables();
