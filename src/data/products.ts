import mtx3297ex from"../assets/product-mtx-3297ex.png";
import drts64 from"../assets/product-drts64.png";
import oilBdvKit from"../assets/product-oil-bdv-kit.png";
import multitester from"../assets/product-multitester.png";
import ca8345 from"../assets/product-ca8345.png";
import ca1950 from"../assets/product-ca1950.png";
import thirdRailDetector from"../assets/product-3rd-rail-detector.png";
// Power Sector — Generating Plant / Transmission / Distribution
import cbKit from"../assets/product-circuit-breaker-kit.png";
import tanDelta from"../assets/product-tan-delta-kit.png";
import dcMicroOhmmeter from"../assets/product-dc-micro-ohmmeter.png";
import windingResistance from"../assets/product-winding-resistance.png";
import irTester15kv from"../assets/product-ir-tester-15kv.png";
import portablePdDetector from"../assets/product-portable-pd-detector.png";
import ctPtAnalyser from"../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from"../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from"../assets/product-earthing-safety-tools.png";
import primaryInjection from"../assets/product-primary-injection.png";
import insulationTester1kv from"../assets/product-insulation-tester-1kv.png";
import earthTester from"../assets/product-earth-tester.png";
// Railway
import multisafeVd from"../assets/product-multisafe-vd.png";
import tietzschVd from"../assets/product-tietzsch.png";
import relayRdso from"../assets/product-relay-rdso.png";
import irTester5kv from"../assets/product-ir-tester-5kv.png";
import microOhmMeter from"../assets/product-micro-ohm-meter.png";
import clampEarthTester from"../assets/product-clamp-earth-tester.png";
import nonContactVd from"../assets/product-non-contact-vd.png";
// Laboratory
import labDga from"../assets/product-lab-dga.png";
import labDso from"../assets/product-lab-dso.png";
import labHmc from"../assets/product-lab-hmc.png";
import labHpm from"../assets/product-lab-hpm.png";
// Petroleum & Refinery
import prIsMultimeter from"../assets/product-pr-is-multimeter.png";
import prPdTest from"../assets/product-pr-pd-test.png";
import prExplosionDmm from"../assets/product-pr-explosion-dmm.png";
import prInsulation from"../assets/product-pr-insulation.png";
import prClamp from"../assets/product-pr-clamp.png";
// Plant Maintenance
import pmVat from"../assets/product-pm-vat.png";
import pmClamp from"../assets/product-pm-clamp.png";
import pmIr from"../assets/product-pm-ir.png";
import pmIt from"../assets/product-pm-it.png";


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
 downloads?: { label: string; href: string; type:"brochure" |"datasheet" |"manual" }[];
 featured?: boolean;
 powerSectorCategory?: "generating-plant" | "transmission-segment" | "distribution";
 railwayCategory?: "metro-railways" | "railway-application";
 createdAt: string;
};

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
"ISA Altanova",
"Metrel",
"Doble",
"Tietzsch",
];


// Aliases for legacy brand names → canonical name
const BRAND_ALIASES: Record<string, string> = {
"isa":"ISA Altanova",
"isa altanova":"ISA Altanova",
"isa / altanova":"ISA Altanova",
"altanova":"ISA Altanova",
"chauvin arnoux":"Chauvin Arnoux",
"chauvinarnoux":"Chauvin Arnoux",
"chauvin arnoux group":"Chauvin Arnoux",
"metrel":"Metrel",
};

export function canonicalBrand(name: string): string {
 return BRAND_ALIASES[name.trim().toLowerCase()] ?? name;
}

export function brandSlug(name: string): string {
 return canonicalBrand(name)
 .toLowerCase()
 .replace(/[^a-z0-9]+/g,"-")
 .replace(/^-|-$/g,"");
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
"Power sector",
"Railways",
"Laboratories",
"Refineries",
"Plant maintenance",
"Manufacturing",
];

const DEFAULT_DOWNLOADS = [
 { label:"Product Brochure (PDF)", href:"#", type:"brochure" as const },
 { label:"Technical Datasheet (PDF)", href:"#", type:"datasheet" as const },
];

