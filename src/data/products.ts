import mtx3297ex from "../assets/product-mtx-3297ex.png";
import drts64 from "../assets/product-drts64.png";
import oilBdvKit from "../assets/product-oil-bdv-kit.png";
import multitester from "../assets/product-multitester.png";
import ca8345 from "../assets/product-ca8345.png";
import ca1950 from "../assets/product-ca1950.png";
import thirdRailDetector from "../assets/product-3rd-rail-detector.png";
import thirdRailVde from "../assets/product-3rd-rail-vde.png";
// Power Sector — Generating Plant / Transmission / Distribution
import cbKit from "../assets/product-circuit-breaker-kit.png";
import tanDelta from "../assets/product-tan-delta-kit.png";
import dcMicroOhmmeter from "../assets/product-dc-micro-ohmmeter.png";
import windingResistance from "../assets/product-winding-resistance.png";
import irTester15kv from "../assets/product-ir-tester-15kv.png";
import portablePdDetector from "../assets/product-portable-pd-detector.png";
import substationTestSystem from "../assets/product-substation-test-system.png";
import earthResistivityTester from "../assets/product-earth-resistivity-tester.png";
import ctPtAnalyser from "../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from "../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from "../assets/product-earthing-safety-tools.png";
import primaryInjection from "../assets/product-primary-injection.png";
import insulationTester1kv from "../assets/product-insulation-tester-1kv.png";
import earthTester from "../assets/product-earth-tester.png";
import acDcCurrentClamp from "../assets/product-ac-dc-current-clamp.png";
// Railway
import multisafeVd from "../assets/product-multisafe-vd.png";
import tietzschVd from "../assets/product-tietzsch.png";
import relayRdso from "../assets/product-relay-rdso.png";
import irTester5kv from "../assets/product-ir-tester-5kv.png";
import microOhmMeter from "../assets/product-micro-ohm-meter.png";
import clampEarthTester from "../assets/product-clamp-earth-tester.png";
// Laboratory
import labDga from "../assets/product-lab-dga.png";
import labDso from "../assets/product-lab-dso.png";
import labHmc from "../assets/product-lab-hmc.png";
import labHpm from "../assets/product-lab-hpm.png";
// Petroleum & Refinery
import prIsMultimeter from "../assets/product-pr-is-multimeter.png";
import prPdTest from "../assets/product-pr-pd-test.png";
import prExplosionDmm from "../assets/product-pr-explosion-dmm.png";
import prInsulation from "../assets/product-pr-insulation.png";
import prClamp from "../assets/product-pr-clamp.png";
// Plant Maintenance
import pmVat from "../assets/product-pm-vat.png";
import pmClamp from "../assets/product-pm-clamp.png";
import pmIt from "../assets/product-pm-it.png";
import pmIr from "../assets/product-pm-ir.png";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  image: string;
  gallery?: string[];
  description: string;
  overview?: string;
  features?: string[];
  specs?: { label: string; value: string }[];
  applications?: string[];
  industries: string[];
  downloads?: { label: string; href: string; type: "brochure" | "datasheet" | "manual" }[];
  featured?: boolean;
  powerSectorCategory?: "generating-plant" | "transmission-segment" | "distribution";
  railwayCategory?: "metro-railways" | "railway-application";
  createdAt: string;
};

export type IndustryHierarchyItem = {
  id: string;
  name: string;
  to: string;
  description: string;
  subcategories?: {
    id: string;
    name: string;
    to: string;
    description: string;
  }[];
};

export const INDUSTRY_HIERARCHY: IndustryHierarchyItem[] = [
  {
    id: "power-sector",
    name: "Power Sector",
    to: "/industries/power-sector",
    description: "High-voltage commissioning, protection & substation diagnostic instruments",
    subcategories: [
      { id: "generating-plant", name: "Generating Plant", to: "/industries/power-sector/generating-plant", description: "Generation testing, generator protection & circuit breakers" },
      { id: "transmission-segment", name: "Transmission Segment", to: "/industries/power-sector/transmission-segment", description: "EHV transmission line, CT/PT & line impedance testing" },
      { id: "distribution", name: "Distribution", to: "/industries/power-sector/distribution", description: "Substation distribution, insulation & earth loop testing" },
    ],
  },
  {
    id: "railways",
    name: "Railways",
    to: "/industries/railways-metro",
    description: "Traction power, signaling, RDSO testing & third-rail voltage detection",
    subcategories: [
      { id: "metro-railways", name: "Metro Railways", to: "/industries/railways-metro/metro-railways", description: "3rd rail voltage detectors & metro traction safety tools" },
      { id: "railway-application", name: "Railway Application", to: "/industries/railways-metro/railway-application", description: "RDSO relay testing, insulation resistance, micro ohm & earth loop" },
    ],
  },
  {
    id: "laboratory",
    name: "Laboratory",
    to: "/industries/laboratory",
    description: "High-precision oscilloscopes, calibrators, multimeters, oil BDV & DGA analyzers",
  },
  {
    id: "petroleum-industry",
    name: "Petroleum Industry",
    to: "/industries/petroleum-refinery",
    description: "ATEX / IEC Ex intrinsically safe instruments for hazardous & explosive environments",
  },
  {
    id: "plant-maintenance",
    name: "Plant Maintenance",
    to: "/industries/plant-maintenance",
    description: "Predictive maintenance, voltage absence testing, thermal imaging & machine safety",
  },
];

export const CATEGORIES = [
  "Digital Multimeter / Industrial Testing Instrument",
  "Relay Testing Equipment",
  "Oil Testing Equipment",
  "Machine & Electrical Safety Tester",
  "Power Quality Analyzer",
  "Thermal Imaging Camera",
  "Railway Testing Equipment",
  "Insulation Resistance Tester",
  "Earth Testing Equipment",
  "Voltage Detector & Safety Tools",
  "Circuit Breaker Test Equipment",
  "Capacitance & Tan Delta Test Kit",
  "Micro-Ohmmeter",
  "Winding Resistance Test Set",
  "Partial Discharge Test Equipment",
  "CT / PT Analyser",
  "Primary Injection Test Set",
  "Dissolved Gas Analyser",
  "Oscilloscope",
  "Calibrator",
  "Clamp Meter",
  "IR Thermometer",
];

export const BRANDS = [
  "Chauvin Arnoux",
  "Doble",
  "Tietzsch",
  "Metrel",
];

// Aliases for legacy brand names → canonical name
const BRAND_ALIASES: Record<string, string> = {
  "isa": "Doble",
  "isa altanova": "Doble",
  "isa / altanova": "Doble",
  "altanova": "Doble",
  "doble": "Doble",
  "doble engineering": "Doble",
  "chauvin arnoux": "Chauvin Arnoux",
  "chauvinarnoux": "Chauvin Arnoux",
  "chauvin arnoux group": "Chauvin Arnoux",
  "metrel": "Metrel",
  "tietzsch": "Tietzsch",
};

export function canonicalBrand(name: string): string {
  return BRAND_ALIASES[name.trim().toLowerCase()] ?? name;
}

