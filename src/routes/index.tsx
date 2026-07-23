import { createFileRoute, Link } from"@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from"react";
import { toast } from"sonner";

import { PowerSectorSection } from"../components/PowerSectorSection";
import { RailwaySectorSection } from"../components/RailwaySectorSection";
import { LaboratoryEquipmentSection } from"../components/LaboratoryEquipmentSection";
import { PetroleumRefinerySection } from"../components/PetroleumRefinerySection";
import { PlantMaintenanceSection } from"../components/PlantMaintenanceSection";
import {
 ArrowRight,
 Award,
 BadgeCheck,
 Building2,
 Calendar,
 CheckCircle2,
 ChevronLeft,
 ChevronRight,
 Cpu,
 Factory,
 Factory as FactoryIcon,
 FlaskConical,
 Gauge,
 Globe2,
 HardHat,
 Headphones,
 Layers,
 LifeBuoy,
 Link2,
 Mail,
 Phone,
 Play,
 Radio,
 ShieldCheck,
 Sparkles,
 TrainFront,
 Users,
 Wrench,
 Zap,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { SectionHeading } from"../components/SectionHeading";
import { CertificationStrip } from"../components/CertificationStrip";


import heroImg from"../assets/hero-industrial.jpg";
import heroProduct from"../assets/hero-product.png";
import heroProductsGroup from"../assets/hero-products-group.png";
import aboutImg from"../assets/about-team.jpg";
import indPower from"../assets/industry-power.jpg";
import indRailway from"../assets/industry-railway.jpg";
import indLab from"../assets/industry-lab.jpg";
import indRefinery from"../assets/industry-refinery.jpg";
import indMaintenance from"../assets/industry-maintenance.jpg";
import indManufacturing from"../assets/industry-manufacturing.jpg";
import indSubstation from"../assets/industry-substation.jpg";
import indSafety from"../assets/industry-safety.jpg";
import pPqa from"../assets/product-pqa.jpg";
import pThermal from"../assets/product-thermal.jpg";
import pRelay from"../assets/product-relay.jpg";
import pRelayKit from"../assets/product-relay-testing-kit.png";
import pInsulation from"../assets/product-insulation.jpg";
import pClamp from"../assets/product-clamp.jpg";
import pOilbdv from"../assets/product-oilbdv.jpg";
import mtx3297ex from"../assets/product-mtx-3297ex.png";
import drts64 from"../assets/product-drts64.png";
import oilBdvKit from"../assets/product-oil-bdv-kit.png";
import multitester from"../assets/product-multitester.png";
import ca8345 from"../assets/product-ca8345.png";
import ca1950 from"../assets/product-ca1950.png";
import thirdRailDetector from"../assets/product-3rd-rail-detector.png";
import demoVideo from"../assets/testing-solutions-demo.mp4";

export const Route = createFileRoute("/")({
 head: () => ({
 meta: [
 { title:"Shylendra Electronics — Industrial Test & Measurement Solutions" },
 {
 name:"description",
 content:
"Trusted supplier of electrical & electronic test, measurement, calibration and safety solutions for power, railways, laboratories, petroleum, refineries and industrial infrastructure across India.",
 },
 ],
 links: [
 { rel:"preload", as:"image", href: heroProductsGroup, fetchpriority:"high" },
 ],
 }),
 component: Home,
});

/* -------------------------------- data -------------------------------- */

const trustBadges = [
 { icon: Award, label:"ISO 9001:2015 Certified" },
 { icon: Calendar, label:"Since 1995" },
 { icon: BadgeCheck, label:"25+ Years Experience" },
 { icon: Users, label:"500+ Satisfied Customers" },
];

const stats = [
 { value: 25, suffix:"+", label:"Years Experience", icon: Calendar },
 { value: 500, suffix:"+", label:"Satisfied Customers", icon: Users },
 { value: 350, suffix:"+", label:"Projects Completed", icon: Layers },
 { value: 200, suffix:"+", label:"Support Network", icon: Headphones },
 { value: 1, suffix:"", label:"ISO 9001:2015 Certified", icon: ShieldCheck, isBadge: true },
];

const industries = [
 { icon: Zap, title:"Power Sector", to:"/industries/power-sector", img: indPower, desc:"Generation, transmission & distribution testing solutions." },
 { icon: TrainFront, title:"Railways & Metro", to:"/industries/railways-metro", img: indRailway, desc:"Traction, signalling & rolling stock instrumentation." },
 { icon: FlaskConical, title:"Laboratory Equipment", to:"/industries/laboratory", img: indLab, desc:"Turnkey electrical & electronics lab setups." },
 { icon: Factory, title:"Petroleum & Refinery", to:"/industries/petroleum-refinery", img: indRefinery, desc:"Intrinsically safe test & audit solutions." },
 { icon: Wrench, title:"Plant Maintenance", to:"/industries/plant-maintenance", img: indMaintenance, desc:"Predictive & preventive maintenance tools." },
 { icon: Cpu, title:"Manufacturing Plants", to:"/industries/manufacturing", img: indManufacturing, desc:"QA benches, production test rigs & analyzers." },
 { icon: Radio, title:"Substations", to:"/industries/substations", img: indSubstation, desc:"HV/LV testing, protection relays & diagnostics." },
 { icon: ShieldCheck, title:"Safety & Electrical Audits", to:"/industries/safety-audits", img: indSafety, desc:"Compliance audits & thermographic inspections." },
];

type Product = {
 name: string;
 category: string;
 desc: string;
 app: string;
 img?: string;
 icon: typeof Gauge;
};

const products: Product[] = [
 { name:"Power Quality Analyzer", category:"Power Analysis", desc:"3-phase harmonics, flicker & event capture for utility & industrial networks.", app:"Power audits", img: pPqa, icon: Gauge },
 { name:"Thermal Imaging Camera", category:"Predictive Maintenance", desc:"High-resolution thermography for electrical & mechanical inspections.", app:"Hotspot detection", img: pThermal, icon: Sparkles },
 { name:"Relay Test Kit", category:"Protection Testing", desc:"Portable secondary injection for protection relay commissioning.", app:"Substations", img: pRelay, icon: ShieldCheck },
 { name:"Oil BDV Test Kit", category:"Transformer Testing", desc:"Automatic breakdown voltage testing for insulating oil samples.", app:"Transformer oil QA", img: pOilbdv, icon: FlaskConical },
 { name:"Insulation Resistance Tester", category:"Electrical Safety", desc:"5 kV / 10 kV megger for cable, motor & switchgear insulation.", app:"IR & PI tests", img: pInsulation, icon: Zap },
 { name:"Earth Tester", category:"Electrical Safety", desc:"3 & 4-pole earth resistance testing with Wenner method support.", app:"Grounding surveys", icon: Layers },
 { name:"Voltage Detector", category:"Safety", desc:"Non-contact HV/LV voltage detection up to 132 kV class systems.", app:"Line clearance", icon: BadgeCheck },
 { name:"Clamp Meter", category:"Measurement", desc:"True-RMS AC/DC clamp meters with harmonics & inrush capture.", app:"Load surveys", img: pClamp, icon: Gauge },
 { name:"Partial Discharge Tester", category:"Diagnostics", desc:"Online & offline PD detection for cables, GIS & transformers.", app:"Asset diagnostics", icon: Radio },
 { name:"Digital Multimeter", category:"Measurement", desc:"Industrial-grade CAT IV multimeters with data logging.", app:"General purpose", icon: Cpu },
];

const services = [
 { title:"Electrical Testing Solutions", desc:"HV, LV, insulation & protection testing instruments.", to:"/services/electrical-testing", icon: Zap },
 { title:"Test Laboratory Setup", desc:"End-to-end lab design, supply & commissioning.", to:"/services/test-lab-setup", icon: FlaskConical },
 { title:"Electrical / Electronic Work Benches", desc:"Turnkey work benches for R&D and QA teams.", to:"/services/work-benches", icon: Layers },
 { title:"Installation & Commissioning", desc:"On-site install, wiring, calibration & handover.", to:"/services/installation", icon: HardHat },
 { title:"Product Demonstration", desc:"In-house or on-site demos by application engineers.", to:"/services/demonstration", icon: Sparkles },
 { title:"Calibration Support", desc:"Traceable calibration & annual maintenance contracts.", to:"/services/calibration", icon: Gauge },
 { title:"Technical Consultation", desc:"Application engineering & solution advisory.", to:"/services/consultation", icon: Headphones },
];

const brands = [
"Chauvin Arnoux",
"Motwane",
"ISA Altanova",
"Tettex",
"WEIS",
"Doble Engineering",
"Megger",
"Fluke",
];

const caseStudies = [
 {
 industry:"Power Sector",
 title:"Power Plant Testing Solution",
 challenge:"500 MW thermal plant needed HV commissioning tools.",
 solution:"Deployed relay test kits, HV testers & PD diagnostics.",
 result:"Commissioning schedule cut by 22%.",
 img: indPower,
 },
 {
 industry:"Railways & Metro",
 title:"Metro Railway Safety Testing",
 challenge:"Metro corridor required traction earthing verification.",
 solution:"Supplied earth testers, IR testers & operator training.",
 result:"Full safety compliance across 24 km alignment.",
 img: indRailway,
 },
 {
 industry:"Laboratory",
 title:"Laboratory Setup Project",
 challenge:"Engineering college needed a modern electrical lab.",
 solution:"Designed 20-bench lab with instruments & work stations.",
 result:"Handover in 90 days, NBA audit clearance achieved.",
 img: indLab,
 },
];

/* ---------------------------- animated counter ---------------------------- */

function useInView<T extends HTMLElement>() {
 const ref = useRef<T | null>(null);
 const [inView, setInView] = useState(false);
 useEffect(() => {
 const el = ref.current;
 if (!el) return;
 const io = new IntersectionObserver(
 ([e]) => {
 if (e.isIntersecting) {
 setInView(true);
 io.disconnect();
 }
 },
 { threshold: 0.25 },
 );
 io.observe(el);
 return () => io.disconnect();
 }, []);
 return { ref, inView };
}

function Counter({ to, duration = 1600 }: { to: number; duration?: number }) {
 const { ref, inView } = useInView<HTMLSpanElement>();
 const [n, setN] = useState(0);
 useEffect(() => {
 if (!inView) return;
 let raf = 0;
 const start = performance.now();
 const tick = (t: number) => {
 const p = Math.min(1, (t - start) / duration);
 const eased = 1 - Math.pow(1 - p, 3);
 setN(Math.round(to * eased));
 if (p < 1) raf = requestAnimationFrame(tick);
 };
 raf = requestAnimationFrame(tick);
 return () => cancelAnimationFrame(raf);
 }, [inView, to, duration]);
 return <span ref={ref}>{n.toLocaleString()}</span>;
}

/* -------------------------------- page -------------------------------- */

function Home() {
 return (
 <SiteLayout>
 <Hero />
 <TrustedBrands />
 <IndustrialSolutions />
 <AboutPreview />
 <PowerSectorSection />
 <RailwaySectorSection />
 <LaboratoryEquipmentSection />
 <PetroleumRefinerySection />
 <PlantMaintenanceSection />



 <FeaturedProducts />
 
 
 <VideoDemo />
 <CaseStudies />
 <CtaBanner />
 <EnquiryForm />
 </SiteLayout>
 );
}

/* ------------------------ trusted brands marquee ------------------------ */

const TRUSTED_BRANDS = [
 { name:"Tietzsch", src:"/assets/brands/tietzsch-logo.png", alt:"Tietzsch logo" },
 { name:"Motwane", src:"/assets/brands/motwane-logo.png", alt:"Motwane logo" },
 { name:"Chauvin Arnoux & Metrix", src:"/assets/brands/chauvin-arnoux-metrix-logo.png", alt:"Chauvin Arnoux and Metrix logo" },
];

function TrustedBrands() {
 const renderGroup = (keyPrefix: string) => (
 <div className="flex shrink-0 items-center gap-5 pr-5 md:gap-6 md:pr-6" aria-hidden={keyPrefix ==="b"}>
 {TRUSTED_BRANDS.map((b, i) => (
 <div
 key={`${keyPrefix}-${b.name}-${i}`}
 className="group flex h-[120px] w-[180px] shrink-0 items-center justify-center rounded-[18px] border border-[#E7EBF1] bg-white p-4 shadow-[0_6px_18px_rgba(7,29,73,0.06)] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(7,29,73,0.12)] md:h-[160px] md:w-[260px]"
 >
 <img
 src={b.src}
 alt={b.alt}
 loading="lazy"
 className="max-h-[68%] max-w-[78%] object-contain"
 />
 </div>
 ))}
 </div>
 );
 return (
 <section className="relative overflow-hidden border-y border-[#EEF1F6] bg-white py-11 md:py-[65px]">
 <style>{`
 @keyframes trustedBrandsScroll {
 from { transform: translateX(0); }
 to { transform: translateX(-50%); }
 }
 .trusted-track {
 animation: trustedBrandsScroll 40s linear infinite;
 will-change: transform;
 }
 .trusted-slider:hover .trusted-track { animation-play-state: paused; }
 @media (prefers-reduced-motion: reduce) {
 .trusted-track { animation: none; }
 .trusted-slider { overflow-x: auto; }
 }
 `}</style>

 <div className="container-page text-center">
 <div className="inline-flex flex-col items-center">
 <span className="text-[13px] font-bold uppercase tracking-[0.32em] text-[#E51B23] md:text-[14px]">
 Our Trusted Brands
 </span>
 <span className="mt-2 h-[3px] w-12 rounded-full bg-[#E51B23]" />
 </div>
 <h2 className="mx-auto mt-4 max-w-4xl font-display text-[26px] font-bold leading-[1.2] text-[#071D49] md:text-[36px] lg:text-[40px]">
 Authorized global partners and technology leaders.
 </h2>
 </div>

 <div className="trusted-slider relative mt-9 overflow-hidden">
 <div className="trusted-track flex w-max">
 {renderGroup("a")}
 {renderGroup("b")}
 </div>
 <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent md:w-28" />
 <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent md:w-28" />
 </div>



 <div className="relative mt-8 h-[2px] w-full bg-[#F1D8DA]">
 <span className="absolute left-1/2 top-1/2 h-[3px] w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E51B23]" />
 </div>
 </section>
 );
}

/* ------------------------ industrial solutions ------------------------ */

type IndustryCardData = {
 title: string;
 img: string;
 Icon: typeof Zap;
 to: string;
 imageClassName: string;
};

const industryCards: IndustryCardData[] = [
 {
 title:"Power Sector",
 img:"/assets/industrial-solutions/power-sector.png",
 Icon: Zap,
 to:"/industries/power-sector",
 imageClassName:"h-[90%] w-[72%] object-contain object-center",
 },
 {
 title:"Railways",
 img:"/assets/industrial-solutions/railways.png",
 Icon: TrainFront,
 to:"/industries/railways-metro",
 imageClassName:"h-[88%] w-[82%] object-contain object-center",
 },
 {
 title:"Laboratory",
 img:"/assets/industrial-solutions/laboratory.png",
 Icon: FlaskConical,
 to:"/industries/laboratory",
 imageClassName:"h-[92%] w-[78%] object-contain object-center",
 },
 {
 title:"Petroleum Industry",
 img:"/assets/industrial-solutions/petroleum.png",
 Icon: Factory,
 to:"/industries/petroleum-refinery",
 imageClassName:"h-[96%] w-[86%] object-contain object-center",
 },
 {
 title:"Plant Maintenance",
 img:"/assets/industrial-solutions/maintenance.png",
 Icon: Wrench,
 to:"/industries/plant-maintenance",
 imageClassName:"h-[96%] w-[86%] object-contain object-center",
 },
];

function Gear({ teeth = 10, r = 40, hole = 12 }: { teeth?: number; r?: number; hole?: number }) {
 const toothH = r * 0.22;
 const toothW = (2 * Math.PI * r) / teeth / 2.2;
 const paths = Array.from({ length: teeth }).map((_, i) => {
 const angle = (360 / teeth) * i;
 return (
 <rect
 key={i}
 x={-toothW / 2}
 y={-r - toothH}
 width={toothW}
 height={toothH}
 rx={toothW * 0.2}
 transform={`rotate(${angle})`}
 fill="currentColor"
 />
 );
 });
 return (
 <g>
 {paths}
 <circle r={r} fill="currentColor" />
 <circle r={hole} fill="#fff" />
 </g>
 );
}


function IndustryCard({ card, size ="bottom" }: { card: IndustryCardData; size?:"top" |"bottom" }) {
 const { title, img, Icon, to, imageClassName } = card;
 const imagePadding = size ==="top" ?"px-6 pb-0 pt-7" :"px-3 pb-0 pt-6";

 return (
 <Link
 to={to}
 className="group relative flex h-full min-h-[176px] min-w-0 flex-col overflow-hidden rounded-[13px] border border-[#E4E8EF] bg-white shadow-[0_8px_20px_rgba(6,29,70,0.08)] transition duration-300 hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(6,29,70,0.13)] lg:min-h-0"
 style={{
 backgroundImage:"radial-gradient(circle at 88% 15%, rgba(6, 38, 83, 0.035) 0 1px, transparent 1px)",
 backgroundSize:"12px 12px",
 }}
 >
 <span className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#062653] text-white shadow-[0_7px_14px_rgba(6,38,83,0.24)]">
 <Icon className="h-4 w-4" strokeWidth={2.25} />
 </span>
 <div className={`flex min-h-0 flex-1 items-center justify-center overflow-hidden ${imagePadding}`}>
 <img
 src={img}
 alt={title}
 loading="lazy"
 className={`${imageClassName} max-h-full max-w-full transition duration-300 group-hover:scale-[1.015]`}
 />
 </div>


 <div className="flex h-[54px] shrink-0 items-center justify-between gap-2 border-t border-[#EEF2F7] px-3.5 py-2.5">
 <div className="min-w-0">
 <h3 className="whitespace-nowrap font-display text-[12px] font-extrabold leading-tight text-[#061D46] md:text-[13px] lg:text-[12.5px] xl:text-[13px]">
 {title}
 </h3>
 <div className="mt-1 h-[2px] w-7 rounded-full bg-[#E82027]" />
 </div>
 <span className="flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border border-[#D7DEEA] bg-white text-[#062653] transition group-hover:border-[#E82027] group-hover:text-[#E82027]">
 <ArrowRight className="h-3.5 w-3.5" />
 </span>
 </div>
 </Link>
 );
}


function IndustrialSolutions() {
 return (
 <section className="relative overflow-hidden bg-[#F7F9FC] pt-[18px]">
 <div className="container-page">
 <div className="flex justify-center">
 <span className="inline-flex h-[27px] items-center gap-1.5 rounded-full border border-[#E4E8EF] bg-white px-3 text-[12px] font-bold leading-none text-[#E82027] shadow-[0_4px_12px_rgba(6,29,70,0.07)]">
 <span className="h-1.5 w-1.5 rounded-full bg-[#E82027]" />
 Industrial Solutions
 </span>
 </div>

 <h2 className="mt-1.5 text-center font-display text-[30px] font-extrabold leading-[1.05] text-[#061D46] md:text-[40px] lg:text-[42px]">
 Innovative Global <span className="text-[#E82027]">Solutions</span>
 </h2>

 <div className="mt-0.5 flex items-center justify-center gap-3">
 <span className="h-px w-10 bg-[#E82027]" />
 <p className="font-display text-[17px] font-semibold leading-tight text-[#061D46] md:text-[19px]">
 for Test and Measurement
 </p>
 <span className="h-px w-10 bg-[#E82027]" />
 </div>

 <div data-industrial-grid className="mt-3 grid min-h-0 grid-cols-1 items-stretch gap-3 pb-2.5 lg:h-[390px] lg:grid-cols-[minmax(0,39%)_minmax(0,61%)] lg:grid-rows-[minmax(0,1fr)]">
 <article className="relative min-h-[360px] overflow-hidden rounded-[13px] shadow-[0_12px_28px_rgba(6,29,70,0.22)] md:min-h-[390px] lg:min-h-0">
 <img
 src="/assets/industrial-solutions/refinery-night.jpg"
 alt="Industrial refinery"
 width={1200}
 height={900}
 className="absolute inset-0 h-full w-full object-cover object-center"
 />
 <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,29,70,0.96)_0%,rgba(6,29,70,0.78)_38%,rgba(6,29,70,0.28)_100%)]" />
 <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.13)_0_1px,transparent_1px)] [background-size:13px_13px] opacity-40" />
 <div className="relative z-10 flex h-full flex-col p-6 lg:p-[24px]">
 <img
 src="/assets/industrial-solutions/logo-white.png"
 alt="Shylendra Electronics"
 width={1509}
 height={454}
 className="h-auto w-[108px] object-contain"
 />
 <div className="mt-auto pb-0 lg:pb-1">
 <h3 className="font-display text-[31px] font-extrabold leading-[1.05] text-white md:text-[35px] lg:text-[34px]">
 Our Industrial<br />Solutions
 </h3>
 <div className="mt-2 h-[3px] w-12 rounded-full bg-[#E82027]" />
 <p className="mt-3 max-w-[250px] text-[12.5px] font-medium leading-[1.48] text-white/86">
 Reliable, precise and future-ready test and measurement solutions for critical industrial environments.
 </p>
 <Link
 to="/industries"
 className="mt-5 inline-flex h-[38px] items-center gap-2 rounded-[7px] bg-[#E82027] px-4 text-[12.5px] font-bold text-white shadow-[0_8px_18px_rgba(232,32,39,0.22)] transition hover:-translate-y-0.5 hover:bg-[#C91820] [&:hover_svg]:translate-x-1"
 >
 Explore Solutions
 <ArrowRight className="h-3.5 w-3.5 transition-transform" />
 </Link>
 </div>
 </div>
 </article>

 <div className="grid min-h-0 min-w-0 grid-cols-1 gap-3 lg:h-full lg:grid-rows-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
 <div className="grid min-h-0 min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
 <IndustryCard card={industryCards[0]} size="top" />
 <IndustryCard card={industryCards[1]} size="top" />
 </div>
 <div className="grid min-h-0 min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
 <IndustryCard card={industryCards[2]} />
 <IndustryCard card={industryCards[3]} />
 <IndustryCard card={industryCards[4]} />
 </div>
 </div>
 </div>
 </div>

 <div className="relative h-[38px] w-full overflow-hidden bg-[#062653]">
 <div
 className="absolute inset-y-0 right-0 w-[38%] bg-[#E82027]"
 style={{
 clipPath:"polygon(10% 0, 100% 0, 100% 100%, 0 100%)",
 backgroundImage:
"repeating-linear-gradient(-45deg, rgba(255,255,255,0.13) 0 2px, transparent 2px 10px)",
 }}
 />
 </div>
 </section>
 );
}