export const products: Product[] = [
 {
 id:"mtx-3297ex",
 slug:"mtx-3297ex",
 name:"MTX 3297Ex",
 category:"Digital Multimeter / Industrial Testing Instrument",
 brand:"Chauvin Arnoux",
 image: mtx3297ex,
 description:
"Digital multimeter engineered for explosive atmospheres — ATEX / IEC Ex certified for gas and dust zones.",
 features: [
"Digital multimeter engineered for explosive atmospheres",
"Complies with European directive 2014/34/UE (ATEX)",
"Certified ATEX / IEC Ex IIC gas zones 0, 1, 2",
"Suitable for IIIC dust zones 20, 21, 22 and Mines M1",
"Designed for industrial safety and precision measurement",
 ],
 industries: ["Petroleum & Refinery","Manufacturing","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-20",
 },
 {
 id:"drts64",
 slug:"relay-test-kit-drts64",
 name:"Relay Test Kit DRTS64",
 category:"Relay Testing Equipment",
 brand:"ISA Altanova",
 image: drts64,
 description:
"Full-featured relay test set with 6 current + 4 voltage generators for numerical, IEC 61850 and legacy relays.",
 features: [
"6 current + 4 voltage generators with 1 battery simulator output",
"Current outputs: 6 x 32 A, 3 x 64 A, 1 x 128 A",
"Voltage outputs: 4 x 300 V at 100 VA",
"Tests electromechanical, solid state, numerical & IEC 61850 relays",
"Internal GPS and IRIG-B interface for end-to-end tests",
"Complete relay library from major manufacturers",
 ],
 industries: ["Power Sector","Substations","Railways & Metro"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-19",
 },
 {
 id:"oil-bdv-kit",
 slug:"oil-bdv-test-kit",
 name:"Oil BDV Test Kit",
 category:"Oil Testing Equipment",
 brand:"ISA Altanova",
 image: oilBdvKit,
 description:
"Fully automatic 100 kV oil breakdown voltage test kit with programmable rise rate and integrated printer.",
 features: [
"Fully automatic microprocessor-based Oil BDV test kit",
"Output voltage of 100 kV with user-variable voltage rise rate",
"Preprogrammed international test standards",
"Customised test sequence support",
"Inbuilt thermal printer facility",
"Reliable solution for transformer oil testing",
 ],
 industries: ["Power Sector","Substations","Laboratory"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-18",
 },
 {
 id:"multitester",
 slug:"multitester-machine-electrical-tester",
 name:"MULTITESTER Machine & Electrical Tester",
 category:"Machine & Electrical Safety Tester",
 brand:"Metrel",
 image: multitester,
 description:
"All-in-one machine safety tester with continuity, dielectric, insulation, RCD and voltage-drop testing.",
 features: [
"2-wire and 4-wire continuity testing: 0.1 A, 0.2 A, 10 A",
"Voltage drop ΔU at 25 A",
"5 kV dielectric test and insulation resistance up to 50 GΩ",
"Continuity 25 A testing",
"RCD testing types A, AC, B, B+, F and EV",
"Customisable automatic test sequence with Pass/Fail sticker printing",
"1 USB-B, 2 USB-A ports and WiFi; storage up to 100,000 tests",
 ],
 industries: ["Manufacturing","Plant Maintenance","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-17",
 },
 {
 id:"ca8345",
 slug:"power-quality-analyzer-ca-8345",
 name:"Power Quality Analyzer CA 8345",
 category:"Power Quality Analyzer",
 brand:"Chauvin Arnoux",
 image: ca8345,
 description:
"IEC 61000-4-30 Class A Ed 3 power quality analyzer with 4V/4I inputs and full transient analysis.",
 features: [
"Full compliance with IEC 61000-4-30 Class A Ed 3",
"Supports 4 voltage and 4 current inputs",
"Voltage ranges up to 1000 V AC/DC",
"Current measurement above 5000 A using clamps",
"Transient recording, alarms, true inrush and complete power analysis",
"Electrical network monitoring with configurable alarm settings",
 ],
 industries: ["Power Sector","Manufacturing","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-16",
 },
 {
 id:"ca1950",
 slug:"thermal-imager-ca-1950",
 name:"Thermal Imager CA 1950",
 category:"Thermal Imaging Camera",
 brand:"Chauvin Arnoux",
 image: ca1950,
 description:
"Thermal imaging camera for electrical, mechanical and building audits with a 2.8-inch auto-brightness display.",
 features: [
"Thermal audits and fault detection",
"Detects thermal bridges, seepage and humidity",
"Supports electrical and mechanical maintenance",
"Detects faulty contacts, unbalance and wear points",
"Useful for motor overheating and lubrication problems",
"Wide 2.8-inch display with automatic brightness adjustment",
"Focus-free 38° x 28° field of view",
 ],
 industries: ["Petroleum & Refinery","Plant Maintenance","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-15",
 },
 {
 id:"third-rail-detector",
 slug:"third-rail-voltage-detector",
 name:"3rd Rail Voltage Detector",
 category:"Railway Testing Equipment",
 brand:"Metrel",
 image: thirdRailDetector,
 description:
"Railway and metro third-rail voltage detector rated 1100 V AC / 1500 V DC with automatic detection.",
 features: [
"Nominal voltage range of 1100 V AC / 1500 V DC",
"Automatic voltage detection",
"Surge voltage strength above 18 kV",
"LED indication with colour coding",
"Magnet support for secure contact",
"Suitable for railway and metro testing applications",
 ],
 industries: ["Railways & Metro"],
 railwayCategory: "metro-railways",
 downloads: DEFAULT_DOWNLOADS,
 featured: true,
 createdAt:"2026-06-14",
 },
 // -------- Power Sector — Generating Plant --------
 {
 id:"cb-test-kit",
 slug:"circuit-breaker-test-kit",
 name:"Circuit Breaker Test Kit",
 category:"Circuit Breaker Test Equipment",
 brand:"ISA Altanova",
 image: cbKit,
 description:
"One-connection setup for all circuit-breaker tests with 200 A DC contact resistance.",
 features: [
"One setup for all CB tests",
"Up to 6 static & dynamic contact-resistance measurements",
"16 or 24 configurable Main/PIR & aux inputs",
"Standard test-plan library included",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-13",
 },
 {
 id:"tan-delta-kit",
 slug:"capacitance-tan-delta-test-kit",
 name:"Capacitance & Tan Delta Testing Kit",
 category:"Capacitance & Tan Delta Test Kit",
 brand:"ISA Altanova",
 image: tanDelta,
 description:
"Compact fully-automatic 12 kV unit for transformers, generators and rotating machines.",
 features: [
"Output up to 12 kV",
"Variable frequency 1–500 Hz",
"Compensating reactor for generators & motors",
"Graphical local control",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-12",
 },
 {
 id:"dc-micro-ohmmeter",
 slug:"dc-micro-ohmmeter-200a",
 name:"DC Micro-Ohmmeter 200A",
 category:"Micro-Ohmmeter",
 brand:"Doble",
 image: dcMicroOhmmeter,
 description:
"True DC micro-ohmmeter for EHV breaker contacts, bushings and low-resistance joints.",
 features: [
"Range 1 µΩ – 5 Ω",
"Selectable 1–200 A true DC current",
"Microprocessor-based",
"Bushing, welding & busbar joints",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-11",
 },
 {
 id:"winding-resistance",
 slug:"winding-resistance-test-set",
 name:"Winding Resistance Test Set",
 category:"Winding Resistance Test Set",
 brand:"ISA Altanova",
 image: windingResistance,
 description:
"Dual-channel simultaneous winding measurement with auto demagnetisation.",
 features: [
"1–25 A selectable current",
"1 µΩ – 2000 Ω range",
"Auto demagnetisation",
"Built-in thermal printer",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-10",
 },
 {
 id:"ir-tester-15kv",
 slug:"insulation-resistance-tester-1kv-15kv",
 name:"Insulation Resistance Tester 1kV to 15kV",
 category:"Insulation Resistance Tester",
 brand:"Chauvin Arnoux",
 image: irTester15kv,
 description:
"10 kΩ to 30 TΩ, 40 V–15 kV with auto DAR / PI / DD / ΔR calculations.",
 features: [
"3 filters for stability",
"R(t), i(t) and i(u) graphs",
"Large backlit LCD",
"Auto DAR / PI / DD / ΔR",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-09",
 },
 // -------- Power Sector — Transmission --------
 {
 id:"portable-pd-detector",
 slug:"portable-pd-detector",
 name:"Portable PD Detector",
 category:"Partial Discharge Test Equipment",
 brand:"ISA Altanova",
 image: portablePdDetector,
 description:
"Handheld PD detector with 5 online sensor technologies and wireless UHF/HFCT.",
 features: [
"PRPD, PRPS, Waveform & Amplitude spectrums",
"Wireless UHF and HFCT sensors",
"Handheld field diagnostics",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-08",
 },
 {
 id:"ct-pt-analyser",
 slug:"ct-pt-analyser",
 name:"CT / PT Analyser",
 category:"CT / PT Analyser",
 brand:"ISA Altanova",
 image: ctPtAnalyser,
 description:
"Single-setup CT/PT testing — ratio, excitation, resistance, accuracy and burden.",
 features: [
"Up to 2 kV (30 kV DC indirect)",
"CT Explorer nameplate function",
"One-connection full test suite",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-07",
 },
 {
 id:"step-touch-line-impedance",
 slug:"step-touch-line-impedance-test",
 name:"Step & Touch and Line Impedance Test",
 category:"Earth Testing Equipment",
 brand:"Doble",
 image: stepTouchLineImpedance,
 description:
"1–105 A output for soil resistivity, ground-grid, step/touch and line impedance.",
 features: [
"Short-circuit proof 25 kA/100 ms",
"3P and 4P methods",
"Substation grounding safety",
 ],
 industries: ["Power Sector","Substations","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-06",
 },
 {
 id:"earthing-safety-tools",
 slug:"earthing-short-circuiting-voltage-detector-safety-tools",
 name:"Earthing & Short-Circuiting Device / Voltage Detector / Safety Tools",
 category:"Voltage Detector & Safety Tools",
 brand:"Tietzsch",
 image: earthingSafetyTools,
 description:
"LV to EHV earthing & short-circuiting devices with 1 kV–420 kV voltage detectors.",
 features: [
"Voltage detectors 1 kV – 420 kV",
"Full safety tool range",
"Transmission maintenance ready",
 ],
 industries: ["Power Sector","Substations","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-05",
 },
 {
 id:"primary-injection",
 slug:"primary-injection-high-current-test-set",
 name:"Primary Injection / High Current Test Set",
 category:"Primary Injection Test Set",
 brand:"ISA Altanova",
 image: primaryInjection,
 description:
"Up to 35 kVA output for LV breaker testing, CT testing and primary-injection commissioning.",
 features: [
"Up to 35 kVA output",
"LV circuit breaker testing",
"CT testing capable",
 ],
 industries: ["Power Sector","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-04",
 },
 // -------- Power Sector — Distribution --------
 {
 id:"insulation-tester-1kv",
 slug:"insulation-tester-1kv",
 name:"Insulation Tester 1kV",
 category:"Insulation Resistance Tester",
 brand:"Chauvin Arnoux",
 image: insulationTester1kv,
 description:
"Insulation up to 11 GΩ with instant red-screen threshold alerts, IEC 61557 compliant.",
 features: [
"Manual, locked or timed modes",
"0–700 V AC/DC voltage range",
"Automatic voltage detection",
"IEC 61557-1-2-4-10 compliant",
 ],
 industries: ["Power Sector","Plant Maintenance"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-03",
 },
 {
 id:"earth-tester",
 slug:"earth-tester",
 name:"Earth Tester",
 category:"Earth Testing Equipment",
 brand:"Chauvin Arnoux",
 image: earthTester,
 description:
"5-in-1 earth tester: earth, selective, resistivity, coupling and continuity.",
 features: [
"0.001 Ω – 100 kΩ range",
"Wenner / Schlumberger methods",
"41–512 Hz adjustable",
"3P and 4P measurement",
 ],
 industries: ["Power Sector","Plant Maintenance","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-02",
 },
 // -------- Railway --------
 {
 id:"multisafe-vd",
 slug:"multisafe-voltage-detector",
 name:"Multisafe Voltage Detector",
 category:"Voltage Detector & Safety Tools",
 brand:"Metrel",
 image: multisafeVd,
 description:
"Wide-range voltage detector for metro railway electrical systems and safe field testing.",
 features: [
"Nominal range 50 V – 36 kV AC/DC with automatic detection",
"Surge voltage strength > 500 kV",
"LED indication and buzzer function",
"Safe, reliable field testing design",
 ],
 industries: ["Railways & Metro","Safety & Audits"],
 railwayCategory: "metro-railways",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-06-01",
 },
 {
 id:"tietzsch-railway-vd",
 slug:"tietzsch-railway-voltage-detector",
 name:"Tietzsch Railway Voltage Detector",
 category:"Voltage Detector & Safety Tools",
 brand:"Tietzsch",
 image: tietzschVd,
 description:
"Quick, reliable voltage detection between overhead line and rail for railway systems.",
 features: [
"Voltage detection between overhead line and rail",
"Suitable for railway systems and switchgears",
"Surge-voltage-resistant design",
"Large voltage and frequency display",
 ],
 industries: ["Railways & Metro","Safety & Audits"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-31",
 },
 {
 id:"relay-rdso",
 slug:"relay-testing-rdso-specification",
 name:"Relay Testing as per RDSO Specification",
 category:"Relay Testing Equipment",
 brand:"ISA Altanova",
 image: relayRdso,
 description:
"Dedicated relay test set built to RDSO specifications for railway signalling relays.",
 features: [
"Two high-power current outputs at 15 Hz",
"Maximum current output ~250 A",
"AC voltage output",
"DC voltage output",
 ],
 industries: ["Railways & Metro"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-30",
 },
 {
 id:"ir-tester-5kv",
 slug:"insulation-resistance-tester-5kv",
 name:"Insulation Resistance Tester (5kV)",
 category:"Insulation Resistance Tester",
 brand:"Chauvin Arnoux",
 image: irTester5kv,
 description:
"High-range insulation tester with automatic DAR, PI and DD calculations for railway assets.",
 features: [
"Measurement range 10 kΩ – 10 TΩ",
"Test voltages 40 V – 5100 V",
"Step-voltage testing supported",
"Auto DAR, PI, DD and temperature-reference",
 ],
 industries: ["Railways & Metro","Power Sector"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-29",
 },
 {
 id:"micro-ohm-meter",
 slug:"micro-ohm-meter",
 name:"Micro Ohm Meter",
 category:"Micro-Ohmmeter",
 brand:"Chauvin Arnoux",
 image: microOhmMeter,
 description:
"Portable micro-ohm meter for low-resistance measurements in railway maintenance.",
 features: [
"Range ~2 mΩ – 20 kΩ",
"Backlit colour TFT display",
"High measurement accuracy",
"Battery operation with thermal printer",
 ],
 industries: ["Railways & Metro","Plant Maintenance"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-28",
 },
 {
 id:"clamp-earth-tester",
 slug:"clamp-on-earth-tester",
 name:"Clamp-on Earth Tester",
 category:"Earth Testing Equipment",
 brand:"Chauvin Arnoux",
 image: clampEarthTester,
 description:
"Non-invasive clamp-on earth-loop impedance testing for railway earthing networks.",
 features: [
"Easy earth-loop impedance measurement",
"Parallel earth-network support",
"Low-loop impedance measurement",
"Simultaneous current measurement",
 ],
 industries: ["Railways & Metro","Plant Maintenance"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-27",
 },
 {
 id:"non-contact-vd",
 slug:"non-contact-voltage-detectors",
 name:"Non-contact Voltage Detectors",
 category:"Voltage Detector & Safety Tools",
 brand:"Tietzsch",
 image: nonContactVd,
 description:
"Complete non-contact HV detection kit with audio-visual indication for railway safety.",
 features: [
"High-voltage detection across multiple ranges",
"Non-contact probe design",
"Audio and visual high-voltage indication",
"Complete kit with insulated probe and carry bag",
 ],
 industries: ["Railways & Metro","Safety & Audits"],
 railwayCategory: "railway-application",
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-26",
 },
 // -------- Laboratory --------
 {
 id:"lab-dga",
 slug:"dissolved-gas-analyser",
 name:"Dissolved Gas Analyser (DGA)",
 category:"Dissolved Gas Analyser",
 brand:"ISA Altanova",
 image: labDga,
 description:
"Portable DGA delivering accurate transformer oil analysis in around two minutes with guided sampling.",
 features: [
"Accurate results in ~2 minutes",
"On-screen oil sampling & gas extraction guidance",
"Interference-free measurement of 9 gases",
"Built-in diagnostic tools & solubility library",
 ],
 industries: ["Laboratory","Power Sector"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-25",
 },
 {
 id:"lab-dso",
 slug:"digital-storage-oscilloscope",
 name:"Digital Storage Oscilloscope (DSO)",
 category:"Oscilloscope",
 brand:"Chauvin Arnoux",
 image: labDso,
 description:
"4-channel isolated DSO with 300 MHz bandwidth, 2.5 GS/s sampling and touchscreen operation.",
 features: [
"Sampling up to 2.5 GS/s (100 GS/s in ETS zoom)",
"4 isolated channels, ~300 MHz bandwidth",
"~2,500 real acquisition points on screen",
"Touchscreen with graphical commands",
 ],
 industries: ["Laboratory","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-24",
 },
 {
 id:"lab-hmc",
 slug:"handheld-multifunction-calibrator",
 name:"Handheld Multifunction Calibrator",
 category:"Calibrator",
 brand:"Chauvin Arnoux",
 image: labHmc,
 description:
"Rugged handheld calibrator that measures and simulates voltage, current, frequency, resistance and temperature.",
 features: [
"DC voltage ~50 mV – 50 V, DC current up to ~50 mA",
"Measure & simulate V, I, frequency and resistance",
"Thermocouple & RTD support",
"Temperature range ~0 °C to 1820 °C",
 ],
 industries: ["Laboratory","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-23",
 },
 {
 id:"lab-hpm",
 slug:"high-precision-multimeter",
 name:"High Precision Multimeter",
 category:"Digital Multimeter / Industrial Testing Instrument",
 brand:"Chauvin Arnoux",
 image: labHpm,
 description:
"Top-of-range graphical multimeter with ~100k counts, IP67 protection and ~0.02% accuracy.",
 features: [
"~100k counts, ~100 kHz bandwidth",
"IP67 protection — dust & water projection",
"~70 × 52 mm LCD with secondary measurements",
"~0.02% accuracy with mis-connection audible alert",
 ],
 industries: ["Laboratory","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-22",
 },
 // -------- Petroleum & Refinery --------
 {
 id:"pr-is-multimeter",
 slug:"intrinsically-safe-trms-digital-multimeter",
 name:"Intrinsically Safe TRMS Digital Multimeter",
 category:"Digital Multimeter / Industrial Testing Instrument",
 brand:"Chauvin Arnoux",
 image: prIsMultimeter,
 description:
"ATEX/IEC Ex certified TRMS multimeter engineered for hazardous and explosive industrial areas.",
 features: [
"ATEX / IEC Ex IIC gas group certified",
"TRMS AC and DC acquisition",
"High current resolution",
"Large backlit digital screen",
 ],
 industries: ["Petroleum & Refinery","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-21",
 },
 {
 id:"pr-pd-test",
 slug:"partial-discharge-test",
 name:"Partial Discharge Test",
 category:"Partial Discharge Test Equipment",
 brand:"ISA Altanova",
 image: prPdTest,
 description:
"Handheld PD analyser with wireless UHF and HFCT sensor support for on-site diagnostics.",
 features: [
"Multiple online PD sensor technologies",
"PRPD & PRPS pattern analysis",
"Waveform and amplitude spectrum analysis",
"Wireless UHF and HFCT sensor connection",
 ],
 industries: ["Petroleum & Refinery","Substations"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-20",
 },
 {
 id:"pr-explosion-dmm",
 slug:"explosion-proof-digital-multimeter-ir-tester",
 name:"Explosion-Proof Digital Multimeter / IR Tester",
 category:"Digital Multimeter / Industrial Testing Instrument",
 brand:"Chauvin Arnoux",
 image: prExplosionDmm,
 description:
"ATEX-certified multimeter and IR tester approved for intrinsically safe circuits up to ~1000 V.",
 features: [
"Intrinsically safe for explosive atmospheres",
"ATEX certified",
"Approved on IS & non-IS circuits up to ~1000 V",
"Energy-pack battery options — CAT IV rated",
 ],
 industries: ["Petroleum & Refinery","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-19",
 },
 {
 id:"pr-insulation",
 slug:"insulation-tester-intrinsically-safe",
 name:"Insulation Tester (Intrinsically Safe)",
 category:"Insulation Resistance Tester",
 brand:"Chauvin Arnoux",
 image: prInsulation,
 description:
"Intrinsically safe insulation tester covering 1 kΩ to 2 TΩ with external voltage indication.",
 features: [
"Range ~1 kΩ – 2 TΩ",
"Test voltages 32 V / 100 V / 500 V",
"External-voltage indication",
"Warning LED for dangerous voltage",
 ],
 industries: ["Petroleum & Refinery","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-18",
 },
 {
 id:"pr-clamp",
 slug:"clamp-on-power-meter",
 name:"Clamp-On Power Meter",
 category:"Clamp Meter",
 brand:"Chauvin Arnoux",
 image: prClamp,
 description:
"AC/DC clamp meter with power, energy and harmonic analysis, Bluetooth and PC software.",
 features: [
"AC/DC V up to ~1000 V, I up to 2000 A AC / 3000 A DC",
"Power, energy & power-factor measurement",
"Harmonics up to ~25th order, THD-F / THD-R",
"True inrush, Bluetooth and data recording",
 ],
 industries: ["Petroleum & Refinery","Plant Maintenance"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-17",
 },
 // -------- Plant Maintenance --------
 {
 id:"pm-vat",
 slug:"voltage-absence-tester",
 name:"Voltage Absence Tester",
 category:"Voltage Detector & Safety Tools",
 brand:"Tietzsch",
 image: pmVat,
 description:
"Essential tool for electricians to confirm the absence of voltage before working on installations up to ~1000 V.",
 features: [
"Compliant with IEC 61243-3",
"CAT IV suitable, indoor & outdoor use",
"Comprehensive circuit, supply & lead autotest",
"Stray-voltage detection support",
 ],
 industries: ["Plant Maintenance","Safety & Audits"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-16",
 },
 {
 id:"pm-clamp",
 slug:"high-current-leakage-clamp-meter",
 name:"High Current / Leakage Current Clamp Meter",
 category:"Clamp Meter",
 brand:"Chauvin Arnoux",
 image: pmClamp,
 description:
"Two-in-one clamp meter and DMM measuring leakage from ~30 µA up to 2000 A AC / 3000 A DC.",
 features: [
"Leakage current from ~30 µA to 100 A AC",
"Up to ~2000 A AC / 3000 A DC current",
"AC/DC voltage measurement up to ~1000 V",
"50/60 Hz anti-harmonic filter & true inrush",
"Data recording & backlit display",
 ],
 industries: ["Plant Maintenance","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-15",
 },
 {
 id:"pm-ir",
 slug:"ir-thermometer",
 name:"IR Thermometer",
 category:"IR Thermometer",
 brand:"Chauvin Arnoux",
 image: pmIr,
 description:
"Rugged IP65 infrared thermometer with dual-laser sighting for precise non-contact measurements.",
 features: [
"Range ~-35°C to +450°C",
"Configurable high & low alarms",
"IP65 ingress protection",
"Dual-laser sight for precise targeting",
 ],
 industries: ["Plant Maintenance","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-14",
 },
 {
 id:"pm-it",
 slug:"installation-tester",
 name:"Installation Tester",
 category:"Machine & Electrical Safety Tester",
 brand:"Metrel",
 image: pmIt,
 description:
"Portable installation tester covering earth, insulation, continuity and RCD measurements with Android reporting.",
 features: [
"Earth measurement (stake & loop methods)",
"Insulation-resistance & continuity (~0.2 A)",
"RCD current and trip-time measurement",
"Automatic test sequences",
"Android app support for report generation",
 ],
 industries: ["Plant Maintenance","Safety & Audits","Manufacturing"],
 downloads: DEFAULT_DOWNLOADS,
 createdAt:"2026-05-13",
 },
];


export function getProductBySlug(slug: string): Product | undefined {
 return products.find((p) => p.slug === slug);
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
 { label:"Category", value: product.category },
 { label:"Brand", value: product.brand },
 { label:"Warranty", value:"1 Year Standard (extendable)" },
 { label:"Support", value:"On-site + remote assistance" },
 { label:"Calibration", value:"NABL traceable certificate available" },
 ];
}

export function getFallbackDownloads(product: Product) {
 return product.downloads && product.downloads.length > 0 ? product.downloads : DEFAULT_DOWNLOADS;
}