export function brandSlug(name: string): string {
  return canonicalBrand(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const INDUSTRIES = [
  "Power Sector",
  "Railways & Metro",
  "Laboratory",
  "Petroleum & Refinery",
  "Plant Maintenance",
  "Manufacturing",
  "Substations",
  "Safety & Audits",
];

const APPLICATIONS_DEFAULT = [
  "Power sector commissioning and audits",
  "Railways & metro electrical systems",
  "Laboratories and R&D facilities",
  "Refineries and petrochemical plants",
  "Industrial plant maintenance",
  "Electrical manufacturing QA/QC",
];

const DEFAULT_DOWNLOADS = [
  { label: "Product Brochure (PDF)", href: "#", type: "brochure" as const },
  { label: "Technical Datasheet (PDF)", href: "#", type: "datasheet" as const },
];

export const products: Product[] = [

  // =========================================================================
  // 2. RAILWAYS & METRO (METRO RAILWAYS & RAILWAY APPLICATION)
  // =========================================================================
  {
    id: "3rd-rail-voltage-detector-vde",
    slug: "3rd-rail-voltage-detector-vde",
    name: "3rd Rail Voltage Detector (VDE)",
    category: "Railway Testing Equipment",
    brand: "Tietzsch",
    image: thirdRailVde,
    description:
      "Nominal voltage range: 1100V AC / 1500V DC with automatic voltage detection, surge voltage strength >18KV, LED indication with colour-coded indication, and magnet for secure contact.",
    features: [
      "Nominal voltage range of 1100V AC / 1500V DC with automatic voltage detection.",
      "Surge voltage strength of >18KV",
      "LED indication colour coded. Magnet for secure contact",
    ],
    specs: [
      { label: "Nominal Voltage Range", value: "1100V AC / 1500V DC" },
      { label: "Voltage Detection", value: "Automatic voltage detection" },
      { label: "Surge Voltage Strength", value: "> 18 kV" },
      { label: "Visual Indication", value: "LED indication with colour-coded indication" },
      { label: "Contact Attachment", value: "Magnet for secure contact" },
      { label: "Industry / Application", value: "Railway / Metro Railway / Third Rail voltage detection" },
    ],
    applications: [
      "Metro Railway / Third Rail voltage detection",
      "Trackside and depot electrical safety checks",
      "Safe line clearance verification before track maintenance",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "metro-railways",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-06-14",
  },
  {
    id: "multisafe-voltage-detector",
    slug: "multisafe-voltage-detector",
    name: "Multisafe Voltage Detector",
    category: "Voltage Detector & Safety Tools",
    brand: "Tietzsch",
    image: multisafeVd,
    description:
      "Nominal voltage range: 50V–36kV AC/DC with automatic voltage detection, surge voltage strength >500kV, LED indication, and buzzer function available.",
    features: [
      "Nominal voltage range of 50V-36kV AC / DC with automatic voltage detection.",
      "Surge voltage strength of >500kV",
      "LED indication and buzzer function available.",
    ],
    specs: [
      { label: "Nominal Voltage Range", value: "50V–36kV AC/DC" },
      { label: "Voltage Detection", value: "Automatic voltage detection" },
      { label: "Surge Voltage Strength", value: "> 500 kV" },
      { label: "Visual Indication", value: "LED indication" },
      { label: "Acoustic Alert", value: "Buzzer function available" },
      { label: "Industry / Application", value: "Railway / Railway electrical safety and voltage detection" },
    ],
    applications: [
      "Railway electrical safety and voltage detection",
      "Overhead traction line clearance in metro and railway corridors",
      "Switchgear and transformer substation safety audits",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "metro-railways",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-06-01",
  },
  {
    id: "relay-testing-rdso-specification",
    slug: "relay-testing-rdso-specification",
    name: "Relay Testing as per RDSO Specification",
    category: "Relay Testing Equipment",
    brand: "Doble",
    image: relayRdso,
    description:
      "Two current outputs with high power at 15 Hz, maximum current output: 250 A, maximum AC voltage output: 250 V, and maximum DC voltage output: 300 V.",
    features: [
      "Two current outputs and high power at 15 Hz",
      "Max current output: 250 A",
      "Max AC voltage output: 250 V and DC voltage of 300V",
    ],
    specs: [
      { label: "Specification", value: "RDSO Compliant" },
      { label: "Current Outputs", value: "Two current outputs (high power at 15 Hz)" },
      { label: "Max Current Output", value: "250 A" },
      { label: "Max AC Voltage Output", value: "250 V" },
      { label: "Max DC Voltage Output", value: "300 V" },
      { label: "Industry / Application", value: "Railway / Railway relay testing according to RDSO specifications" },
    ],
    applications: [
      "Railway relay testing according to RDSO specifications",
      "Indian Railways signaling and interlocking relay testing",
      "Traction substation protection system maintenance",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "railway-application",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-30",
  },
  {
    id: "insulation-resistance-tester",
    slug: "insulation-resistance-tester",
    name: "Insulation Resistance Tester",
    category: "Insulation Resistance Tester",
    brand: "Chauvin Arnoux",
    image: irTester5kv,
    description:
      "Measurement range: 10 kΩ to 10 TΩ, test voltages: 40–5100 V, step voltage function suitable for testing old motors/generators, DAR, PI and DD quality ratios calculated automatically, resistance can be calculated at reference temperature.",
    features: [
      "Measurement range: 10 kΩ to 10 TΩ & test voltages 40-5100V",
      "Step voltage function suitable for testing old motor/generators",
      "DAR, PI and DD quality ratios calculated automatically.",
      "Calculate resistance at reference temperature",
    ],
    specs: [
      { label: "Measurement Range", value: "10 kΩ to 10 TΩ" },
      { label: "Test Voltages", value: "40–5100 V" },
      { label: "Step Voltage Function", value: "Suitable for testing old motors/generators" },
      { label: "Diagnostic Quality Ratios", value: "DAR, PI and DD calculated automatically" },
      { label: "Temperature Calculation", value: "Resistance can be calculated at reference temperature" },
      { label: "Industry / Application", value: "Railway / Insulation testing of railway electrical equipment, motors and generators" },
    ],
    applications: [
      "Insulation testing of railway electrical equipment, motors and generators",
      "Signaling cable health and traction feeder line insulation testing",
      "Overhead OHE mast and insulator resistance diagnostics",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "railway-application",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-29",
  },
  {
    id: "micro-ohm-meter",
    slug: "micro-ohm-meter",
    name: "Micro Ohm Meter",
    category: "Micro-Ohmmeter",
    brand: "Doble",
    image: microOhmMeter,
    description:
      "Measurement range: 2 mΩ to 20 kΩ, 4.3-inch colour TFT display, backlit display, measurement accuracy: 0.03%, resolution: 0.1 µΩ on the 2 mΩ range, mains + battery operated, built-in thermal paper printer.",
    features: [
      "Measurement ranges from 2mΩ to 20kΩ",
      "4.3\" colour TFT display w/ backlit",
      "Best Measurement Accuracy of 0.03 %",
      "Resolution 0.1 µΩ on 2 mΩ range.",
      "Mains cum Battery operated. Inbuilt thermal paper printer",
    ],
    specs: [
      { label: "Measurement Range", value: "2 mΩ to 20 kΩ" },
      { label: "Display", value: "4.3-inch colour TFT display (backlit)" },
      { label: "Measurement Accuracy", value: "0.03%" },
      { label: "Resolution", value: "0.1 µΩ on the 2 mΩ range" },
      { label: "Power Supply", value: "Mains + battery operated" },
      { label: "Printer", value: "Built-in thermal paper printer" },
      { label: "Industry / Application", value: "Railway / Low-resistance measurement for railway electrical systems and connections" },
    ],
    applications: [
      "Low-resistance measurement for railway electrical systems and connections",
      "Rail joint, fishplate bond and track continuity resistance testing",
      "Overhead OHE contact wire splice resistance checks",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "railway-application",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-28",
  },
  {
    id: "clamp-on-earth-tester",
    slug: "clamp-on-earth-tester",
    name: "Clamp-on Earth Tester",
    category: "Earth Testing Equipment",
    brand: "Chauvin Arnoux",
    image: clampEarthTester,
    description:
      "Easy measurement of loop impedance in a parallel earth network, loop impedance measurement: 0.01Ω to 1500Ω, current measurement: 0.2mA to 40A.",
    features: [
      "Easy to measure loop impedance in a parallel earth network",
      "Measurement of loop impedances from 0.01Ω to 1500Ω",
      "Current measurements from 0.2mA to 40A",
    ],
    specs: [
      { label: "Loop Impedance Measurement", value: "0.01 Ω to 1500 Ω" },
      { label: "Current Measurement", value: "0.2 mA to 40 A True-RMS" },
      { label: "Network Type", value: "Parallel earth network" },
      { label: "Testing Method", value: "Easy measurement without disconnecting earth electrodes" },
      { label: "Industry / Application", value: "Railway / Railway earthing and earth-loop testing" },
    ],
    applications: [
      "Railway earthing and earth-loop testing",
      "Railway signaling mast and track grounding verification",
      "OHE structure grounding resistance monitoring",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "railway-application",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-27",
  },
  {
    id: "tietzsch",
    slug: "tietzsch",
    name: "Tietzsch",
    category: "Voltage Detector & Safety Tools",
    brand: "Tietzsch",
    image: tietzschVd,
    description:
      "Suitable for quickly and reliably determining voltage between overhead line and rail in railway systems, also suitable for voltage measurement in switchgears, surge voltage strength: >200 kV, surge protection provided by moulded protective resistors, voltage level and frequency displayed on the large display.",
    features: [
      "It is particularly suitable for quickly and reliably determining the voltages between the overhead line and the rail of railway systems and voltages in switchgears",
      "Surge voltage strength > 200 kV due to moulded protective resistors",
      "The voltage level and frequency are displayed on the large display",
    ],
    specs: [
      { label: "Primary Application", value: "Voltage between overhead line and rail in railway systems" },
      { label: "Switchgear Application", value: "Also suitable for voltage measurement in switchgears" },
      { label: "Surge Voltage Strength", value: "> 200 kV" },
      { label: "Surge Protection", value: "Provided by moulded protective resistors" },
      { label: "Display Readings", value: "Voltage level and frequency displayed on the large display" },
      { label: "Industry / Application", value: "Railway / Railway overhead-line and rail voltage detection, including switchgear applications" },
    ],
    applications: [
      "Railway overhead-line and rail voltage detection, including switchgear applications",
      "Mainline railway overhead traction line clearance",
      "Depot overhead conductor rail maintenance",
    ],
    industries: ["Railways & Metro"],
    railwayCategory: "railway-application",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-31",
  },

  // =========================================================================
  // 3. LABORATORY
  // =========================================================================
  {
    id: "lab-dso",
    slug: "digital-storage-oscilloscope",
    name: "Digital Storage Oscilloscope (DSO)",
    category: "Oscilloscope",
    brand: "Chauvin Arnoux",
    image: labDso,
    description:
      "Sampling rate up to 2.5 GS/s in one-shot mode and 100 GS/s in ETS zoom mode, 4 isolated channels, 300 MHz bandwidth, 2,500 real acquisition points, touchscreen with Android-style icons/graphical commands, and customizable channel colours.",
    features: [
      "Sampling rate of 2.5 GS/s in one-shot mode and max. 100 GS/s in ETS zoom mode.",
      "4 Isolated channels with 300Mhz bandwidth",
      "2,500 real acquisition points on screen - Vectors with interpolation",
      "Touch screen – ANDROID-type icons and graphical commands – customizable channel colours",
    ],
    specs: [
      { label: "Sampling Rate", value: "2.5 GS/s (One-shot) / 100 GS/s (ETS Zoom Mode)" },
      { label: "Channels", value: "4 Fully Isolated 600 V CAT III Channels" },
      { label: "Bandwidth", value: "300 MHz" },
      { label: "Acquisition Memory", value: "2,500 real acquisition points per channel" },
      { label: "Display & Controls", value: "Colour Touchscreen with Android-style icons" },
      { label: "Channel Visuals", value: "Fully customizable channel colours & trace settings" },
      { label: "Safety Rating", value: "600 V CAT III / 1000 V CAT II" },
    ],
    applications: [
      "Electronics design & development laboratories",
      "Power electronics switching and inverter analysis",
      "University and technical institute electrical test benches",
    ],
    industries: ["Laboratory", "Manufacturing"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-24",
  },
  {
    id: "lab-hmc",
    slug: "handheld-multifunction-calibrator",
    name: "Handheld Multifunction Calibrator",
    category: "Calibrator",
    brand: "Chauvin Arnoux",
    image: labHmc,
    description:
      "Rugged handheld calibrator measuring and simulating DC voltage (50 mV–50 V), DC current (up to 50 mA), frequency, resistance, thermocouples and RTDs with temperature measurement from 0 °C to 1820 °C.",
    features: [
      "DC voltage of 50mV to 50 V and DC current with 50 mA.",
      "Capability to Measure & Simulate DC Voltages, DC Current, Frequency, Resistance, Thermocouples & RTDs",
      "By using thermocouple 0°C to 1820°C temperature can be measure",
    ],
    specs: [
      { label: "DC Voltage Range", value: "50 mV to 50 V (Measure & Simulate)" },
      { label: "DC Current Range", value: "0 to 50 mA (Measure & Simulate)" },
      { label: "Temperature Range", value: "0 °C to 1820 °C (Sensor dependent)" },
      { label: "Sensors Supported", value: "14 Thermocouple types + RTDs (Pt100, Pt1000, Cu)" },
      { label: "Additional Signals", value: "Frequency (10 kHz), Resistance (4000 Ω)" },
      { label: "Functions", value: "Ramp, step, transmitter power supply (24 V loop)" },
    ],
    applications: [
      "Process control loop calibration (4-20 mA, 0-10 V)",
      "Temperature sensor calibration and QA testing",
      "Field instrumentation and transmitter calibration",
    ],
    industries: ["Laboratory", "Manufacturing"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-23",
  },
  {
    id: "lab-hpm",
    slug: "high-precision-multimeter",
    name: "High Precision Multimeter",
    category: "Digital Multimeter / Industrial Testing Instrument",
    brand: "Chauvin Arnoux",
    image: labHpm,
    description:
      "Top-of-range graphical multimeter featuring 100k-count graphical display, IP67 protection, 70 × 52 mm LCD, 200 kHz bandwidth, 0.02% accuracy, secondary measurements, wrong-input warning, and automatic function recognition.",
    features: [
      "High-performance graphical Multimeter with 100k counts. IP67 protection against water projection and dust, ideal for outdoor conditions",
      "Easy-to-read 70x52 mm LCD screen. Secondary measurements in addition to the main measurement to facilitate analysis.",
      "Top-of-the-range specifications: 100 kcts, 200 kHz bandwidth and 0.02% accuracy",
      "Audible alert when the cables are connected to the wrong inputs and automatic recognition of the function",
    ],
    specs: [
      { label: "Display", value: "100,000 counts, 70 × 52 mm backlit graphical LCD" },
      { label: "Basic Accuracy", value: "0.02% DC voltage accuracy" },
      { label: "Bandwidth", value: "200 kHz True-RMS AC+DC" },
      { label: "Ingress Protection", value: "IP67 (Dust tight & water immersion)" },
      { label: "Safety Rating", value: "CAT IV 600 V / CAT III 1000 V" },
      { label: "Smart Safety", value: "Wrong-input visual/audible alert + auto function sensing" },
    ],
    applications: [
      "Calibration and standards laboratories",
      "Precision electronics troubleshooting and repair",
      "Industrial benchtop and field verification",
    ],
    industries: ["Laboratory", "Manufacturing"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-22",
  },
  {
    id: "oil-bdv-kit",
    slug: "oil-bdv-test-kit",
    name: "Oil BDV Test Kit",
    category: "Laboratory Equipment",
    brand: "Doble",
    image: oilBdvKit,
    description:
      "Fully automatic microprocessor-controlled 100 kV transformer oil breakdown voltage test set with user-variable rise rate, preprogrammed standards and integrated thermal printer.",
    features: [
      "Fully automatic microprocessor based Oil BDV kit.",
      "Output voltage of 100kV, with user variable voltage rise rate.",
      "Preprogramed international test standards and with customized test sequences.",
      "In built thermal printer facility",
    ],
    specs: [
      { label: "Output Voltage", value: "0 to 100 kV AC" },
      { label: "Voltage Rise Rate", value: "0.5 kV/s to 5 kV/s (user-variable)" },
      { label: "Control Mode", value: "Fully automatic microprocessor controlled" },
      { label: "Test Standards", value: "IEC 60156, ASTM D877, ASTM D1816, BS 5874, IS 6792" },
      { label: "Printer", value: "Built-in thermal printer" },
    ],
    applications: [
      "Transformer dielectric oil testing",
      "Switchgear and circuit-breaker oil condition monitoring",
      "NABL laboratory oil testing and quality verification",
    ],
    industries: ["Laboratory"],
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-23",
  },
  {
    id: "lab-dga",
    slug: "dissolved-gas-analyser",
    name: "Dissolved Gas Analyser (DGA)",
    category: "Dissolved Gas Analyser",
    brand: "Doble",
    image: labDga,
    description:
      "Portable DGA delivering results in approximately 2 minutes with on-screen oil sampling and gas extraction instructions, measurement of nine key gases, step-by-step screen operation, diagnostic tools, and solubility coefficients for common insulating oils.",
    features: [
      "Accurate results in just 2 minutes also with On-screen oil sampling and gas extraction instructions.",
      "Interference-free measurement of all nine gases",
      "Intuitive step-by-step on-screen operation. Built-in diagnostic tools and solubility coefficients for all common insulating oils",
    ],
    specs: [
      { label: "Analysis Time", value: "~2 minutes per test" },
      { label: "Gases Detected", value: "9 Gases: H2, CH4, C2H6, C2H4, C2H2, CO, CO2, O2, N2" },
      { label: "Screen Guidance", value: "Step-by-step interactive graphical sampling workflow" },
      { label: "Diagnostic Standards", value: "Duval Triangle, IEC 60599, IEEE C57.104, Rogers Ratios" },
      { label: "Oil Compatibility", value: "Mineral oil, silicon fluid, natural and synthetic esters" },
      { label: "Portability", value: "Compact field-deployable lab chassis with internal battery" },
    ],
    applications: [
      "Transformer health assessment and early fault diagnosis",
      "On-site emergency DGA testing for generation/transmission assets",
      "Laboratory testing and oil reclamation verification",
    ],
    industries: ["Laboratory"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-25",
  },

  // =========================================================================
  // 4. PETROLEUM INDUSTRY
  // =========================================================================
  {
    id: "pr-is-multimeter",
    slug: "intrinsically-safe-trms-digital-multimeter",
    name: "Intrinsically Safe TRMS Digital Multimeter",
    category: "Digital Multimeter / Industrial Testing Instrument",
    brand: "Chauvin Arnoux",
    image: prIsMultimeter,
    description:
      "ATEX/IEC Ex certified TRMS digital multimeter engineered specifically for hazardous, volatile and explosive petroleum and chemical atmospheres.",
    features: [
      "Certified ATEX/IEC Ex IIC (gas) 0, 1, 2, IIIC (dust) 20, 21, 22 and Mines M1",
      "TRMS AC+DC acquisition",
      "1µV resolution for voltage and 0.01 µA resolution for current",
      "Large 5.7'' backlit digital screen",
      "MTX 3297Ex for use in : Oil, Chemical, Pharmaceuticals, Mining industry etc.",
    ],
    specs: [
      { label: "ATEX Zone", value: "Zone 0, 1, 2 (Gas Group IIC)" },
      { label: "Measurement", value: "True-RMS AC/DC Voltage & Current" },
      { label: "Safety Rating", value: "CAT IV 600 V / CAT III 1000 V" },
      { label: "Bandwidth", value: "20 kHz TRMS" },
      { label: "Protection", value: "IP67 explosion-proof casing" },
    ],
    applications: [
      "Petroleum refineries and petrochemical processing units",
      "LPG / CNG gas bottling and distribution facilities",
      "Offshore drilling rigs and fuel storage terminals",
    ],
    industries: ["Petroleum & Refinery", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-21",
  },
  {
    id: "pr-pd-test",
    slug: "partial-discharge-test",
    name: "Partial Discharge Test",
    category: "Partial Discharge Test Equipment",
    brand: "Doble",
    image: prPdTest,
    description:
      "microAQUILA: Ultimate portable solution for PD assessment with online testing at any voltage level while equipment is in service.",
    features: [
      "microAQUILA: Ultimate portable solution for PD assessment",
      "Online Testing at any voltage level while equipment is in service",
      "Innovative software T/F-Map for Partial Discharge recording and advanced analysis",
      "Ultra Wide Band, fast integrated processing capability",
    ],
    specs: [
      { label: "Model", value: "microAQUILA" },
      { label: "Operation Mode", value: "Online testing at any voltage level while equipment is in service" },
      { label: "Analysis Software", value: "Innovative software T/F-Map for PD recording & advanced analysis" },
      { label: "Bandwidth", value: "Ultra Wide Band, fast integrated processing capability" },
      { label: "Portability", value: "Rugged, portable all-in-one carrying case" },
    ],
    applications: [
      "Refinery medium-voltage GIS switchgear PD diagnostics",
      "Critical pump motor and generator cable termination testing",
      "Transformer bushing and cable joint online monitoring",
    ],
    industries: ["Power Sector", "Petroleum & Refinery", "Substations"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-20",
  },
  {
    id: "pr-explosion-dmm",
    slug: "explosion-proof-digital-multimeter-ir-tester",
    name: "Explosion-Proof Digital Multimeter / IR Tester",
    category: "Digital Multimeter / Industrial Testing Instrument",
    brand: "Chauvin Arnoux",
    image: prExplosionDmm,
    description:
      "ATEX-certified dual-function multimeter and insulation resistance tester approved for intrinsically safe circuits up to 1000 V in explosive refinery environments.",
    features: [
      "Intrinsically safe Multimeter for potentially explosive atmosphere with ATEX certified.",
      "approved for intrinsically safe and not intrinsically safe circuits up to 1000 V",
      "extremely resistant to voltage - CAT IV - 1000 V. Intrinsically safe energy pack NiMH battery or Li-battery",
    ],
    specs: [
      { label: "Certification", value: "ATEX / IEC Ex certified" },
      { label: "Insulation Test", value: "50 V, 100 V, 250 V, 500 V, 1000 V up to 2 GΩ" },
      { label: "Multimeter Functions", value: "Voltage, Current, Resistance, Continuity, Frequency" },
      { label: "Safety Rating", value: "CAT IV 600 V / CAT III 1000 V" },
    ],
    applications: [
      "Refinery electrical instrumentation maintenance",
      "Hazardous area motor insulation testing",
      "Oil pipeline cathodic protection and sensor audits",
    ],
    industries: ["Petroleum & Refinery", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-19",
  },
  {
    id: "pr-insulation",
    slug: "insulation-tester-intrinsically-safe",
    name: "Insulation Tester (Intrinsically Safe)",
    category: "Insulation Resistance Tester",
    brand: "Tietzsch",
    image: prInsulation,
    description:
      "Intrinsically safe insulation tester covering 1 kΩ to 2 TΩ with test voltages 32 V / 100 V / 500 V, external voltage indication, and dangerous voltage warning LED.",
    features: [
      "Insulation resistance ranges from 1 kΩ to 2 TΩ with intrinsically safe IR tester.",
      "With test voltage of 32,100 and 500V.",
      "indication of external voltage and integrated voltage of capacitances",
      "clear LED indicator for dangerous voltage",
    ],
    specs: [
      { label: "Measurement Range", value: "1 kΩ to 2 TΩ" },
      { label: "Test Voltages", value: "32 V, 100 V, 500 V" },
      { label: "Safety Warning", value: "Dangerous live-voltage LED and lock-out" },
      { label: "Protection", value: "IP54 intrinsically safe rating" },
    ],
    applications: [
      "Refinery intrinsic safety barrier verification",
      "Hazardous area field cabling and sensor wiring tests",
      "Petrochemical plant turnaround electrical audits",
    ],
    industries: ["Petroleum & Refinery", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-18",
  },
  {
    id: "pr-clamp",
    slug: "clamp-on-power-meter",
    name: "Clamp-On Power Meter",
    category: "Clamp Meter",
    brand: "Chauvin Arnoux",
    image: prClamp,
    description:
      "High-performance AC/DC clamp meter with power, energy, harmonic analysis up to 25th order, THD, true inrush, Bluetooth, and PC reporting software.",
    features: [
      "AC and DC measurements. AC and DC voltage up to 1,000 V. Current: 2,000 AAC/ 3,000 ADC",
      "Power and energy measurements. Power values: W/VA/var, PF & DPF",
      "Harmonics up to the 25th order, THD-f & THD-r",
      "TrueInrush current measurement.",
      "Bluetooth interface and PC software. Data recording",
    ],
    specs: [
      { label: "Voltage Range", value: "Up to 1000 V AC / DC" },
      { label: "Current Range", value: "Up to 2000 A AC / 3000 A DC" },
      { label: "Harmonics", value: "Up to 25th order + THD-F / THD-R" },
      { label: "Jaw Capacity", value: "60 mm conductor diameter" },
      { label: "Safety Rating", value: "CAT IV 1000 V" },
    ],
    applications: [
      "Refinery heavy compressor and pump motor load monitoring",
      "Uninterruptible power supply (UPS) and battery bank audits",
      "Hazardous plant harmonic pollution troubleshooting",
    ],
    industries: ["Petroleum & Refinery", "Plant Maintenance"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-17",
  },
  {
    id: "ca1950",
    slug: "thermal-imaging-camera",
    name: "Thermal Imaging Camera",
    category: "Thermal Imaging Camera",
    brand: "Chauvin Arnoux",
    image: ca1950,
    description:
      "Professional thermal camera for electrical, mechanical and building thermographic inspection.",
    features: [
      "thermal audits fault detection: thermal bridges, seepage, presence of humidity",
      "electrical maintenance: detection of faulty contacts, unbalance, etc.",
      "mechanical maintenance: detection of wear points, motor overheating, lubrication problems, etc.",
      "display on a wide 2.8-inch screen with automatic brightness adjustment the field of view (38°x28°) is focus-free, which means that the image remains sharp whatever the distance",
    ],
    specs: [
      { label: "Display", value: "2.8-inch LCD with automatic brightness" },
      { label: "Field of View", value: "38° x 28° Focus-Free" },
      { label: "Thermal Sensitivity", value: "< 0.08 °C at 30 °C (80 mK)" },
      { label: "Temperature Range", value: "-20 °C to +250 °C" },
    ],
    applications: [
      "Electrical switchgear and MCC panel thermography",
      "Motor, gearbox and bearing overheating diagnostics",
      "Petroleum, chemical and industrial plant maintenance",
    ],
    industries: ["Petroleum & Refinery", "Plant Maintenance"],
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-16",
  },

  // =========================================================================
  // 5. PLANT MAINTENANCE
  // =========================================================================
  {
    id: "pm-vat",
    slug: "voltage-absence-tester",
    name: "Voltage Absence Tester",
    category: "Voltage Detector & Safety Tools",
    brand: "Tietzsch",
    image: pmVat,
    description:
      "Essential safety tool for electricians to confirm absence of voltage before working on installations up to 1000 V, compliant with IEC 61243-3, CAT IV rating, and stray-voltage detection.",
    features: [
      "Essential tool for electricians to check that no voltage is present before working on any electrical installation connected to the network.",
      "Compliant with IEC 61243-3, it can be used to work on any 1,000 V CAT IV, indoors or outdoors.",
      "The comprehensive Autotest checks the electrical circuits, the power supply, the displays and the condition of the measurement leads.",
      "Stray voltage detection",
    ],
    specs: [
      { label: "Standard Compliance", value: "IEC 61243-3 / EN 50110-1" },
      { label: "Voltage Range", value: "1 V to 1000 V AC / 1500 V DC" },
      { label: "Safety Category", value: "CAT IV 1000 V" },
      { label: "Autotest Function", value: "Built-in complete circuit & battery autotest" },
      { label: "Phase Sequence", value: "2-pole phase rotation indication" },
    ],
    applications: [
      "Industrial electrical lock-out / tag-out (LOTO) safety protocols",
      "Main switchboard and distribution board isolation verification",
      "Plant machinery emergency maintenance",
    ],
    industries: ["Plant Maintenance", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-16",
  },
  {
    id: "pm-clamp",
    slug: "high-current-leakage-clamp-meter",
    name: "High Current / Leakage Current Clamp Meter",
    category: "Clamp Meter",
    brand: "Chauvin Arnoux",
    image: pmClamp,
    description:
      "Two-in-one clamp meter and digital multimeter measuring leakage current from 30 µA up to 2000 A AC / 3000 A DC with 50/60 Hz anti-harmonic filter and true inrush.",
    features: [
      "Current: 30 µA to 100 A AC. 10,000-count backlit display",
      "50/60 Hz anti-harmonic filter",
      "Current: 2,000 A AC/ 3,000 ADC. AC and DC voltage up to 1,000 V.",
      "TrueInrush current measurement. 2 in 1 clamp meter + Digital Multimeter",
      "Data recording",
    ],
    specs: [
      { label: "Leakage Resolution", value: "1 µA resolution (30 µA to 100 A AC)" },
      { label: "High Current Range", value: "Up to 2000 A AC / 3000 A DC" },
      { label: "Voltage Measurement", value: "Up to 1000 V AC / DC" },
      { label: "Filter", value: "50/60 Hz anti-harmonic low-pass filter" },
      { label: "Safety Rating", value: "CAT IV 600 V" },
    ],
    applications: [
      "Locating earth leakage faults and intermittent RCD tripping",
      "Motor feeder current imbalance and leakage monitoring",
      "Plant HVAC and heavy machinery current load auditing",
    ],
    industries: ["Plant Maintenance", "Manufacturing"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-15",
  },
  {
    id: "pm-ir",
    slug: "ir-thermometer",
    name: "IR Thermometers",
    category: "IR Thermometer",
    brand: "Chauvin Arnoux",
    image: pmIr,
    description:
      "Rugged IP65 infrared thermometer with dual-laser sighting for precise non-contact measurements.",
    features: [
      "Wide dynamic range for measurement: -35 °C to +450 °C",
      "Configurable high and low alarms. IP65 ingress protection",
      "Excellent metrological performance",
      "Dual LASER sight for precise targeting of the test area",
    ],
    specs: [
      { label: "Measurement Range", value: "-35 °C to +450 °C" },
      { label: "Ingress Protection", value: "IP65" },
      { label: "Targeting", value: "Dual LASER sight" },
      { label: "Alarms", value: "Configurable high and low visual/acoustic alarms" },
    ],
    applications: [
      "Switchboard and MCC thermal hot-spot detection",
      "Motor bearing and gearbox temperature monitoring",
      "HVAC ductwork and industrial piping temperature audits",
    ],
    industries: ["Plant Maintenance", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-14",
  },
  {
    id: "multitester",
    slug: "multitester-machine-electrical-tester",
    name: "MULTITESTER Machine & Electrical Tester",
    category: "Machine & Electrical Safety Tester",
    brand: "Chauvin Arnoux",
    image: multitester,
    description:
      "Multifunction electrical safety tester with 2- and 4-wire continuity, insulation, RCD and voltage-drop testing.",
    features: [
      "2-wire/4-wire continuity, 0.1 A, 0.2 A, 10 A; voltage drop ΔU, 25 A.",
      "5 kV Dielectric test, Insulation resistance of 50 GΩ, continuity 25 A.",
      "Testing of RCD types A, AC, B, B+, F and EV.",
      "Customizable automatic test sequence with Automatic printing of Pass/Fail sticker.",
      "1 USB-B port and 2 USB-A ports, Wifi communication, Storage of up to 100,000 tests.",
    ],
    specs: [
      { label: "Continuity Current", value: "0.1 A, 0.2 A, 10 A, 25 A (2-wire & 4-wire)" },
      { label: "Dielectric Test", value: "Up to 5 kV AC / DC" },
      { label: "Insulation Resistance", value: "Up to 50 GΩ" },
      { label: "Voltage Drop", value: "ΔU measurement at 25 A" },
      { label: "RCD Testing", value: "Types A, AC, B, B+, F, EV" },
    ],
    applications: [
      "Machinery electrical safety compliance (IEC/EN 60204-1)",
      "Switchboard and control panel routine verification",
      "Industrial manufacturing line end-of-line testing",
    ],
    industries: ["Plant Maintenance", "Manufacturing", "Safety & Audits"],
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-05-13",
  },
  {
    id: "pm-it",
    slug: "installation-tester",
    name: "Installation Tester",
    category: "Machine & Electrical Safety Tester",
    brand: "Chauvin Arnoux",
    image: pmIt,
    description:
      "Portable multifunctional installation tester covering earth, insulation, continuity and RCD measurements with automated test sequences and Android report generation.",
    features: [
      "Earth measurement by stake and loop methods",
      "Insulation testing. Continuity measurement at 0.2A",
      "RCD testing: current and trip time",
      "Automatic test sequences. ANDROID application for report generation",
    ],
    specs: [
      { label: "Earth Resistance", value: "3-wire, 4-wire & 2-clamp loop methods" },
      { label: "Insulation Test", value: "50 V, 100 V, 250 V, 500 V, 1000 V up to 1000 MΩ" },
      { label: "Continuity", value: "200 mA test current with automatic polarity reversal" },
      { label: "RCD Types", value: "Standard, selective, AC, A, F, B, B+, EV RCDs" },
      { label: "Standard Compliance", value: "IEC/EN 61557 / IS 732" },
    ],
    applications: [
      "Commercial building and industrial plant initial verification",
      "Periodic electrical safety audits and insurance inspections",
      "Solar PV and EVSE charging station electrical compliance",
    ],
    industries: ["Plant Maintenance", "Safety & Audits", "Manufacturing"],
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-05-13",
  },

  // =========================================================================
  // 6. POWER SECTOR (GENERATING PLANT, TRANSMISSION, DISTRIBUTION)
  // =========================================================================
  {
    id: "cb-test-kit",
    slug: "circuit-breaker-test-kit",
    name: "Circuit Breaker Test Kit",
    category: "Circuit Breaker Test Equipment",
    brand: "Doble",
    image: cbKit,
    description:
      "One-connection setup for all circuit-breaker timing, motion and contact-resistance tests with 200 A DC dynamic resistance measurement.",
    features: [
      "ONE single connection set up to automatically perform all possible Circuit Breaker tests",
      "Up to 6 static and dynamic contact resistance measurement - 200A DC output each",
      "16 or 24 fully user configurable Main/PIR and auxiliary input contacts",
      "Library of standard test plans are available with the test set",
    ],
    specs: [
      { label: "Timing Channels", value: "Up to 24 configurable Main / PIR / Auxiliary contacts" },
      { label: "Dynamic Resistance", value: "Up to 200 A DC true current generator" },
      { label: "Travel & Motion", value: "Digital & analog transducer inputs for stroke/velocity" },
      { label: "Coil Currents", value: "Simultaneous measurement of close/trip coil currents" },
      { label: "Voltage Inputs", value: "Substation battery monitoring up to 300 V DC" },
    ],
    applications: [
      "Thermal and hydro power plant EHV breaker commissioning",
      "Substation 400 kV / 220 kV circuit-breaker overhaul testing",
      "Preventative maintenance and contact erosion diagnostics",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-13",
  },
  {
    id: "tan-delta-kit",
    slug: "capacitance-tan-delta-test-kit",
    name: "Capacitance and Tan Delta testing kit",
    category: "Capacitance & Tan Delta Test Kit",
    brand: "Doble",
    image: tanDelta,
    description:
      "Compact, lightweight single-piece fully automatic 12 kV test unit for capacitance and dissipation factor (Tan Delta) testing of transformers, bushings, generators and rotating machines.",
    features: [
      "Compact & lightweight ONE piece fully automatic test unit",
      "Output voltage up to 12 kV with high precision bridge measurement",
      "Variable output frequency: 1 to 500 Hz for high noise rejection",
      "Compensating reactor available for high-capacitance generator/motor testing",
      "Local control with large graphical display and automated test plans",
    ],
    specs: [
      { label: "Max Test Voltage", value: "12 kV AC" },
      { label: "Frequency Range", value: "1 Hz to 500 Hz variable" },
      { label: "Capacitance Range", value: "1 pF to 5 µF" },
      { label: "Tan Delta Accuracy", value: "± (0.5% reading + 0.0001)" },
      { label: "Test Modes", value: "UST, GST, GSTg (Grounded / Ungrounded specimen)" },
    ],
    applications: [
      "Power transformer bushing and winding insulation testing",
      "Generator stator winding dissipation factor measurement",
      "High-voltage cable and CT/PT insulation diagnostic audits",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-12",
  },
  {
    id: "dc-micro-ohmmeter",
    slug: "dc-micro-ohmmeter-200a",
    name: "DC micro-ohmmeter 200A",
    category: "Micro-Ohmmeter",
    brand: "Doble",
    image: dcMicroOhmmeter,
    description:
      "Microprocessor-based true DC micro-ohmmeter designed for testing EHV circuit-breaker contact resistances, bushing joints, welding joints, and low-resistance joints from 1 µΩ to 5 Ω at 200 A.",
    features: [
      "Microprocessor-based, true DC microohmmeter for EHV contact resistance",
      "Measures resistance values from 1 micro-ohm to 5 ohms",
      "Selectable true DC test current from 1A to 200A",
      "Automatic thermal EMF suppression and 4-wire Kelvin measurement",
      "High noise immunity in live energized 400 kV / 765 kV switchyards",
    ],
    specs: [
      { label: "Test Current", value: "1 A to 200 A true DC programmable" },
      { label: "Resistance Range", value: "1 µΩ to 5 Ω" },
      { label: "Resolution", value: "0.1 µΩ at 200 A" },
      { label: "Accuracy", value: "± 0.25% of reading" },
    ],
    applications: [
      "EHV switchyard breaker contact resistance verification",
      "Busbar bolted joints and isolator switch resistance testing",
      "Generator rotor and stator connection resistance checks",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-11",
  },
  {
    id: "winding-resistance",
    slug: "winding-resistance-test-set",
    name: "Winding Resistance Test set",
    category: "Winding Resistance Test Set",
    brand: "Doble",
    image: windingResistance,
    description:
      "Dual-channel simultaneous winding resistance test set with selectable test current from 1 A to 25 A, automatic transformer demagnetisation, and built-in thermal printer.",
    features: [
      "Selectable test current from 1A to 25A",
      "Wide measuring range from 1 micro-ohm to 2000 Ohms",
      "Dual resistance-reading input channels measure two winding resistances simultaneously",
      "Automatic high-speed transformer core demagnetisation cycle",
      "Built-in 2.5\" wide thermal printer for on-site records",
    ],
    specs: [
      { label: "Current Range", value: "1 A to 25 A DC" },
      { label: "Resistance Range", value: "1 µΩ to 2000 Ω" },
      { label: "Channels", value: "Dual input channels (Simultaneous HV & LV reading)" },
      { label: "Demagnetisation", value: "Fully automatic core demagnetization" },
      { label: "Discharge Circuit", value: "High-speed active energy absorption discharge unit" },
    ],
    applications: [
      "Power transformer primary and secondary winding measurement",
      "On-load tap changer (OLTC) dynamic resistance verification",
      "Generator and reactor winding resistance assessment",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-10",
  },
  {
    id: "ir-tester-15kv",
    slug: "insulation-resistance-tester-1kv-15kv",
    name: "Insulation Resistance tester from 1kV to 15kV",
    category: "Insulation Resistance Tester",
    brand: "Chauvin Arnoux",
    image: irTester15kv,
    description:
      "High-voltage insulation tester with range from 10 kΩ to 30 TΩ, test voltage from 40 V to 15 kV, 3 measurement filters, and automatic calculation of DAR, PI, DD and ΔR ratios.",
    features: [
      "Wide measurement range from 10 kΩ to 30 TΩ / test voltage from 40V to 15kV",
      "3 selectable digital filters to optimize measurement stability in live switchyards",
      "Automatic calculation of DAR / PI / DD / ΔR (ppm/V) ratios",
      "Large backlit LCD screen with bargraph and R(t)+u(t), i(t) and i(u) curves",
      "Step-voltage and burning modes for cable fault breakdown pinpointing",
    ],
    specs: [
      { label: "Voltage Range", value: "40 V to 15,000 V (15 kV)" },
      { label: "Resistance Range", value: "10 kΩ to 30 TΩ" },
      { label: "Diagnostic Ratios", value: "DAR, PI, DD, ΔR (ppm/V)" },
      { label: "Filters", value: "3 digital noise filters for substation interference" },
      { label: "Memory & Comm", value: "Internal memory + USB optical interface" },
    ],
    applications: [
      "Generator stator high-voltage insulation profiling",
      "HV and EHV power cable insulation health checks",
      "Substation transformer and CT/PT dielectric analysis",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-09",
  },
  {
    id: "drts64",
    slug: "relay-test-kit-drts64",
    name: "Relay Test Kit DRTS64",
    category: "Relay Testing Equipment",
    brand: "Doble",
    image: drts64,
    description:
      "Full-featured automatic relay test set with 6 current + 4 voltage generators for testing electromechanical, solid-state, numerical and IEC 61850 protection relays.",
    features: [
      "6 Current and 4 Voltage generators plus 1 battery simulator outputs",
      "Current outputs: 6 x 32 A, 3 x 64 A, 1 x 128 A",
      "Voltage outputs: 4 x 300 V at 100 VA.",
      "Testing all relay technologies: electromechanical, solid state, numerical and IEC61850.",
      "Internal GPS and IRIG-B interface for end-to-end tests",
      "Complete library of relays from the major manufacturers",
    ],
    specs: [
      { label: "Current Generators", value: "6 x 32 A / 3 x 64 A / 1 x 128 A" },
      { label: "Voltage Generators", value: "4 x 300 V at 100 VA" },
      { label: "Battery Simulator", value: "0 to 260 V DC output" },
      { label: "Protocol Support", value: "IEC 61850 GOOSE & Sampled Values" },
      { label: "Synchronization", value: "Internal GPS & IRIG-B interface" },
      { label: "Relay Compatibility", value: "Electromechanical, Solid-State, Numerical, Substation IEDs" },
    ],
    applications: [
      "Substation protection relay commissioning",
      "Power generation and transmission protection",
      "End-to-end synchronized line protection tests",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "generating-plant",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-06-08",
  },
  {
    id: "substation-test-system",
    slug: "substation-test-system",
    name: "Substation Test System",
    category: "Substation Commissioning & Maintenance System",
    brand: "Doble",
    image: substationTestSystem,
    description:
      "Multifunction substation maintenance & commissioning test system for current, voltage and power transformers designed to perform primary tests requested in substations commissioning. It allows to perform accurate tests on CTs, VTs, PTs and ground grid.",
    features: [
      "Multifunction substation maintenance & commissioning test system for CTs, VTs, PTs and ground grid",
      "Variable output frequency: 15 – 500 Hz",
      "Power dissipation factor test with the optional module TD 5000",
      "2000V AC high-pot test",
      "PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report",
    ],
    specs: [
      { label: "Frequency Range", value: "15 Hz to 500 Hz variable output" },
      { label: "Power Dissipation Factor", value: "Optional TD 5000 module" },
      { label: "High-Pot Test", value: "2000 V AC high-potential test" },
      { label: "Target Apparatus", value: "Current (CT), Voltage (VT), Power Transformers & Ground Grid" },
      { label: "Software", value: "PADS (Power Apparatus Diagnostic Software)" },
    ],
    applications: [
      "Substation commissioning primary tests",
      "CT, VT and power transformer diagnostic maintenance",
      "Ground grid resistance and impedance testing",
      "High-voltage dielectric and insulation integrity checks",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-08",
  },
  {
    id: "ct-pt-analyser",
    slug: "ct-pt-analyser",
    name: "CT / PT Analyser",
    category: "CT / PT Analyser",
    brand: "Doble",
    image: ctPtAnalyser,
    description:
      "Single-setup testing of current and potential transformers — ratio, excitation knee-point, winding resistance, accuracy class and secondary burden testing.",
    features: [
      "Testing of CTs and PTs up to 2 kV (and 30 kV indirect DC method)",
      "CT Explorer function automatically identifies unknown CT parameters",
      "One-connection full test suite eliminates hazardous reconnection work",
      "Assesses ratio error, phase displacement, excitation curve and knee-point",
    ],
    specs: [
      { label: "Output Voltage", value: "Up to 2 kV AC / DC" },
      { label: "Knee Point Range", value: "1 V to 30 kV (indirect method)" },
      { label: "Ratio Accuracy", value: "0.05% typical" },
      { label: "Standards", value: "IEC 60044-1/6, IEC 61869-2, IEEE C57.13" },
    ],
    applications: [
      "Transmission line protection CT/PT commissioning",
      "Revenue metering accuracy and burden verification",
      "Knee-point and excitation saturation curve checks",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-07",
  },
  {
    id: "step-touch-line-impedance",
    slug: "step-touch-line-impedance-test",
    name: "Step & Touch and Line Impedance Test",
    category: "Earth Testing Equipment",
    brand: "Doble",
    image: stepTouchLineImpedance,
    description:
      "1–105 A test current output for substation soil resistivity, ground-grid integrity, step & touch voltage hazard testing and transmission line impedance verification.",
    features: [
      "Short-circuit proof up to 25 kA / 100 ms in live substation conditions",
      "3-pole and 4-pole high-current Wenner / Schlumberger testing methods",
      "Safe frequency-shifted injection suppresses power frequency noise",
      "Substation grounding safety validation to IEEE 80 / EN 50522",
    ],
    specs: [
      { label: "Test Current", value: "1 A to 105 A variable frequency" },
      { label: "Voltage Measurement", value: "0.1 mV to 600 V" },
      { label: "Standards", value: "IEEE 80, IEEE 81, EN 50522, IEC 61936-1" },
      { label: "Immunity", value: "Frequency-selective voltmeter suppresses 50/60 Hz" },
    ],
    applications: [
      "EHV transmission substation step and touch voltage verification",
      "Substation ground-grid impedance and current distribution",
      "Overhead transmission line zero-sequence impedance measurement",
    ],
    industries: ["Power Sector", "Substations", "Safety & Audits"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-06",
  },
  {
    id: "primary-injection",
    slug: "primary-injection-high-current-test-set",
    name: "Primary Injection / High Current Test Set",
    category: "Primary Injection Test Kit",
    brand: "Doble",
    image: primaryInjection,
    description:
      "High current primary injection test set with powerful output up to 7000 A and 35 kVA for low voltage breaker testing and CT primary injection testing.",
    overview:
      "High current primary injection test set with powerful output up to 7000 A and 35 kVA for low voltage breaker testing and CT primary injection testing.",
    features: [
      "High current output up to 7000 A",
      "Powerful output up to 35 KVA",
      "Low voltage breaker testing, CT testing",
    ],
    specs: [
      { label: "Current Output", value: "Up to 7000 A" },
      { label: "Power Output", value: "Up to 35 kVA" },
      { label: "Application", value: "LV breaker & CT testing" },
    ],
    applications: [
      "Substation primary current injection commissioning",
      "Current transformer (CT) ratio and burden verification",
      "Low voltage power breaker trip time validation",
    ],
    industries: ["Power Sector", "Substations"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-05",
  },
  {
    id: "earthing-safety-tools",
    slug: "earthing-short-circuiting-voltage-detector-safety-tools",
    name: "Earthing & Short-Circuiting Device / Voltage Detector / Safety Tools",
    category: "Voltage Detector & Safety Tools",
    brand: "Tietzsch",
    image: earthingSafetyTools,
    description:
      "Complete range of LV to EHV earthing & short-circuiting devices, phase clamps, telescopic insulating poles and capacitive voltage detectors rated 1 kV to 420 kV.",
    features: [
      "Voltage detectors covering 1 kV to 420 kV transmission systems",
      "Full safety tool range: portable earthing sets, line clamps & sticks",
      "Engineered for rugged outdoor transmission line maintenance",
      "Tested according to IEC 61230 and IEC 61243-1 safety standards",
    ],
    specs: [
      { label: "Voltage Levels", value: "1 kV to 420 kV" },
      { label: "Standards", value: "IEC 61230 (Earthing), IEC 61243-1 (Voltage Detection)" },
      { label: "Clamping Range", value: "Universal line clamps for round, flat and ball-stud conductors" },
      { label: "Insulating Material", value: "High-dielectric fibre-glass reinforced resin" },
    ],
    applications: [
      "Transmission line maintenance grounding & isolation",
      "Substation bay safety grounding during outages",
      "Lineman and technician personal safety protection",
    ],
    industries: ["Power Sector", "Substations", "Safety & Audits"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-05",
  },
  {
    id: "earth-and-resistivity-tester",
    slug: "earth-and-resistivity-tester",
    name: "Earth & Resistivity Tester",
    category: "Earth & Soil Resistivity Tester",
    brand: "Chauvin Arnoux",
    image: earthResistivityTester,
    description:
      "Tester for all types of earth measurements, including pylon earth measurements (with the C.A 6474) - soil resistivity - earth coupling - ground potential - continuity & resistance.",
    features: [
      "3P measurement up to 10 kΩ and stray voltages up to 60 V RMS",
      "4P and selective 4P measurement",
      "Earth loop measurement with 2 clamps from 0.01Ω to 500Ω",
      "Ground potential measurement & Pylon earth measurement with the C.A 6474",
      "Soil resistivity measurement: calculates ρ using Wenner / Schlumberger methods",
      "PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report",
    ],
    specs: [
      { label: "3P Earth Range", value: "Up to 10 kΩ & stray voltages up to 60 V RMS" },
      { label: "4P Methods", value: "4P and selective 4P measurement" },
      { label: "Loop Measurement", value: "2 clamps from 0.01 Ω to 500 Ω" },
      { label: "Resistivity Methods", value: "Wenner and Schlumberger calculations" },
      { label: "Pylon Earth", value: "Supported with optional C.A 6474 accessory" },
      { label: "Diagnostic Software", value: "PADS automatic testing, assessment & report" },
    ],
    applications: [
      "High-voltage transmission pylon earth resistance testing",
      "Substation soil resistivity surveys and earth coupling",
      "Ground potential rise and step/touch safety verification",
      "Industrial earthing system continuity and bonding tests",
    ],
    industries: ["Power Sector", "Substations", "Safety & Audits"],
    powerSectorCategory: "transmission-segment",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-04",
  },
  {
    id: "insulation-tester-1kv",
    slug: "insulation-tester-1kv",
    name: "Insulation Tester 1kV",
    category: "Insulation Resistance Tester",
    brand: "Chauvin Arnoux",
    image: insulationTester1kv,
    description:
      "Digital insulation tester up to 11 GΩ at 1 kV with instant red-screen threshold alerts, 0–700 V AC/DC detection, and full IEC 61557 compliance for distribution systems.",
    features: [
      "Insulation measurement is possible in manual mode, locked mode or programmed-duration mode with the timer",
      "CA 6528 indicates the test results instantaneously: the screen turns red if the threshold is overrun",
      "Voltage: 0 to 700 VAC/DC, Insulation: up to 11 GΩ",
      "Automatic voltage detection",
      "Compliant with IEC 61557-1-2-4-10",
    ],
    specs: [
      { label: "Test Voltages", value: "50 V, 100 V, 250 V, 500 V, 1000 V" },
      { label: "Insulation Range", value: "Up to 11 GΩ" },
      { label: "Continuity", value: "200 mA current with buzzer" },
      { label: "Display", value: "Dual backlit display with colour Pass/Fail threshold" },
      { label: "Safety Rating", value: "CAT IV 600 V" },
    ],
    applications: [
      "Distribution transformer secondary cabling audits",
      "Motor control centers (MCC) and distribution panels",
      "Industrial facility routine insulation health checks",
    ],
    industries: ["Power Sector", "Plant Maintenance"],
    powerSectorCategory: "distribution",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-03",
  },
  {
    id: "earth-tester",
    slug: "earth-tester",
    name: "Earth Tester",
    category: "Earth Testing Equipment",
    brand: "Chauvin Arnoux",
    image: earthTester,
    description:
      "5-in-1 multi-method earth tester: 3P earth, 4P selective, soil resistivity, ground coupling, and 2-clamp loop testing across 0.001 Ω to 100 kΩ.",
    features: [
      "Measurement starting from 0.001Ω upto 100kΩ",
      "For soil resistivity measurements, simply program the distances used for the measurement and the instrument automatically calculates r using the Wenner or Schlumberger methods.",
      "Adjustment of the measurement frequency between 41 Hz and 512 Hz (3P & 4P measurements)",
      "5 in 1: Earth • Selective earth• Resistivity • Coupling • Continuity",
    ],
    specs: [
      { label: "Resistance Range", value: "0.001 Ω to 100 kΩ" },
      { label: "Test Methods", value: "3P, 4P, Selective (1 clamp), Dual-clamp (stakeless), Resistivity (ρ)" },
      { label: "Frequency", value: "41 Hz to 512 Hz selectable" },
      { label: "Resistivity Methods", value: "Wenner and Schlumberger formulas built-in" },
      { label: "Safety Rating", value: "CAT IV 50 V" },
    ],
    applications: [
      "Distribution substation earth pit resistance testing",
      "Greenfield soil resistivity surveys for new sub-stations",
      "Surge arrester and lightning protection earthing verification",
    ],
    industries: ["Power Sector", "Plant Maintenance", "Safety & Audits"],
    powerSectorCategory: "distribution",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-02",
  },
  {
    id: "ca8345",
    slug: "power-quality-analyzer-ca-8345",
    name: "Power Quality Analyzer CA 8345",
    category: "Power Quality Analyzer",
    brand: "Chauvin Arnoux",
    image: ca8345,
    description:
      "IEC 61000-4-30 Class A Edition 3 power quality analyzer with 4 voltage and 4 current inputs, high-speed transient capture, true inrush and comprehensive harmonic analysis.",
    features: [
      "Full compliance with IEC 61000-4-30 Class A Ed 3, with 4 voltage and 4 current input.",
      "Voltage ranges up to 1000V AC/DC.",
      "Current measurement will be more than 5000A using clamp.",
      "Transient, recording, alarm, true inrush and complete power analysis.",
      "Electrical network monitoring with setting of alarms",
    ],
    specs: [
      { label: "Standard Class", value: "IEC 61000-4-30 Class A Edition 3" },
      { label: "Channels", value: "4 Voltage + 4 Current Inputs" },
      { label: "Voltage Range", value: "Up to 1000 V AC / DC" },
      { label: "Current Range", value: "5 mA to 10,000 A (sensor dependent)" },
      { label: "Harmonics", value: "Up to 63rd order + Interharmonics" },
    ],
    applications: [
      "Power sector grid compliance and utility power quality audits",
      "Heavy industrial facility energy efficiency audits",
      "Renewable energy (solar / wind) grid tie-in analysis",
    ],
    industries: ["Power Sector", "Plant Maintenance"],
    powerSectorCategory: "distribution",
    downloads: DEFAULT_DOWNLOADS,
    featured: true,
    createdAt: "2026-06-01",
  },
  {
    id: "ac-dc-current-clamp",
    slug: "ac-dc-current-clamp",
    name: "AC-DC Current Clamp",
    category: "Current Measurement & Probes",
    brand: "Chauvin Arnoux",
    image: acDcCurrentClamp,
    description:
      "High-precision AC-DC current clamp engineered by Chauvin Arnoux for current measurement from 100mA to 100A peak with 100 kHz bandwidth.",
    features: [
      "Measurement range : 100mA-100A peak",
      "Bandwidth : 100 kHz (-3 dB)",
      "Clamping diameter 11.8 mm",
      "Precision AC and DC current waveform acquisition",
    ],
    specs: [
      { label: "Measurement Range", value: "100 mA to 100 A peak" },
      { label: "Bandwidth", value: "100 kHz (-3 dB)" },
      { label: "Clamping Diameter", value: "11.8 mm" },
      { label: "Output", value: "BNC / Lead interface for oscilloscopes & power analysers" },
    ],
    applications: [
      "Power distribution current monitoring and waveform capture",
      "Inverter and drive output AC/DC current measurement",
      "Leakage and transient current troubleshooting",
    ],
    industries: ["Power Sector", "Plant Maintenance"],
    powerSectorCategory: "distribution",
    downloads: DEFAULT_DOWNLOADS,
    createdAt: "2026-06-01",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  const direct = products.find((p) => p.slug === slug || p.id === slug);
  if (direct) return direct;

  const aliases: Record<string, string> = {
    "3rd-rail-voltage-detector": "3rd-rail-voltage-detector-vde",
    "third-rail-voltage-detector": "3rd-rail-voltage-detector-vde",
    "insulation-resistance-tester-5kv": "insulation-resistance-tester",
    "tietzsch-railway-voltage-detector": "tietzsch",
  };

  const canonical = aliases[slug];
  if (canonical) {
    return products.find((p) => p.slug === canonical || p.id === canonical);
  }

  return undefined;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      let score = 0;
      if (p.category === product.category) score += 3;
      if (p.brand === product.brand) score += 2;
      score += p.industries.filter((i) => product.industries.includes(i)).length;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

export function getFallbackApplications(product: Product): string[] {
  return product.applications && product.applications.length > 0
    ? product.applications
    : APPLICATIONS_DEFAULT;
}

export function getFallbackFeatures(product: Product): string[] {
  return product.features && product.features.length > 0
    ? product.features
    : [
        `Reliable ${product.category.toLowerCase()} for professional use`,
        "Rugged industrial-grade construction",
        "Accurate, repeatable measurements",
        "Compliant with relevant IEC / IS standards",
        "Backed by on-site technical support",
      ];
}

export function getFallbackSpecs(product: Product): { label: string; value: string }[] {
  return product.specs && product.specs.length > 0
    ? product.specs
    : [
        { label: "Category", value: product.category },
        { label: "Brand", value: product.brand },
        { label: "Warranty", value: "1 Year Standard (extendable)" },
        { label: "Support", value: "On-site + remote assistance" },
        { label: "Calibration", value: "NABL traceable certificate available" },
      ];
}

export function getFallbackDownloads(product: Product) {
  return product.downloads && product.downloads.length > 0 ? product.downloads : DEFAULT_DOWNLOADS;
}