/* -------------------------------- hero -------------------------------- */


function Hero() {
 const features = [
 { Icon: ShieldCheck, t:"Trusted Quality", s:"Rugged, reliable & built to global standards" },
 { Icon: Gauge, t:"High Precision", s:"Accurate results for critical applications" },
 { Icon: Headphones, t:"End-to-End Support", s:"From consultation to service & calibration" },
 ];

 const industriesList = [
"Power Sector",
"Railways",
"Laboratory",
"Petroleum Refinery",
"Plant Maintenance",
 ];

 return (
 <section className="relative overflow-hidden bg-[#061A30] text-white shadow-[0_30px_60px_-30px_rgba(6,26,48,0.4)]">



 {/* Background layers */}
 <div className="pointer-events-none absolute inset-0">
 <div className="absolute inset-0 bg-gradient-to-br from-[#061A30] via-[#071F3A] to-[#061A30]" />
 <div className="absolute inset-0 bg-grid-pattern opacity-[0.10]" />
 <div
 className="absolute inset-y-0 right-0 w-[38%] bg-gradient-to-br from-[#E71920] to-[#B01218]"
 style={{ clipPath:"polygon(46% 0, 100% 0, 100% 100%, 14% 100%)" }}
 />
 <div
 className="absolute inset-y-0 right-0 w-[30%] bg-white/95"
 style={{ clipPath:"polygon(72% 0, 100% 0, 100% 100%, 44% 100%)" }}
 />
 <div
 className="absolute inset-y-0 right-0 w-[22%] bg-[#F21D24]"
 style={{ clipPath:"polygon(88% 0, 100% 0, 100% 100%, 68% 100%)" }}
 />
 <div
 className="absolute inset-y-0 right-[20%] w-[24%] bg-[#061A30]/55"
 style={{ clipPath:"polygon(28% 0, 100% 0, 78% 100%, 0 100%)" }}
 />
 <div className="absolute inset-0 hero-sweep pointer-events-none opacity-60" />
 </div>

 <div className="container-page relative">
 <div className="grid items-start gap-6 pt-8 pb-4 md:pt-10 lg:grid-cols-[1.1fr_1.3fr_0.9fr] lg:gap-8 lg:pt-12">

 {/* LEFT: text */}
 <div className="relative z-10 motion-safe:animate-[heroSlideL_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
 <p className="mb-4 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.3em] text-[#F21D24]">
 <span className="h-5 w-1.5 skew-x-[-20deg] bg-[#F21D24]" />
 Test. Measure. Ensure.
 </p>
 <h1 style={{ fontFamily: '"Bebas Neue","Oswald","Manrope", sans-serif' }} className="font-normal uppercase leading-[0.92] tracking-[0.005em] text-[44px] sm:text-[52px] md:text-[56px] lg:text-[54px] xl:text-[64px]">
 <span className="block text-white">One-Stop Testing</span>
 <span className="block text-white">Solutions For</span>
 <span className="block text-[#F21D24]">Every Sector.</span>
 </h1>

 <div className="mt-4 h-1 w-24 bg-[#F21D24]" />
 <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/85">
 Advanced testing solutions engineered for accuracy, safety and reliability
 across Power Sector, Railways, Laboratory, Petroleum Refinery, and Plant
 Maintenance.
 </p>

 <div className="mt-6 flex flex-wrap gap-3 motion-safe:animate-[heroFade_1s_ease-out_0.35s_both]">
 <Link
 to="/industries"
 className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#E71920] to-[#B01218] px-5 text-[13px] font-bold text-white shadow-[0_12px_30px_-8px_rgba(231,25,32,0.7)] transition hover:-translate-y-0.5"
 >
 Explore Sectors
 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
 </Link>
 <Link
 to="/contact"
 className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-md border border-white/30 bg-white/[0.06] px-5 text-[13px] font-bold text-white backdrop-blur transition hover:bg-white/[0.12]"
 >
 Talk To An Expert
 <Headphones className="h-4 w-4" />
 </Link>

 </div>
 </div>

 {/* CENTER: product group image */}
 <div className="relative z-10 flex items-center justify-center overflow-hidden lg:overflow-visible lg:-ml-32 lg:-mr-8 xl:-ml-40 xl:-mr-12">
 <img
 src={heroProductsGroup}
 alt="Shylendra Electronics complete testing equipment lineup"
 loading="eager"
 decoding="async"
 fetchPriority="high"
 style={{ animation:"none", transition:"none", transform:"none" }}
 className="mx-auto block h-auto w-full max-w-[420px] object-contain sm:max-w-[520px] lg:mx-0 lg:w-[clamp(660px,48vw,760px)] lg:max-w-none"
 />
 </div>




 {/* RIGHT: 3 info cards */}
 <div className="relative z-10 space-y-3">
 <div
 style={{ animationDelay:"0.25s" }}
 className="group rounded-2xl border border-white/10 bg-[#0A2340]/95 p-4 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:shadow-2xl motion-safe:animate-[heroCardIn_0.7s_ease-out_both]"
 >
 <div className="flex items-center gap-3">
 <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E71920] text-white shadow-[0_6px_18px_-4px_rgba(231,25,32,0.65)]">
 <Building2 className="h-4 w-4" />
 </div>
 <p className="font-display text-[14px] font-bold text-white">Industries We Serve</p>
 </div>
 <ul className="mt-2.5 space-y-1.5 pl-1">
 {industriesList.map((i) => (
 <li key={i} className="flex items-center gap-2 text-[12.5px] text-white/85">
 <ChevronRight className="h-3.5 w-3.5 text-[#F21D24]" />
 {i}
 </li>
 ))}
 </ul>
 </div>

 <div
 style={{ animationDelay:"0.4s" }}
 className="group flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-4 text-[#061A30] shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl motion-safe:animate-[heroCardIn_0.7s_ease-out_both]"
 >
 <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E71920] text-white shadow-[0_6px_18px_-4px_rgba(231,25,32,0.65)]">
 <Zap className="h-4 w-4" />
 </div>
 <div className="min-w-0 flex-1">
 <p className="font-display text-[13.5px] font-bold text-[#061A30]">Testing Solutions</p>
 <p className="mt-0.5 text-[11.5px] leading-snug text-[#061A30]/70">
 Advanced test equipment for power systems, safety, quality & performance validation.
 </p>
 </div>
 </div>

 <div
 style={{ animationDelay:"0.55s" }}
 className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0A2340]/95 p-4 text-white shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:shadow-2xl motion-safe:animate-[heroCardIn_0.7s_ease-out_both]"
 >
 <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E71920] text-white shadow-[0_6px_18px_-4px_rgba(231,25,32,0.65)]">
 <LifeBuoy className="h-4 w-4" />
 </div>
 <div className="min-w-0 flex-1">
 <p className="font-display text-[13.5px] font-bold text-white">Support Services</p>
 <p className="mt-0.5 text-[11.5px] leading-snug text-white/70">
 Calibration, Repair, Training & AMC Support for long-term performance.
 </p>
 </div>
 
 </div>
 </div>
 </div>

 {/* Feature row — spans full width under hero content */}
 <div className="relative z-10 pb-4 motion-safe:animate-[heroFade_1s_ease-out_0.55s_both]">
 <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:max-w-[62%]">
 {features.map(({ Icon, t, s }, i) => (
 <li
 key={t}
 className={`flex items-start gap-3 ${i > 0 ?"sm:border-l sm:border-white/10 sm:pl-4" :""}`}
 >
 <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#F21D24]/50 bg-white/[0.04] text-[#F21D24]">
 <Icon className="h-4 w-4" />
 </div>
 <div className="min-w-0">
 <p className="font-display text-[13px] font-bold text-white">{t}</p>
 <p className="mt-0.5 text-[11.5px] leading-snug text-white/70">{s}</p>
 </div>
 </li>
 ))}
 </ul>
 </div>

 <div className="relative z-10 -mx-4 pb-5 md:mx-0 md:pb-6 motion-safe:animate-[heroFade_1s_ease-out_0.7s_both]">
 <CertificationStrip />
 </div>
 </div>




 <style>{`
 @keyframes heroSlideL { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }
 @keyframes heroSlideR { from { opacity: 0; transform: translateX(30px) scale(0.96); } to { opacity: 1; transform: none; } }
 @keyframes heroFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
 @keyframes heroFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
 @keyframes heroSweep { 0% { transform: translateX(-30%); } 100% { transform: translateX(120%); } }
 @keyframes heroCardIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: none; } }
 .hero-sweep::before {
 content:""; position:absolute; inset:0;
 background: linear-gradient(100deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%);
 animation: heroSweep 8s linear infinite;
 pointer-events:none;
 }
 `}</style>
 </section>
 );
}



