export type CaseStudy = {
 slug: string;
 title: string;
 industry: string;
 serviceType: string;
 productCategory: string;
 clientType: string;
 image: string;
 challenge: string;
 solution: string;
 result: string;
 productsUsed: string[];
 servicesProvided: string[];
 resultsAchieved: string[];
 gallery?: string[];
};

export const caseStudies: CaseStudy[] = [
 {
 slug:"power-plant-testing-solution",
 title:"Power Plant Testing Solution",
 industry:"Power Sector",
 serviceType:"Electrical Testing",
 productCategory:"High Voltage Testing",
 clientType:"Thermal Power Utility",
 image:
"https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80",
 challenge:
"Ageing transformer and switchgear assets at a 500 MW thermal station were causing unplanned outages, and routine testing lacked traceable data across shifts.",
 solution:
"Deployed a complete HV testing suite for periodic transformer, CT/PT and circuit breaker diagnostics, along with structured test procedures and on-site engineer training.",
 result:
"Reduced unplanned outages by 38% within 12 months and established a digital asset-health baseline across critical substations.",
 productsUsed: [
"Transformer Turns Ratio Meter",
"CT/PT Analyser",
"Circuit Breaker Test Kit",
"Tan Delta Test Kit",
 ],
 servicesProvided: [
"Electrical Testing",
"Installation & Commissioning",
"On-site Training",
"Calibration",
 ],
 resultsAchieved: [
"38% reduction in unplanned outages",
"Traceable digital test records",
"Faster fault localisation",
"Extended transformer life",
 ],
 },
 {
 slug:"metro-railway-safety-testing",
 title:"Metro Railway Safety Testing",
 industry:"Railways & Metro",
 serviceType:"Safety & Audits",
 productCategory:"Insulation & Earthing",
 clientType:"Urban Metro Corporation",
 image:
"https://images.unsplash.com/photo-1553194587-9a8b3f27ac06?auto=format&fit=crop&w=1600&q=80",
 challenge:
"A metro operator needed standardised safety and earthing tests across depots and traction substations, aligned with IEC and RDSO requirements.",
 solution:
"Supplied insulation, earth resistance and loop-impedance testers with documented SOPs, and set up a rolling calibration programme for all field kits.",
 result:
"Achieved full audit compliance across 14 stations with uniform, repeatable safety data.",
 productsUsed: [
"Insulation Resistance Tester",
"Digital Earth Tester",
"Loop Impedance Tester",
"Voltage Detector",
 ],
 servicesProvided: ["Electrical Testing","Calibration","Consultation"],
 resultsAchieved: [
"100% audit compliance",
"Standardised safety SOPs",
"Reduced test cycle time by 30%",
 ],
 },
 {
 slug:"laboratory-setup-project",
 title:"Laboratory Setup Project",
 industry:"Laboratory",
 serviceType:"Test Lab Setup",
 productCategory:"Precision Measurement",
 clientType:"Engineering Institute",
 image:
"https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1600&q=80",
 challenge:
"A leading engineering institute needed a turnkey electrical measurement lab for undergraduate and research use, within a tight academic calendar.",
 solution:
"Designed layout, supplied precision instruments and work benches, and delivered installation plus faculty training within 8 weeks.",
 result:
"Fully commissioned lab supporting 120+ students per semester with modern test benches.",
 productsUsed: [
"Power Quality Analyser",
"Digital Multimeters",
"Oscilloscopes",
"Insulation Tester",
 ],
 servicesProvided: [
"Test Lab Setup",
"Work Benches",
"Installation & Commissioning",
"Demonstration",
 ],
 resultsAchieved: [
"Delivered in 8 weeks",
"Supports 120+ students / semester",
"Modern, safe lab environment",
 ],
 },
 {
 slug:"refinery-maintenance-testing",
 title:"Refinery Maintenance Testing",
 industry:"Petroleum & Refinery",
 serviceType:"Plant Maintenance",
 productCategory:"Thermal & Power Quality",
 clientType:"Oil Refinery",
 image:
"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
 challenge:
"Recurring motor and cable failures in a hazardous-area refinery were affecting throughput and increasing shutdown risk.",
 solution:
"Introduced thermal imaging, power quality analysis and insulation testing as part of a predictive maintenance programme with quarterly reviews.",
 result:
"Identified 22 critical hotspots and corrected power quality issues before failure, saving significant downtime cost.",
 productsUsed: [
"Thermal Imaging Camera",
"Power Quality Analyser",
"Insulation Tester",
"Leakage Current Clamp Meter",
 ],
 servicesProvided: [
"Electrical Testing",
"Safety & Audits",
"Consultation",
 ],
 resultsAchieved: [
"22 critical hotspots detected early",
"Improved power quality compliance",
"Reduced unplanned shutdowns",
 ],
 },
 {
 slug:"substation-testing-solution",
 title:"Substation Testing Solution",
 industry:"Substations",
 serviceType:"Electrical Testing",
 productCategory:"Protection & HV Testing",
 clientType:"State Transmission Utility",
 image:
"https://images.unsplash.com/photo-1509390144018-eeaf60e4ff88?auto=format&fit=crop&w=1600&q=80",
 challenge:
"A state transmission utility needed reliable primary and secondary injection testing across 220 kV and 400 kV substations.",
 solution:
"Supplied relay, CT/PT and primary injection test kits with commissioning support and calibration traceable to national standards.",
 result:
"Faster relay commissioning and consistent protection coordination across the network.",
 productsUsed: [
"Relay Test Kit",
"CT/PT Analyser",
"Primary Injection Test Kit",
"Winding Resistance Test Set",
 ],
 servicesProvided: [
"Electrical Testing",
"Installation & Commissioning",
"Calibration",
 ],
 resultsAchieved: [
"Faster relay commissioning",
"Reliable protection coordination",
"NABL-traceable calibration",
 ],
 },
 {
 slug:"industrial-plant-safety-audit",
 title:"Industrial Plant Safety Audit",
 industry:"Manufacturing",
 serviceType:"Safety & Audits",
 productCategory:"Safety & Compliance",
 clientType:"Automotive Manufacturing Plant",
 image:
"https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1600&q=80",
 challenge:
"An automotive plant required a plant-wide electrical safety and earthing audit to meet statutory and internal EHS requirements.",
 solution:
"Executed thermal, insulation, earthing and power quality checks across panels, motors and utilities, and delivered a prioritised remediation plan.",
 result:
"Closed 96% of high-priority findings within one quarter and improved workplace safety metrics.",
 productsUsed: [
"Thermal Imaging Camera",
"Earth Tester",
"Power Quality Analyser",
"Insulation Tester",
 ],
 servicesProvided: [
"Safety & Audits",
"Electrical Testing",
"Consultation",
 ],
 resultsAchieved: [
"96% of high-priority findings closed",
"Improved EHS compliance",
"Documented electrical safety baseline",
 ],
 },
];

export const industries = Array.from(new Set(caseStudies.map((c) => c.industry)));
export const serviceTypes = Array.from(new Set(caseStudies.map((c) => c.serviceType)));
export const productCategories = Array.from(
 new Set(caseStudies.map((c) => c.productCategory)),
);
