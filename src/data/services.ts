import {
 Activity,
 Wrench,
 Layers,
 Settings,
 PlayCircle,
 Gauge,
 Users,
 type LucideIcon,
} from"lucide-react";
import type { Product } from"./products";
import { products } from"./products";

export type ServiceSlug =
 |"electrical-testing"
 |"test-lab-setup"
 |"work-benches"
 |"installation"
 |"demonstration"
 |"calibration"
 |"consultation";

export type Service = {
 slug: ServiceSlug;
 route: string;
 title: string;
 short: string;
 overview: string;
 icon: LucideIcon;
 image?: string;
 provides: string[];
 benefits: string[];
 process: { title: string; description: string }[];
 industries: string[];
 productCategories: string[];
};

const DEFAULT_PROCESS = [
 { title:"Understand requirement", description:"We start by understanding your application, standards, environment and budget." },
 { title:"Recommend suitable solution", description:"Our engineers propose the right instruments, configuration and scope of work." },
 { title:"Demonstrate product / system", description:"On-site or virtual demonstration of the recommended solution." },
 { title:"Supply and install", description:"Timely supply, installation and commissioning at your site." },
 { title:"Provide technical support", description:"Long-term support with training, calibration and after-sales assistance." },
];

const DEFAULT_INDUSTRIES = [
"Power Sector",
"Railways & Metro",
"Laboratory",
"Petroleum & Refinery",
"Plant Maintenance",
"Manufacturing",
"Substations",
];