/* ------------------------------ about preview ------------------------------ */

const ABOUT_SLIDES = [
 { src:"/assets/about-slider/about-image-1.png", alt:"Shylendra Electronics engineers with testing equipment" },
 { src:"/assets/about-slider/about-image-2.png", alt:"Precision testing instruments in operation" },
 { src:"/assets/about-slider/about-image-3.png", alt:"Industrial calibration and inspection workflow" },
 { src:"/assets/about-slider/about-image-4.png", alt:"On-site electrical testing and measurement" },
];

function AboutImageSlider() {
 const loop = [...ABOUT_SLIDES, ...ABOUT_SLIDES];
 return (
 <div className="group relative aspect-[4/3] w-full overflow-hidden md:aspect-[5/4]">
 <style>{`
 @keyframes aboutMarquee {
 0% { transform: translateX(0); }
 100% { transform: translateX(-50%); }
 }
 .about-marquee-track {
 animation: aboutMarquee 24s linear infinite;
 will-change: transform;
 }
 .group:hover .about-marquee-track { animation-play-state: paused; }
 @media (prefers-reduced-motion: reduce) {
 .about-marquee-track { animation: none; }
 }
 `}</style>
 <div className="about-marquee-track flex h-full w-[800%]">
 {loop.map((s, i) => (
 <img
 key={i}
 src={s.src}
 alt={s.alt}
 loading={i === 0 ?"eager" :"lazy"}
 className="h-full w-[12.5%] flex-shrink-0 object-contain object-center p-4"
 />
 ))}
 </div>
 </div>
 );
}