export const services: Service[] = [
 {
 slug:"electrical-testing",
 route:"/services/electrical-testing",
 title:"Electrical Testing Solutions",
 short:
"End-to-end test & measurement solutions for electrical safety, protection and power quality.",
 overview:
"We provide complete electrical testing solutions for utilities, industry and infrastructure — from insulation and earth testing to relay, transformer and power quality diagnostics. Every solution is engineered around your standards, load profile and site conditions.",
 icon: Activity,
 provides: [
"Insulation & earth resistance testing kits",
"Numerical relay & CT/PT test sets",
"Transformer oil BDV & DGA solutions",
"Power quality analysers (Class-A)",
"Partial discharge diagnostic systems",
"High-voltage detection & phasing tools",
 ],
 benefits: [
"Improved electrical safety",
"Faster fault detection",
"Standards-compliant testing",
"Better asset reliability",
"Reduced downtime",
"Documented test records",
 ],
 process: DEFAULT_PROCESS,
 industries: [
"Power Sector",
"Substations",
"Railways & Metro",
"Petroleum & Refinery",
"Manufacturing",
 ],
 productCategories: [
"Insulation Testers",
"Earth Testers",
"Relay Test Kits",
"Oil BDV Test Kits",
"Power Quality Analysers",
 ],
 },
 {
 slug:"test-lab-setup",
 route:"/services/test-lab-setup",
 title:"Test Laboratory Setup",
 short:
"Turnkey electrical, electronics and calibration laboratory setup for institutions and industry.",
 overview:
"We design and deliver turnkey electrical and electronics test laboratories for engineering colleges, research centres and industrial R&D — including instruments, workbenches, cabling, safety and calibration standards.",
 icon: Layers,
 provides: [
"Lab design & layout consultation",
"Instrument supply (scopes, meters, calibrators)",
"ESD workbenches & storage",
"Safety & earthing systems",
"Standards & calibration setup",
"Training and documentation",
 ],
 benefits: [
"Professional lab infrastructure",
"Standards-aligned equipment",
"Better training outcomes",
"Scalable & future-ready",
"Single-point responsibility",
"Long-term service support",
 ],
 process: DEFAULT_PROCESS,
 industries: ["Laboratory","Manufacturing","Power Sector"],
 productCategories: ["Oscilloscopes","Calibrators","Multitesters","Insulation Testers"],
 },
 {
 slug:"work-benches",
 route:"/services/work-benches",
 title:"Electrical / Electronic Work Benches",
 short:
"Modular ESD-safe workbenches and technical furniture for R&D, education and production labs.",
 overview:
"Precision workbenches engineered for electronics assembly, test and repair — with ESD protection, integrated power, illumination and storage. Configurable for individual technicians or full production lines.",
 icon: Wrench,
 provides: [
"ESD-safe modular workbenches",
"Integrated power distribution",
"Task lighting & tool rails",
"Adjustable shelving & drawers",
"Anti-vibration heavy-duty benches",
"Custom lab furniture",
 ],
 benefits: [
"Ergonomic & efficient workspace",
"ESD compliance",
"Scalable configurations",
"Durable industrial-grade build",
"Improved technician productivity",
"Long service life",
 ],
 process: DEFAULT_PROCESS,
 industries: ["Laboratory","Manufacturing"],
 productCategories: ["Oscilloscopes","Multitesters"],
 },
 {
 slug:"installation",
 route:"/services/installation",
 title:"Installation & Commissioning",
 short:
"On-site installation, commissioning and integration of test instruments and lab systems.",
 overview:
"Our field engineers handle instrument unpacking, installation, calibration verification, integration with existing systems and formal commissioning — followed by acceptance testing and user training.",
 icon: Settings,
 provides: [
"Site inspection & pre-installation checks",
"Instrument installation",
"System integration & wiring",
"Commissioning & acceptance tests",
"User training on operation",
"As-built documentation",
 ],
 benefits: [
"Faster go-live",
"Correct first-time installation",
"Reduced operational risk",
"Compliance documentation",
"Trained operators from day one",
 ],
 process: DEFAULT_PROCESS,
 industries: [
"Power Sector",
"Substations",
"Railways & Metro",
"Petroleum & Refinery",
"Manufacturing",
 ],
 productCategories: ["Relay Test Kits","Power Quality Analysers","Oil BDV Test Kits"],
 },
 {
 slug:"demonstration",
 route:"/services/demonstration",
 title:"Product Demonstration",
 short:
"On-site and virtual product demonstrations to help you select the right instrument.",
 overview:
"Before you commit, our engineers demonstrate the instrument on your application — showing measurement setup, accuracy, reporting and integration so you can make a confident purchase decision.",
 icon: PlayCircle,
 provides: [
"On-site product demos",
"Virtual/online demonstrations",
"Application-based walkthrough",
"Comparative demos across models",
"Trial units for evaluation",
"Q&A with product engineers",
 ],
 benefits: [
"Confident purchase decision",
"Reduced selection risk",
"Application-specific validation",
"Hands-on operator familiarity",
"Faster procurement approval",
 ],
 process: DEFAULT_PROCESS,
 industries: DEFAULT_INDUSTRIES,
 productCategories: [
"Power Quality Analysers",
"Thermal Imaging Cameras",
"Relay Test Kits",
"Insulation Testers",
 ],
 },
 {
 slug:"calibration",
 route:"/services/calibration",
 title:"Calibration Support",
 short:
"Traceable calibration services and annual maintenance contracts for your instruments.",
 overview:
"Keep your instruments accurate and audit-ready. We coordinate factory and NABL-traceable calibration, on-site verification and AMC support across all major brands we supply.",
 icon: Gauge,
 provides: [
"NABL-traceable calibration",
"Factory-authorised calibration",
"On-site verification service",
"Annual maintenance contracts",
"Calibration certificate archive",
"Reminder & scheduling service",
 ],
 benefits: [
"Measurement accuracy assured",
"Audit & compliance ready",
"Extended instrument life",
"Predictable maintenance cost",
"Zero downtime with loaner units",
 ],
 process: DEFAULT_PROCESS,
 industries: DEFAULT_INDUSTRIES,
 productCategories: ["Calibrators","Multitesters","Insulation Testers","Earth Testers"],
 },
 {
 slug:"consultation",
 route:"/services/consultation",
 title:"Technical Consultation",
 short:
"Application-focused engineering advice for testing, safety and measurement projects.",
 overview:
"From standards interpretation to instrument selection and test procedure design, our engineers provide independent, application-focused technical consultation for your project.",
 icon: Users,
 provides: [
"Standards & compliance guidance",
"Instrument selection advice",
"Test procedure design",
"Safety audit consultation",
"Lab design consultation",
"Training programs",
 ],
 benefits: [
"Right solution the first time",
"Faster project decisions",
"Independent expert opinion",
"Risk-mitigated procurement",
"Knowledge transfer to your team",
 ],
 process: DEFAULT_PROCESS,
 industries: DEFAULT_INDUSTRIES,
 productCategories: [],
 },
];

export function getServiceBySlug(slug: ServiceSlug): Service | undefined {
 return services.find((s) => s.slug === slug);
}

export function getRelatedProductsForService(service: Service, limit = 4): Product[] {
 if (service.productCategories.length === 0) return products.slice(0, limit);
 return products
 .filter((p) => service.productCategories.includes(p.category))
 .slice(0, limit);
}