function AboutPreview() {
 const points = [
"Design, manufacture, supply & commissioning under one roof",
"Application engineering by qualified electrical engineers",
"Pan-India installation, calibration & AMC support",
"Authorized channel partner for global instrumentation brands",
 ];
 return (
 <section className="py-20 md:py-24">
 <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
 <div className="relative">
 <div className="absolute -inset-4 rounded-3xl bg-[image:var(--gradient-hero)] opacity-10 blur-2xl" />
 <AboutImageSlider />
 <div className="absolute -bottom-6 -left-6 z-20 hidden rounded-2xl border border-border bg-white p-4 shadow-elegant md:flex md:items-center md:gap-3">
 <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-navy-deep">
 <Award className="h-6 w-6" />
 </div>
 <div>
 <p className="font-display text-sm font-bold text-navy-deep">ISO 9001:2015</p>
 <p className="text-xs text-muted-foreground">Certified quality systems</p>
 </div>
 </div>
 </div>
 <div>
 <SectionHeading
 eyebrow="About Shylendra Electronics"
 title="Trusted Electrical & Electronic Testing Solutions Since 1995"
 description="Shylendra Electronics is a trusted provider of electrical and electronic test and measurement equipment, design, manufacturing, supply, installation, testing and commissioning solutions. We serve critical sectors including power plants, railways, metro projects, laboratories, production plants, petroleum, refineries and plant maintenance industries."
 />
 <ul className="mt-6 space-y-3">
 {points.map((p) => (
 <li key={p} className="flex gap-3 text-sm text-foreground">
 <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
 <span>{p}</span>
 </li>
 ))}
 </ul>
 <Link
 to="/about"
 className="mt-8 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-deep"
 >
 Know More About Us <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- industries -------------------------------- */

function Industries() {
 return (
 <section className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Industry Solutions"
 title="Industry Solutions We Serve"
 description="Purpose-built instruments and engineering services engineered for the most demanding electrical environments in India."
 />
 <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
 {industries.map(({ icon: Icon, title, desc, to, img }) => (
 <Link
 key={title}
 to={to}
 className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-elegant"
 >
 <div className="relative aspect-[4/3] overflow-hidden">
 <img
 src={img}
 alt={title}
 width={1000}
 height={700}
 loading="lazy"
 className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent" />
 <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-accent text-navy-deep shadow-elegant">
 <Icon className="h-5 w-5" />
 </div>
 </div>
 <div className="flex flex-1 flex-col p-5">
 <h3 className="font-display text-base font-semibold text-navy-deep">{title}</h3>
 <p className="mt-2 flex-1 text-sm text-muted-foreground">{desc}</p>
 <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric">
 View Details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
 </span>
 </div>
 </Link>
 ))}
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- products -------------------------------- */

type FeaturedProduct = {
 name: string;
 category: string;
 img: string;
 features: string[];
};

const featuredProducts: FeaturedProduct[] = [
 {
 name:"MTX 3297Ex",
 category:"Digital Multimeter / Industrial Testing Instrument",
 img: mtx3297ex,
 features: [
"Digital multimeter engineered for explosive atmospheres",
"Complies with European directive 2014/34/UE (ATEX)",
"Certified ATEX / IEC Ex IIC gas zones 0, 1, 2",
"Suitable for IIIC dust zones 20, 21, 22 and Mines M1",
"Designed for industrial safety and precision measurement",
 ],
 },
 {
 name:"Relay Test Kit DRTS64",
 category:"Relay Testing Equipment",
 img: drts64,
 features: [
"6 current + 4 voltage generators with 1 battery simulator output",
"Current outputs: 6 x 32 A, 3 x 64 A, 1 x 128 A",
"Voltage outputs: 4 x 300 V at 100 VA",
"Tests electromechanical, solid state, numerical & IEC 61850 relays",
"Internal GPS and IRIG-B interface for end-to-end tests",
"Complete relay library from major manufacturers",
 ],
 },
 {
 name:"Oil BDV Test Kit",
 category:"Oil Testing Equipment",
 img: oilBdvKit,
 features: [
"Fully automatic microprocessor-based Oil BDV test kit",
"Output voltage of 100 kV with user-variable voltage rise rate",
"Preprogrammed international test standards",
"Customised test sequence support",
"Inbuilt thermal printer facility",
"Reliable solution for transformer oil testing",
 ],
 },
 {
 name:"MULTITESTER Machine & Electrical Tester",
 category:"Machine & Electrical Safety Tester",
 img: multitester,
 features: [
"2-wire and 4-wire continuity testing: 0.1 A, 0.2 A, 10 A",
"Voltage drop ΔU at 25 A",
"5 kV dielectric test and insulation resistance up to 50 GΩ",
"Continuity 25 A testing",
"RCD testing types A, AC, B, B+, F and EV",
"Customisable automatic test sequence with Pass/Fail sticker printing",
"1 USB-B, 2 USB-A ports and WiFi; storage up to 100,000 tests",
 ],
 },
 {
 name:"Power Quality Analyzer CA 8345",
 category:"Power Quality Analyzer",
 img: ca8345,
 features: [
"Full compliance with IEC 61000-4-30 Class A Ed 3",
"Supports 4 voltage and 4 current inputs",
"Voltage ranges up to 1000 V AC/DC",
"Current measurement above 5000 A using clamps",
"Transient recording, alarms, true inrush and complete power analysis",
"Electrical network monitoring with configurable alarm settings",
 ],
 },
 {
 name:"Thermal Imager CA 1950",
 category:"Thermal Imaging Camera",
 img: ca1950,
 features: [
"Thermal audits and fault detection",
"Detects thermal bridges, seepage and humidity",
"Supports electrical and mechanical maintenance",
"Detects faulty contacts, unbalance and wear points",
"Useful for motor overheating and lubrication problems",
"Wide 2.8-inch display with automatic brightness adjustment",
"Focus-free 38° x 28° field of view",
 ],
 },
 {
 name:"3rd Rail Voltage Detector",
 category:"Railway Testing Equipment",
 img: thirdRailDetector,
 features: [
"Nominal voltage range of 1100 V AC / 1500 V DC",
"Automatic voltage detection",
"Surge voltage strength above 18 kV",
"LED indication with colour coding",
"Magnet support for secure contact",
"Suitable for railway and metro testing applications",
 ],
 },
];

function FeaturedProducts() {
 return (
 <section className="bg-slate-50 py-20 md:py-24">
 <div className="container-page">
 <div className="mx-auto max-w-3xl text-center">
 <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E31E24]">
 Featured Products
 </p>
 <h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">
 Featured Testing &amp; Measurement Products
 </h2>
 <p className="mt-4 text-base leading-relaxed text-muted-foreground">
 Explore our range of high-quality electrical and electronics testing instruments
 designed for precision, safety, reliability, and industrial performance.
 </p>
 <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#E31E24]" />
 </div>

 <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
 {featuredProducts.map((p, i) => (
 <FeaturedProductCard key={p.name} p={p} index={i} />
 ))}
 </div>

 <div className="mt-10 text-center">
 <Link
 to="/products"
 className="inline-flex items-center gap-2 text-sm font-semibold text-[#E71920] hover:text-[#061A30]"
 >
 View full catalogue <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </div>

 <style>{`
 @keyframes fpFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes fpCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .fp-card.in-view { animation: fpFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .fp-card:hover .fp-check { animation: fpCheckPulse 0.9s ease-in-out infinite; }
 `}</style>
 </section>
 );
}

function FeaturedProductCard({ p, index }: { p: FeaturedProduct; index: number }) {
 const { ref, inView } = useInView<HTMLElement>();
 const handleEnquire = () => {
 try {
 sessionStorage.setItem("enquiryProduct", p.name);
 } catch {
 /* noop */
 }
 };
 return (
 <article
 ref={ref}
 className={`fp-card ${inView ?"in-view" :""} group relative flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
 style={{ animationDelay: `${index * 90}ms` }}
 >
 <div className="relative flex h-56 items-center justify-center overflow-hidden bg-white">
 <img
 src={p.img}
 alt={p.name}
 loading="lazy"
 className="max-h-full max-w-full object-contain p-6 transition duration-500 group-hover:scale-110"
 />
 <span className="absolute left-4 top-4 rounded-full bg-[#061A30] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
 New
 </span>
 </div>

 <div className="flex flex-1 flex-col border-t border-[#E5E7EB] bg-[#F8FAFC] p-6">
 <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E71920]">
 {p.category}
 </p>
 <h3 className="mt-2 font-display text-xl font-bold text-[#061A30]">{p.name}</h3>

 <ul className="mt-4 space-y-2.5">
 {p.features.map((f) => (
 <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-[#6B7280]">
 <CheckCircle2 className="fp-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
 <span>{f}</span>
 </li>
 ))}
 </ul>

 <div className="mt-6 flex flex-col gap-2 pt-2 sm:flex-row">
 <Link
 to="/contact"
 onClick={handleEnquire}
 className="flex-1 rounded-md bg-[#E71920] px-3 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B01218] hover:shadow-[0_10px_20px_-8px_rgba(231,25,32,0.6)]"
 >
 Enquire Now
 </Link>
 </div>
 </div>
 </article>
 );
}

/* -------------------------------- services -------------------------------- */

function Services() {
 return (
 <section className="bg-navy-deep py-20 text-white md:py-24">
 <div className="container-page">
 <div className="max-w-2xl">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
 Engineering Services
 </p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Engineering Services & Technical Support
 </h2>
 <p className="mt-4 text-white/75">
 Beyond supply — we design labs, install systems, calibrate instruments and train your
 teams for long-term operational reliability.
 </p>
 </div>
 <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
 {services.map(({ title, desc, to, icon: Icon }) => (
 <Link
 key={title}
 to={to}
 className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.06]"
 >
 <div className="grid h-12 w-12 place-items-center rounded-lg bg-accent text-navy-deep">
 <Icon className="h-6 w-6" />
 </div>
 <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
 <p className="mt-2 flex-1 text-sm text-white/70">{desc}</p>
 <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
 Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
 </span>
 </Link>
 ))}
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- brands -------------------------------- */

function Brands() {
 const loop = [...brands, ...brands];
 return (
 <section className="overflow-hidden py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Partner Brands"
 title="Authorized Channel Partners & Trusted Brands"
 description="We represent premium global instrumentation brands across power, electronics, safety and process industries."
 />
 </div>
 <div className="relative mt-12">
 <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
 <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
 <div className="flex gap-6 motion-safe:animate-[marquee_28s_linear_infinite]">
 {loop.map((b, i) => (
 <div
 key={`${b}-${i}`}
 className="grid h-24 w-52 shrink-0 place-items-center rounded-xl border border-border bg-card font-display text-base font-semibold tracking-wide text-muted-foreground transition hover:border-electric/50 hover:text-navy-deep"
 >
 {b}
 </div>
 ))}
 </div>
 </div>
 <div className="mt-8 text-center">
 <Link
 to="/brands"
 className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-navy-deep"
 >
 View all brands <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
 </section>
 );
}

/* -------------------------------- video demo -------------------------------- */

function VideoDemo() {
 return (
 <section className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
 <div className="relative aspect-video overflow-hidden rounded-2xl border border-border shadow-elegant bg-navy-deep">
 <video
 src={demoVideo}
 poster={indLab}
 controls
 preload="none"
 playsInline
 className="h-full w-full object-cover"
 >
 Your browser does not support the video tag.
 </video>
 </div>

 <div>
 <SectionHeading
 eyebrow="See it in action"
 title="See Our Testing Solutions in Action"
 description="Watch how our instruments and application engineers deliver measurable outcomes across power, railways and lab environments — then book a live demo tailored to your requirement."
 />
 <div className="mt-8 flex flex-wrap gap-3">
 <Link
 to="/services/demonstration"
 className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-navy-deep hover:border-electric"
 >
 Demonstration Service
 </Link>
 </div>
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- case studies -------------------------------- */

function CaseStudies() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Case Studies"
 title="Solutions Delivered Across Critical Industries"
 description="A snapshot of engineered outcomes from projects across power, transportation and academia."
 />
 <div className="mt-12 grid gap-6 md:grid-cols-3">
 {caseStudies.map((c) => (
 <article
 key={c.title}
 className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-elegant"
 >
 <div className="relative aspect-[16/10] overflow-hidden">
 <img
 src={c.img}
 alt={c.title}
 width={1000}
 height={700}
 loading="lazy"
 className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
 />
 <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy-deep">
 {c.industry}
 </span>
 </div>
 <div className="flex flex-1 flex-col gap-3 p-6">
 <h3 className="font-display text-lg font-semibold text-navy-deep">{c.title}</h3>
 <dl className="space-y-2 text-sm">
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Challenge</dt>
 <dd className="text-muted-foreground">{c.challenge}</dd>
 </div>
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Solution</dt>
 <dd className="text-muted-foreground">{c.solution}</dd>
 </div>
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Result</dt>
 <dd className="text-muted-foreground">{c.result}</dd>
 </div>
 </dl>
 <Link
 to="/projects"
 className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep hover:text-electric"
 >
 View Case Study <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </article>
 ))}
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- cta -------------------------------- */

function CtaBanner() {
 return (
 <section className="pb-20">
 <div className="container-page">
 <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-white shadow-elegant md:p-14">
 <div className="absolute inset-0 bg-grid-pattern opacity-30" />
 <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
 <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
 <div className="max-w-2xl">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
 Talk to an expert
 </p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Need a Reliable Testing Solution for Your Industry?
 </h2>
 <p className="mt-3 text-white/80">
 Connect with our technical team for product selection, demonstration, quotation and
 engineering consultation.
 </p>
 </div>
 <div className="flex flex-wrap gap-3">
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
 >
 Request Quote <ArrowRight className="h-4 w-4" />
 </Link>
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
 >
 Contact Technical Expert
 </Link>
 </div>
 </div>
 </div>
 </div>
 </section>
 );
}

/* ------------------------------ enquiry form ------------------------------ */

const INDUSTRIES_OPTIONS = [
"Power Sector",
"Railways & Metro",
"Laboratory",
"Petroleum & Refinery",
"Plant Maintenance",
"Manufacturing",
"Substations",
"Safety & Audits",
"Other",
];

const REQUIREMENT_OPTIONS = [
"Product Purchase",
"Quotation",
"Product Demonstration",
"Calibration / AMC",
"Laboratory Setup",
"Technical Consultation",
"Other",
];

function EnquiryForm() {
 const [submitting, setSubmitting] = useState(false);

 const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
 e.preventDefault();
 const form = e.currentTarget;
 const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

 // Minimal client-side validation
 if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
 toast.error("Please fill in your name, email and message.");
 return;
 }
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
 toast.error("Please enter a valid email address.");
 return;
 }

 setSubmitting(true);
 try {
 // Backend will be wired to Supabase `contact_enquiries` in a follow-up phase.
 const key ="shylendra_enquiries_pending";
 const queue = JSON.parse(localStorage.getItem(key) ||"[]");
 queue.push({ ...data, submittedAt: new Date().toISOString() });
 localStorage.setItem(key, JSON.stringify(queue));
 await new Promise((r) => setTimeout(r, 400));
 toast.success("Thanks! Our team will get back to you within one working day.");
 form.reset();
 } catch {
 toast.error("Something went wrong. Please try again or call our sales line.");
 } finally {
 setSubmitting(false);
 }
 };

 return (
 <section id="enquiry-form" className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
 <div>
 <SectionHeading
 eyebrow="Enquiry"
 title="Send Us Your Requirement"
 description="Share a few details and our application engineers will respond with a tailored recommendation and quotation."
 />
 <ul className="mt-8 space-y-4 text-sm">
 <li className="flex items-start gap-3">
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-electric/10 text-electric">
 <Phone className="h-5 w-5" />
 </span>
 <div>
 <p className="font-semibold text-navy-deep">Call Sales</p>
 <a href="tel:+919845186114" className="block text-muted-foreground hover:text-electric">
 +91 98451 86114
 </a>
 <a href="https://wa.me/919845186114" target="_blank" rel="noreferrer" className="block text-muted-foreground hover:text-electric">
 WhatsApp: +91 98451 86114
 </a>
 </div>
 </li>
 <li className="flex items-start gap-3">
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-electric/10 text-electric">
 <Mail className="h-5 w-5" />
 </span>
 <div>
 <p className="font-semibold text-navy-deep">Email</p>
 <a href="mailto:info@shylendraelectronics.in" className="text-muted-foreground hover:text-electric">
 info@shylendraelectronics.in
 </a>
 </div>
 </li>
 <li className="flex items-start gap-3">
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-electric/10 text-electric">
 <Building2 className="h-5 w-5" />
 </span>
 <div>
 <p className="font-semibold text-navy-deep">Head Office</p>
 <p className="text-muted-foreground"># 52, 3rd Fl, GCV Heights, 9th Main Road, 3rd Block, Bangalore-560011, Karnataka, India — Landline: 080-26633195</p>
 </div>
 </li>
 </ul>
 </div>

 <form
 onSubmit={onSubmit}
 className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8"
 >
 <div className="grid gap-4 sm:grid-cols-2">
 <Field label="Full Name*" name="name" placeholder="Your name" />
 <Field label="Company Name" name="company" placeholder="Company / organization" />
 <Field label="Email*" name="email" type="email" placeholder="you@company.com" />
 <Field label="Phone" name="phone" type="tel" placeholder="+91" />
 <SelectField label="Industry" name="industry" options={INDUSTRIES_OPTIONS} />
 <SelectField label="Requirement Type" name="requirement" options={REQUIREMENT_OPTIONS} />
 </div>
 <div className="mt-4">
 <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-deep">
 Message*
 </label>
 <textarea
 name="message"
 rows={4}
 maxLength={2000}
 placeholder="Tell us about your application, quantities, timelines…"
 className="w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/25"
 />
 </div>
 <button
 type="submit"
 disabled={submitting}
 className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-deep shadow-elegant transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
 >
 {submitting ?"Sending…" : (<>Submit Enquiry <ArrowRight className="h-4 w-4" /></>)}
 </button>
 <p className="mt-3 text-xs text-muted-foreground">
 We respond within one working day. Your information is kept confidential.
 </p>
 </form>
 </div>
 </section>
 );
}

function Field({
 label,
 name,
 type ="text",
 placeholder,
}: {
 label: string;
 name: string;
 type?: string;
 placeholder?: string;
}) {
 return (
 <div>
 <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-deep">
 {label}
 </label>
 <input
 name={name}
 type={type}
 placeholder={placeholder}
 maxLength={200}
 className="w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/25"
 />
 </div>
 );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
 return (
 <div>
 <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-deep">
 {label}
 </label>
 <select
 name={name}
 defaultValue=""
 className="w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/25"
 >
 <option value="" disabled>Select…</option>
 {options.map((o) => (
 <option key={o} value={o}>{o}</option>
 ))}
 </select>
 </div>
 );
}
