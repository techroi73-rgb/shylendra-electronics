import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";


import { HighlightsSection } from"../components/HighlightsSection";
import { TrustedBrandsSlider } from"../components/TrustedBrandsSlider";
import { AboutImageSlider } from"../components/AboutImageSlider";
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
 MessageCircle,
 Phone,
 PhoneCall,
 Play,
 Radio,
 ShieldCheck,
 Sparkles,
 Target,
 TrainFront,
 Truck,
 Download,
 Users,
 Wrench,
 Zap,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { SectionHeading } from"../components/SectionHeading";
import { CertificationStrip } from"../components/CertificationStrip";
import { EnquiryModal } from "../components/EnquiryModal";
import { useProducts } from "../lib/use-catalog";


import heroImg from"../assets/hero-industrial.jpg";
import heroProduct from"../assets/hero-product.png";
import heroProductsGroup from "../assets/hero-products-group.png";
import heroDesktopStage from "../assets/hero-stage-desktop-products.png";
import heroStageBg from"../assets/hero-stage-bg.jpg";
import heroStageMobile from"../assets/hero-stage-mobile.jpg";
import heroCircuitBg from"../assets/hero-circuit-bg.jpg";
import heroSlide2 from"../assets/hero-slide-2.jpg";
import heroSlide3 from"../assets/hero-slide-3.jpg";
import heroMultitesterTransparent from"../assets/product-multitester-hd.png";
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
import tanDeltaKit from"../assets/product-tan-delta-kit.png";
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
 { rel:"preload", as:"image", href: heroStageBg, fetchPriority:"high" },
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
 { name: "Partial Discharge Tester", category: "Diagnostics", desc: "Online & offline PD detection for cables, GIS & transformers.", app: "Asset diagnostics", icon: Radio },
 { name: "Digital Multimeter", category: "Measurement", desc: "Industrial-grade CAT IV multimeters with data logging.", app: "General purpose", icon: Cpu },
];

const brands = [
  "Chauvin Arnoux",
  "Doble",
  "Tietzsch",
  "Metrel",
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
 <HighlightsSection />
 <TrustedBrandsSlider />
 <IndustrialSolutions />
 <AboutPreview />
 <FeaturedProducts />
 <VideoDemo />
 <CtaBanner />
 <EnquiryForm />
 </SiteLayout>
 );
}

/* ------------------------ industrial solutions ------------------------ */
type IndustryCardData = {
  title: string;
  subtitle: string;
  img: string;
  Icon: typeof Zap;
  to: string;
  imageClassName: string;
  accentColor: string;
};

const industryCards: IndustryCardData[] = [
  {
    title: "Power Sector",
    subtitle: "Generation, Substation & Grid Testing",
    img: "/assets/industrial-solutions/power-sector.png",
    Icon: Zap,
    to: "/industries/power-sector",
    imageClassName: "h-[90%] w-[74%] object-contain object-center",
    accentColor: "#0050FF",
  },
  {
    title: "Railways & Metro",
    subtitle: "Traction, Signalling & Third Rail",
    img: "/assets/industrial-solutions/railways.png",
    Icon: TrainFront,
    to: "/industries/railways-metro",
    imageClassName: "h-[88%] w-[84%] object-contain object-center",
    accentColor: "#E82027",
  },
  {
    title: "Laboratory",
    subtitle: "Turnkey Lab Benches & DGA Kits",
    img: "/assets/industrial-solutions/laboratory.png",
    Icon: FlaskConical,
    to: "/industries/laboratory",
    imageClassName: "h-[92%] w-[80%] object-contain object-center",
    accentColor: "#059669",
  },
  {
    title: "Petroleum Industry",
    subtitle: "Intrinsically Safe ATEX Testing",
    img: "/assets/industrial-solutions/petroleum.png",
    Icon: Factory,
    to: "/industries/petroleum-refinery",
    imageClassName: "h-[96%] w-[86%] object-contain object-center",
    accentColor: "#D97706",
  },
  {
    title: "Plant Maintenance",
    subtitle: "Predictive Thermal & Safety Audits",
    img: "/assets/industrial-solutions/maintenance.png",
    Icon: Wrench,
    to: "/industries/plant-maintenance",
    imageClassName: "h-[96%] w-[86%] object-contain object-center",
    accentColor: "#7C3AED",
  },
];

function IndustryCard({ card, size = "bottom" }: { card: IndustryCardData; size?: "top" | "bottom" }) {
  const { title, subtitle, img, Icon, to, imageClassName, accentColor } = card;
  const imagePadding = size === "top" ? "px-2.5 sm:px-6 pb-1.5 sm:pb-2 pt-5 sm:pt-7" : "px-1.5 sm:px-4 pb-1 sm:pb-2 pt-4 sm:pt-6";
  const isRailways = title.includes("Railways");
  const isLaboratory = title === "Laboratory";
  const isPetroleum = title === "Petroleum Industry";
  const isPowerSector = title === "Power Sector";

  return (
    <Link
      to={to}
      className="group relative flex h-full min-h-[135px] xs:min-h-[155px] sm:min-h-[190px] min-w-0 flex-col justify-between overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl border border-slate-200/90 bg-white shadow-[0_4px_16px_rgba(6,29,70,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0050FF]/40 hover:shadow-[0_16px_36px_rgba(0,80,255,0.14)] lg:min-h-0"
    >
      {/* Top Animated Accent Stripe */}
      <div
        className="absolute top-0 inset-x-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{ backgroundColor: accentColor }}
      />

      {/* Floating Icon Badge */}
      <span
        className="absolute left-1.5 top-1.5 sm:left-3.5 sm:top-3.5 z-10 flex h-5 w-5 xs:h-6 xs:w-6 sm:h-9 sm:w-9 items-center justify-center rounded-md xs:rounded-lg sm:rounded-xl bg-[#061A30] text-white shadow-xs sm:shadow-md transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: "#061A30" }}
      >
        <Icon className="h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4 stroke-[2.2]" />
      </span>

      {/* 3D Visual Area */}
      <div className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white ${imagePadding}`}>
        {isRailways ? (
          <div className="railway-animation-stage relative flex h-full w-full items-center justify-center overflow-hidden">
            <div className="railway-track pointer-events-none absolute bottom-1.5 sm:bottom-2.5 inset-x-2 sm:inset-x-4 h-[1.5px] sm:h-[2px] bg-gradient-to-r from-transparent via-[#CBD5E1] to-transparent opacity-60" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-1 sm:bottom-2 inset-x-3 sm:inset-x-8 h-1.5 sm:h-2 overflow-hidden" aria-hidden="true">
              <div className="animate-track-pulse h-full w-full rounded-full bg-gradient-to-r from-transparent via-[#E82027]/45 to-transparent blur-[3px]" />
            </div>
            <div className="train-speed-trail animate-train-speed-trail pointer-events-none absolute bottom-2 sm:bottom-3.5 right-2 sm:right-4 left-6 sm:left-16 h-[2px] sm:h-[3px] rounded-full bg-gradient-to-l from-[#E82027]/40 via-sky-400/40 to-transparent blur-[1.5px]" aria-hidden="true" />
            <img
              src={img}
              alt={title}
              loading="eager"
              decoding="async"
              className={`${imageClassName} animated-train max-h-[70px] xs:max-h-[85px] sm:max-h-full max-w-full animate-train-seamless-loop transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_10px_20px_rgba(6,29,70,0.22)]`}
            />
          </div>
        ) : (
          <>
            {isPowerSector && (
              <div className="pointer-events-none absolute bottom-1 sm:bottom-2 inset-x-3 sm:inset-x-8 h-1.5 sm:h-2 overflow-hidden" aria-hidden="true">
                <div className="animate-track-pulse h-full w-full rounded-full bg-gradient-to-r from-transparent via-[#0050FF]/50 to-transparent blur-[3px]" />
              </div>
            )}

            {isLaboratory && (
              <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
                <div className="animate-bubble-1 absolute left-[36%] bottom-[52%] h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full border border-white/80 bg-gradient-to-tr from-[#E82027]/90 via-[#E82027]/70 to-white/95 shadow-[0_0_8px_rgba(232,32,39,0.6)] backdrop-blur-[1px]" />
                <div className="animate-bubble-2 absolute left-[48.5%] bottom-[64%] h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full border border-white/80 bg-gradient-to-tr from-[#E82027]/90 via-[#E82027]/70 to-white/95 shadow-[0_0_8px_rgba(232,32,39,0.6)] backdrop-blur-[1px]" />
                <div className="animate-bubble-3 absolute left-[58.5%] bottom-[55%] h-1 w-1 sm:h-2 sm:w-2 rounded-full border border-white/80 bg-gradient-to-tr from-[#E82027]/90 via-[#E82027]/70 to-white/95 shadow-[0_0_6px_rgba(232,32,39,0.5)] backdrop-blur-[1px]" />
                <div className="animate-bubble-4 absolute left-[70.5%] bottom-[49%] h-2 w-2 sm:h-3 sm:w-3 rounded-full border border-white/80 bg-gradient-to-tr from-[#E82027]/90 via-[#E82027]/70 to-white/95 shadow-[0_0_8px_rgba(232,32,39,0.6)] backdrop-blur-[1px]" />
              </div>
            )}

            {isPetroleum && (
              <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
                <div className="animate-smoke-1 absolute left-[44.5%] bottom-[52%] h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full border border-slate-400/50 bg-gradient-to-t from-slate-600/90 via-slate-500/70 to-slate-300/40 shadow-[0_2px_8px_rgba(15,23,42,0.3)] backdrop-blur-[1px]" />
                <div className="animate-smoke-2 absolute left-[49%] bottom-[58%] h-2.5 w-2.5 sm:h-4 sm:w-4 rounded-full border border-slate-400/50 bg-gradient-to-t from-slate-700/95 via-slate-500/75 to-slate-300/45 shadow-[0_2px_10px_rgba(15,23,42,0.35)] backdrop-blur-[1px]" />
                <div className="animate-smoke-3 absolute left-[53%] bottom-[54%] h-2 w-2 sm:h-3 sm:w-3 rounded-full border border-slate-400/50 bg-gradient-to-t from-slate-600/85 via-slate-500/65 to-slate-300/35 shadow-[0_2px_6px_rgba(15,23,42,0.25)] backdrop-blur-[1px]" />
                <div className="animate-smoke-4 absolute left-[57%] bottom-[50%] h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full border border-slate-400/50 bg-gradient-to-t from-slate-600/90 via-slate-500/70 to-slate-300/40 shadow-[0_2px_8px_rgba(15,23,42,0.3)] backdrop-blur-[1px]" />
              </div>
            )}

            <img
              src={img}
              alt={title}
              loading="eager"
              decoding="async"
              className={`${imageClassName} max-h-[65px] xs:max-h-[80px] sm:max-h-full max-w-full transition-all duration-500 ease-out group-hover:scale-108 drop-shadow-sm`}
            />
          </>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex shrink-0 items-center justify-between gap-1 sm:gap-2.5 border-t border-slate-100 px-2 sm:px-4 py-2 sm:py-3 bg-white min-h-[46px] sm:min-h-[56px]">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[10px] xs:text-[11.5px] sm:text-[13px] md:text-[14px] font-black leading-[1.2] text-[#061A30] group-hover:text-[#0050FF] transition-colors break-words">
            {title}
          </h3>
          <p className="text-[8px] xs:text-[9px] sm:text-[10.5px] font-semibold text-slate-400 truncate mt-0.5 hidden sm:block">
            {subtitle}
          </p>
        </div>
        <span className="flex h-5 w-5 xs:h-6 xs:w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#061A30] transition-all duration-200 group-hover:border-[#E82027] group-hover:bg-[#E82027] group-hover:text-white shadow-2xs">
          <ArrowRight className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function IndustrialSolutions() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-slate-50/70 pt-8 sm:pt-16 pb-6 sm:pb-12">
      {/* Background Accent Mesh */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0050FF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

      <div className="container-page relative z-10">
        {/* Eyebrow Badge */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50/90 px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#E82027] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#E82027]" />
            Industrial Solutions
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="mt-2.5 sm:mt-3 text-center font-display text-2xl sm:text-4xl lg:text-[42px] font-black leading-tight text-[#061A30] tracking-tight">
          Innovative Global <span className="text-[#E82027]">Solutions</span>
        </h2>

        <div className="mt-1 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#E82027]" />
          <p className="font-display text-sm sm:text-lg font-bold text-[#061A30]">
            In Test and Measurement
          </p>
          <span className="h-px w-10 bg-[#E82027]" />
        </div>

        {/* Grid: Left Hero Card + Right 5 Industry Cards */}
        <div data-industrial-grid className="mt-6 sm:mt-10 grid min-h-0 grid-cols-1 items-stretch gap-3 sm:gap-4 pb-2.5 lg:h-[420px] lg:grid-cols-[minmax(0,38%)_minmax(0,62%)]">
          {/* Left Industrial Solutions Feature Card */}
          <article className="relative min-h-[260px] xs:min-h-[290px] sm:min-h-[360px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_12px_32px_rgba(6,26,48,0.24)] lg:min-h-0 group">
            <img
              src="/assets/industrial-solutions/refinery-night.jpg"
              alt="Industrial refinery"
              width={1200}
              height={900}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061A30]/98 via-[#061A30]/85 to-[#061A30]/40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.15)_0_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

            <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
              {/* Logo & Badge */}
              <div className="flex items-center justify-between gap-3">
                <img
                  src="/assets/industrial-solutions/logo-white.png"
                  alt="Shylendra Electronics"
                  width={1509}
                  height={454}
                  className="h-auto w-24 sm:w-28 object-contain drop-shadow-md"
                />
                <span className="rounded-full bg-white/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-md border border-white/20">
                  5 Core Sectors
                </span>
              </div>

              {/* Text & Button */}
              <div className="mt-auto pt-4 sm:pt-0">
                <h3 className="font-display text-2xl sm:text-[34px] font-black leading-tight text-white tracking-tight">
                  Our Industrial<br />Solutions
                </h3>
                <div className="mt-2 h-1 w-10 sm:w-12 rounded-full bg-[#E82027]" />
                <p className="mt-2.5 sm:mt-3.5 max-w-[280px] text-xs sm:text-[13px] font-medium leading-relaxed text-white/85">
                  Reliable, precise and future-ready test and measurement solutions for critical industrial environments.
                </p>
                <Link
                  to="/industries"
                  className="mt-4 sm:mt-6 inline-flex h-10 sm:h-11 items-center gap-2 rounded-full bg-[#E82027] hover:bg-[#C91820] px-5 sm:px-6 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(232,32,39,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(232,32,39,0.5)]"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </article>

          {/* Right 5 Industry Cards (2 in a row on top, 3 in a row on bottom) */}
          <div className="grid min-h-0 min-w-0 grid-cols-1 gap-2.5 sm:gap-3.5 lg:h-full lg:grid-rows-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            {/* 1st section: 2 in a row on mobile */}
            <div className="grid min-h-0 min-w-0 grid-cols-2 gap-2.5 sm:gap-3.5">
              <IndustryCard card={industryCards[0]} size="top" />
              <IndustryCard card={industryCards[1]} size="top" />
            </div>
            {/* 2nd section: 3 in a row on mobile */}
            <div className="grid min-h-0 min-w-0 grid-cols-3 gap-2 sm:gap-3.5">
              <IndustryCard card={industryCards[2]} />
              <IndustryCard card={industryCards[3]} />
              <IndustryCard card={industryCards[4]} />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Tech Bar */}
      <div className="mt-8 sm:mt-14 relative h-7 sm:h-9 w-full overflow-hidden bg-[#061A30]">
        <div
          className="absolute inset-y-0 right-0 w-[40%] bg-[#E82027]"
          style={{
            clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)",
            backgroundImage: "repeating-linear-gradient(-45deg, rgba(255,255,255,0.15) 0 2px, transparent 2px 10px)",
          }}
        />
      </div>
    </section>
  );
}



/* -------------------------------- hero -------------------------------- */
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const trustBadges = [
    { label: "Premium Quality", icon: ShieldCheck },
    { label: "Accurate Results", icon: Target },
    { label: "Advanced Technology", icon: Cpu },
    { label: "Expert Support", icon: Headphones },
  ];

  const totalSlides = 3;

  // Continuous auto-sliding every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      className="relative w-full bg-white lg:bg-[#040C1A] overflow-hidden"
      aria-label="Hero Section"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start != null) {
          const diff = e.changedTouches[0].clientX - start;
          if (diff < -40) goToNext();
          else if (diff > 40) goToPrev();
        }
      }}
    >
      <div className="relative w-full lg:min-h-[700px] xl:min-h-[740px] overflow-hidden">

        {/* ════════════════ CONTINUOUS HORIZONTAL SLIDING TRACK ════════════════ */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
            {/* ════════════════ SLIDE 1 (DARK THEME) ════════════════ */}
            <div className="relative min-w-full w-full shrink-0 flex items-start lg:items-center overflow-hidden bg-white lg:bg-[#040C1A]">
              
              {/* ──────────────── DESKTOP HERO (lg:block) ──────────────── */}
              <div className="hidden lg:block absolute inset-0 z-0 select-none pointer-events-none">
                <img
                  src={heroStageBg}
                  alt="Shylendra Electronics Industrial Testing Solutions"
                  className="h-full w-full object-cover object-right xl:object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Desktop Content */}
              <div className="hidden lg:block container-page relative z-10 py-20">
                <div className="max-w-[580px]">
                  {/* Eyebrow */}
                  <div className="mb-3.5 flex items-center gap-2 text-[12px] font-extrabold tracking-[0.24em] uppercase text-[#00D4FF]">
                    <span>PRECISION</span>
                    <span className="text-[#F1A80A] text-xs" aria-hidden="true">•</span>
                    <span>PERFORMANCE</span>
                    <span className="text-[#F1A80A] text-xs" aria-hidden="true">•</span>
                    <span>RELIABILITY</span>
                  </div>

                  {/* Main Headline */}
                  <h1 className="font-display font-black uppercase tracking-tight leading-[0.92] text-[68px]">
                    <span className="block text-white drop-shadow-md">TEST.</span>
                    <span className="block text-white drop-shadow-md">MEASURE.</span>
                    <span className="block text-[#F1A80A] mt-1 drop-shadow-md">INNOVATE.</span>
                  </h1>

                  {/* Sub-headline */}
                  <p className="mt-4 max-w-[460px] text-[15.5px] font-normal leading-relaxed text-white/90 drop-shadow-sm">
                    Advanced Electrical &amp; Electronic Testing Solutions for a Smarter Tomorrow
                  </p>

                  {/* 4 Trust Badges */}
                  <div className="mt-6 flex flex-wrap gap-x-5">
                    {trustBadges.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-center gap-2 drop-shadow-sm">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0050FF]/30 border border-[#00D4FF]/40 text-[#00D4FF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[12px] font-semibold tracking-wide text-white/95">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Stats Card */}
                  <div className="mt-7 max-w-[460px] rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-md">
                    <div className="grid grid-cols-3 divide-x divide-slate-200 text-center">
                      <div className="flex items-center justify-center gap-2 px-1">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0050FF]">
                          <Award className="h-4 w-4" />
                        </span>
                        <div className="text-left">
                          <div className="font-display text-[22px] font-black text-[#0050FF] leading-none">25+</div>
                          <div className="text-[11px] font-bold text-slate-600 leading-tight">
                            Years<br />Excellence
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 px-1">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0050FF]">
                          <Users className="h-4 w-4" />
                        </span>
                        <div className="text-left">
                          <div className="font-display text-[22px] font-black text-[#0050FF] leading-none">1000+</div>
                          <div className="text-[11px] font-bold text-slate-600 leading-tight">
                            Happy<br />Clients
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 px-1">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0050FF]">
                          <Layers className="h-4 w-4" />
                        </span>
                        <div className="text-left">
                          <div className="font-display text-[22px] font-black text-[#0050FF] leading-none">50+</div>
                          <div className="text-[11px] font-bold text-slate-600 leading-tight">
                            Products
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* ──────────────── DEDICATED MOBILE HERO (lg:hidden) ──────────────── */}
              <div className="block lg:hidden relative w-full bg-white">
                <img
                  src="/assets/hero-mobile-slide1-hd.png"
                  alt="Shylendra Electronics — Test. Measure. Innovate."
                  className="w-full h-auto block select-none pointer-events-none"
                  loading="eager"
                  fetchPriority="high"
                />

                {/* Interactive Clickable Explore Brands Button Overlay */}
                <Link
                  to="/brands"
                  className="absolute left-[5.5%] top-[43.5%] w-[44%] h-[6.5%] rounded-full cursor-pointer z-20 focus:outline-none active:scale-95 transition-transform"
                  aria-label="Explore Brands"
                />
              </div>

            </div>

            {/* ════════════════ SLIDE 2 (LIGHT THEME — SOLUTION EVALUATORS) ════════════════ */}
            <div className="relative min-w-full w-full shrink-0 flex items-start lg:items-center bg-gradient-to-b from-white via-[#F0F5FF] to-[#E2EDFF] overflow-hidden">
              
              {/* Desktop Background (lg:block) */}
              <div className="hidden lg:block absolute inset-0 z-0 select-none pointer-events-none">
                <img
                  src={heroSlide2}
                  alt="Shylendra Electronics Solution Evaluators"
                  className="h-full w-full object-cover object-right xl:object-center"
                  loading="lazy"
                />
              </div>

              {/* Desktop Content (lg:block) */}
              <div className="hidden lg:block container-page relative z-10 py-20">
                <div className="max-w-[620px]">
                  {/* Red Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-2 rounded-[5px] bg-[#E82027] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-wide text-white shadow-[0_4px_12px_rgba(232,32,39,0.3)]">
                      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                      Solution Evaluators
                    </span>
                  </div>

                  {/* Main Heading */}
                  <h2 className="font-display font-extrabold text-[#061D46] text-[52px] lg:text-[60px] leading-[1.08] tracking-tight">
                    <span className="block">We Know What You</span>
                    <span className="block mt-0.5">Need To Keep Your</span>
                    <span className="block mt-1 text-[#0050FF]">Systems In Check</span>
                  </h2>

                  {/* Sub-headline */}
                  <p className="mt-5 max-w-[480px] text-[15.5px] font-medium leading-relaxed text-[#2D3748]">
                    We provide comprehensive electrical equipment testing and manufacturing solutions to equip you with quality electrical instruments.
                  </p>

                  {/* Action Button */}
                  <div className="mt-7 flex items-center gap-4">
                    <Link
                      to="/contact"
                      className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-[8px] bg-[#E82027] hover:bg-[#C91820] px-7 text-[13.5px] font-bold text-white shadow-[0_8px_24px_rgba(232,32,39,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(232,32,39,0.5)] active:translate-y-0 cursor-pointer"
                    >
                      Enquire Now
                      <ChevronRight className="h-4 w-4 stroke-[3] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Dot Grid Pattern Accent */}
                  <div className="mt-8 flex gap-2 opacity-40 select-none pointer-events-none" aria-hidden="true">
                    <div className="grid grid-cols-6 gap-1.5">
                      {Array.from({ length: 18 }).map((_, i) => (
                        <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#0050FF]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>


              {/* ──────────────── DEDICATED MOBILE SLIDE 2 (lg:hidden) ──────────────── */}
              <div className="block lg:hidden relative w-full pt-2 pb-5 px-3.5 xs:px-4">
                
                {/* Decorative Fluid Blue Waves & Glowing Ambience with Ambient Animation */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                  <div className="absolute -top-10 right-0 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
                  <div className="absolute bottom-4 -left-10 h-60 w-60 rounded-full bg-sky-400/20 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
                  <div className="absolute inset-0 bg-[radial-gradient(#0050FF_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.035]" />
                </div>

                <div className="relative z-10 max-w-[440px] mx-auto">
                  {/* Red Badge with pulsing indicator */}
                  <div className="mb-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E82027] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_3px_10px_rgba(232,32,39,0.3)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                      Solution Evaluators
                    </span>
                  </div>

                  {/* Main Heading */}
                  <h2 className="font-display font-black text-[#061D46] text-[25px] xs:text-[29px] leading-[1.05] tracking-tight">
                    <span className="block">We Know What You</span>
                    <span className="block mt-0.5">Need To Keep Your</span>
                    <span className="block mt-0.5 text-[#0050FF]">Systems In Check</span>
                  </h2>

                  {/* Sub-headline */}
                  <p className="mt-1.5 text-[11.5px] xs:text-[12.5px] font-medium leading-snug text-slate-700">
                    We provide comprehensive electrical equipment testing and manufacturing solutions to equip you with quality electrical instruments.
                  </p>

                  {/* Large Product Showcase with Full Blue Fluid Waves */}
                  <div className="my-2.5 relative w-full overflow-hidden rounded-2xl border border-blue-200/80 bg-white/95 p-2 shadow-[0_12px_30px_rgba(0,80,255,0.12)] backdrop-blur-md">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/40 via-white to-sky-50/30 pointer-events-none" />
                    <img
                      src={heroSlide2}
                      alt="ISA TDX 5000 Testing Instrument with Fluid Blue Waves"
                      className="relative z-10 w-full h-[215px] xs:h-[245px] object-cover object-[78%_center] rounded-xl"
                      loading="lazy"
                    />
                  </div>

                  {/* 3 Quick Benefit Tags on Mobile */}
                  <div className="mb-2.5 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 text-[9.5px] font-bold text-[#0050FF]">
                      ✓ High Precision Diagnostics
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 text-[9.5px] font-bold text-[#0050FF]">
                      ✓ Field-Ready Equipment
                    </span>
                  </div>

                  {/* Action Button */}
                  <div className="flex items-center">
                    <Link
                      to="/contact"
                      className="group inline-flex h-10 xs:h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#E82027] hover:bg-[#C91820] px-6 text-[12px] xs:text-[13px] font-bold text-white shadow-[0_6px_18px_rgba(232,32,39,0.35)] transition-all active:scale-95 cursor-pointer"
                    >
                      Enquire Now
                      <ChevronRight className="h-4 w-4 stroke-[3] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Floating Compact Quick Stats Bar */}
                  <div className="mt-3 rounded-xl border border-slate-200/80 bg-white/90 p-2.5 shadow-sm backdrop-blur-sm">
                    <div className="grid grid-cols-3 divide-x divide-slate-200 text-center">
                      <div className="px-1">
                        <div className="font-display font-black text-[#0050FF] text-[15px] leading-tight">25+</div>
                        <div className="text-[9.5px] font-bold text-slate-600">Years Exp.</div>
                      </div>
                      <div className="px-1">
                        <div className="font-display font-black text-[#0050FF] text-[15px] leading-tight">1000+</div>
                        <div className="text-[9.5px] font-bold text-slate-600">Clients</div>
                      </div>
                      <div className="px-1">
                        <div className="font-display font-black text-[#0050FF] text-[15px] leading-tight">50+</div>
                        <div className="text-[9.5px] font-bold text-slate-600">Products</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* ════════════════ SLIDE 3 (UNIQUE HIGH-TECH INDUSTRIAL CYBER THEME — MULTIFUNCTION TESTER) ════════════════ */}
            <div className="relative min-w-full w-full shrink-0 flex items-center bg-[#051124] overflow-hidden">
              {/* Unique High-Tech Layered Background Elements */}
              <div className="absolute inset-0 z-0 select-none pointer-events-none">
                {/* Deep Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#06152B] via-[#091E3D] to-[#030914]" />
                
                {/* Luminous Golden-Amber Halo behind the Instrument */}
                <div className="absolute right-0 lg:right-16 top-1/2 -translate-y-1/2 h-[340px] sm:h-[520px] w-[340px] sm:w-[520px] rounded-full bg-amber-500/20 blur-[90px] sm:blur-[110px]" />
                <div className="absolute right-1/4 top-1/3 h-[240px] sm:h-[380px] w-[240px] sm:w-[380px] rounded-full bg-yellow-400/15 blur-[70px] sm:blur-[90px]" />
                
                {/* Electric Blue Tech Accent Glow on Left */}
                <div className="absolute -left-20 -top-20 h-[320px] sm:h-[480px] w-[320px] sm:w-[480px] rounded-full bg-[#0050FF]/25 blur-[90px] sm:blur-[120px]" />
                
                {/* Cyber Geometric Precision Rings */}
                <div className="absolute right-8 lg:right-28 top-1/2 -translate-y-1/2 h-[320px] sm:h-[480px] w-[320px] sm:w-[480px] rounded-full border border-amber-400/20 border-dashed" />
                <div className="absolute right-16 lg:right-36 top-1/2 -translate-y-1/2 h-[260px] sm:h-[380px] w-[260px] sm:w-[380px] rounded-full border border-blue-400/15" />
                
                {/* Tech Dot Matrix Grid Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] opacity-35" />
              </div>

              {/* Slide 3 Content */}
              <div className="container-page relative z-10 py-8 pb-16 sm:py-12 sm:pb-18 lg:py-16">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12">

                  {/* Left Column: Text & Features */}
                  <div className="max-w-[560px] lg:max-w-[600px] flex-1">

                    {/* Glowing Red Badge */}
                    <div className="mb-3 sm:mb-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/15 px-3 sm:px-4 py-1 sm:py-1.5 text-[10.5px] sm:text-[12px] font-bold uppercase tracking-wider text-[#FF5B65] shadow-[0_0_20px_rgba(232,32,39,0.35)] backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-[#E82027] animate-pulse" />
                        Multifunction Tester for Plant Maintenance
                      </span>
                    </div>

                    {/* Main Headline */}
                    <h2 className="font-display font-extrabold text-white text-[28px] xs:text-[34px] sm:text-[44px] md:text-[52px] lg:text-[60px] leading-[1.08] tracking-tight">
                      <span className="block text-white">Innovative</span>
                      <span className="block mt-0.5 text-white">Features For</span>
                      <span className="block mt-1 bg-gradient-to-r from-[#FFD200] via-[#FFA726] to-[#00D4FF] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(255,210,0,0.3)]">
                        Smarter Testing
                      </span>
                    </h2>

                    {/* Description Paragraph */}
                    <p className="mt-3 sm:mt-4 max-w-[500px] text-[13px] xs:text-[14px] sm:text-[15.5px] font-medium leading-relaxed text-slate-300">
                      WHY use 8 different instruments for plant maintenance, When ONE instrument can do the job &amp; maintain records. TRY MULTI FUNCTION TESTER… NOW.
                    </p>

                    {/* Mobile-Only Hero Product Presentation */}
                    <div className="my-4 sm:my-5 flex justify-center lg:hidden">
                      <div className="relative flex flex-col items-center select-none w-full max-w-[340px]">
                        <img
                          src={heroMultitesterTransparent}
                          alt="Multifunction Tester for Plant Maintenance — CA 6163"
                          className="relative z-10 mx-auto h-[145px] xs:h-[175px] sm:h-[210px] w-auto max-w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
                          loading="lazy"
                        />
                        <div className="mt-[-10px] h-3.5 w-3/4 rounded-full bg-amber-500/35 blur-md" />
                      </div>
                    </div>

                    {/* 4 Glassmorphism Feature Badges Row */}
                    <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3">
                      {/* Badge 1: Multi-Test */}
                      <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-2 sm:px-3.5 sm:py-2.5 backdrop-blur-md shadow-sm transition hover:border-amber-400/50 hover:bg-white/[0.13]">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
                          <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.3]" />
                        </div>
                        <span className="text-[11px] sm:text-[12px] font-bold text-white truncate">Multi-Test</span>
                      </div>

                      {/* Badge 2: Auto Recording */}
                      <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-2 sm:px-3.5 sm:py-2.5 backdrop-blur-md shadow-sm transition hover:border-amber-400/50 hover:bg-white/[0.13]">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
                          <Cpu className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.3]" />
                        </div>
                        <span className="text-[11px] sm:text-[12px] font-bold text-white truncate">Auto Record</span>
                      </div>

                      {/* Badge 3: High Precision */}
                      <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-2 sm:px-3.5 sm:py-2.5 backdrop-blur-md shadow-sm transition hover:border-amber-400/50 hover:bg-white/[0.13]">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
                          <Target className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.3]" />
                        </div>
                        <span className="text-[11px] sm:text-[12px] font-bold text-white truncate">Precision</span>
                      </div>

                      {/* Badge 4: User Friendly */}
                      <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-2 sm:px-3.5 sm:py-2.5 backdrop-blur-md shadow-sm transition hover:border-amber-400/50 hover:bg-white/[0.13]">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
                          <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.3]" />
                        </div>
                        <span className="text-[11px] sm:text-[12px] font-bold text-white truncate">User Friendly</span>
                      </div>
                    </div>

                    {/* Action Button: Explore Features */}
                    <div className="mt-5 sm:mt-7 flex items-center gap-4">
                      <Link
                        to="/industries/plant-maintenance"
                        className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2.5 rounded-[8px] bg-gradient-to-r from-[#0050FF] to-[#0070FF] hover:from-[#0040D0] hover:to-[#005CE6] px-6 sm:px-7 text-[12.5px] sm:text-[13.5px] font-bold text-white shadow-[0_8px_24px_rgba(0,80,255,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,80,255,0.6)] active:translate-y-0"
                      >
                        Explore Features
                        <ChevronRight className="h-4 w-4 stroke-[3] transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>

                  </div>

                  {/* Desktop Right Column: High-Impact Floating Instrument Presentation */}
                  <div className="hidden lg:flex flex-1 justify-end lg:pr-4 xl:pr-8">
                    <div className="relative flex flex-col items-center select-none">
                      <img
                        src={heroMultitesterTransparent}
                        alt="Multifunction Tester for Plant Maintenance — CA 6163"
                        className="relative z-10 w-full max-w-[360px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[560px] xl:max-w-[620px] h-[320px] sm:h-[400px] md:h-[460px] lg:h-[520px] xl:h-[560px] object-contain object-right drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                      {/* Realistic Amber Floor Glow */}
                      <div className="mt-[-20px] sm:mt-[-24px] w-[85%] h-[28px] sm:h-[32px] rounded-[100%] bg-amber-500/30 blur-[20px]" />
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* ════════════════ SLIDER CONTROLS (ARROWS & PAGINATION PILLS) ════════════════ */}
          {/* Left Arrow Button */}
          <button
            type="button"
            aria-label="Previous Slide"
            onClick={goToPrev}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md transition-all hover:bg-black/50 hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5]" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            aria-label="Next Slide"
            onClick={goToNext}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md transition-all hover:bg-black/50 hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5]" />
          </button>

          {/* Bottom Pagination Dots / Pills */}
          <div className="absolute bottom-2 sm:bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2 sm:gap-2.5">
            <button
              type="button"
              aria-label="Go to slide 1"
              onClick={() => setCurrentSlide(0)}
              className={`h-2 sm:h-2.5 transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === 0
                  ? "w-7 sm:w-8 bg-[#F1A80A] shadow-[0_0_10px_rgba(241,168,10,0.6)]"
                  : "w-3 sm:w-3.5 bg-slate-400/60 hover:bg-slate-300"
              }`}
            />
            <button
              type="button"
              aria-label="Go to slide 2"
              onClick={() => setCurrentSlide(1)}
              className={`h-2 sm:h-2.5 transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === 1
                  ? "w-7 sm:w-8 bg-[#0050FF] shadow-[0_0_10px_rgba(0,80,255,0.6)]"
                  : "w-3 sm:w-3.5 bg-slate-400/60 hover:bg-slate-300"
              }`}
            />
            <button
              type="button"
              aria-label="Go to slide 3"
              onClick={() => setCurrentSlide(2)}
              className={`h-2 sm:h-2.5 transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === 2
                  ? "w-7 sm:w-8 bg-[#0050FF] shadow-[0_0_10px_rgba(0,80,255,0.6)]"
                  : "w-3 sm:w-3.5 bg-slate-400/60 hover:bg-slate-300"
              }`}
            />
          </div>

        </div>
    </section>
  );
}



/* ------------------------------ about preview ------------------------------ */

function AboutPreview() {
  const points = [
    "Established in 1995",
    "ISO 9001:2015 certified business house",
    "Design, manufacturing, supply, installation & commissioning",
    "Reliable testing solutions for critical industries",
  ];
  return (
    <section className="py-12 sm:py-16 md:py-24 overflow-hidden">
      <div className="container-page grid gap-8 sm:gap-10 lg:gap-12 lg:grid-cols-2 lg:items-center min-w-0">
        <div className="relative min-w-0 w-full overflow-hidden">
          <div className="absolute -inset-4 rounded-3xl bg-[image:var(--gradient-hero)] opacity-10 blur-2xl pointer-events-none" />
          <AboutImageSlider />
        </div>
        <div className="min-w-0 w-full">
          <SectionHeading
            eyebrow="Company Introduction"
            title="About Shylendra Electronics"
          />
          <div className="mt-4 space-y-3.5 text-[13.5px] sm:text-base leading-relaxed text-muted-foreground">
            <p>
              Shylendra Electronics was established in 1995 by professionals with extensive experience in manufacturing and project management.
            </p>
            <p>
              In 1995 as a business house providing comprehensive solutions for designing, manufacturing, supplying, installing, and commissioning of Electrical &amp; Electronics testing equipment &amp; systems.
            </p>
          </div>
          <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-col sm:gap-0 sm:space-y-3">
            {points.map((p) => (
              <div
                key={p}
                className="flex items-start gap-2 sm:gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 sm:border-0 sm:bg-transparent sm:p-0 text-[11px] xs:text-[12px] sm:text-sm text-foreground shadow-2xs sm:shadow-none"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-electric" />
                <span className="leading-snug break-words font-medium">{p}</span>
              </div>
            ))}
          </div>
          <Link
            to="/about"
            className="mt-6 sm:mt-8 inline-flex items-center gap-2 rounded-md bg-navy px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-navy-deep shadow-xs"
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
  tag: string;
  features: string[];
  isNew?: boolean;
  price?: string;
};

const featuredProducts: FeaturedProduct[] = [
  {
    name: "Relay Test Kit DRTS64",
    category: "Relay Testing Equipment",
    tag: "6I + 4V Generator",
    img: drts64,
    price: "Contact for OEM Price",
    features: [
      "6 Current and 4 Voltage generators plus 1 battery simulator outputs",
      "Current outputs: 6 x 32 A, 3 x 64 A, 1 x 128 A",
      "Voltage outputs: 4 x 300 V at 100 VA.",
      "Testing all relay technologies: electromechanical, solid state, numerical and IEC61850.",
      "Internal GPS and IRIG-B interface for end-to-end tests",
      "Complete library of relays from the major manufacturers",
    ],
  },
  {
    name: "Power Quality Analyzer CA 8345",
    category: "Power Quality Analyzer",
    tag: "Class A IEC 61000",
    img: ca8345,
    price: "Contact for OEM Price",
    features: [
      "Full compliance with IEC 61000-4-30 Class A Ed 3, with 4 voltage and 4 current input.",
      "Voltage ranges up to 1000V AC/DC.",
      "Current measurement will be more than 5000A using clamp.",
      "Transient, recording, alarm, true inrush and complete power analysis.",
      "Electrical network monitoring with setting of alarms",
    ],
  },
  {
    name: "Thermal Imager CA 1950",
    category: "Thermal Imaging Camera",
    tag: "Focus-Free 38°×28°",
    img: ca1950,
    price: "Contact for OEM Price",
    features: [
      "thermal audits fault detection: thermal bridges, seepage, presence of humidity",
      "electrical maintenance: detection of faulty contacts, unbalance, etc.",
      "mechanical maintenance: detection of wear points, motor overheating, lubrication problems, etc.",
      "display on a wide 2.8-inch screen with automatic brightness adjustment the field of view (38°x28°) is focus-free, which means that the image remains sharp whatever the distance",
    ],
  },
  {
    name: "Third Rail Voltage Detector",
    category: "Railway & Metro Safety",
    tag: "DC 750V / 1500V",
    img: thirdRailDetector,
    price: "Contact for OEM Price",
    features: [
      "Non-contact and contact voltage detection for traction rails",
      "Engineered specifically for 750V and 1500V DC third rail systems",
      "Integrated self-test with loud audible and dual-LED visual alert",
      "Complies with European railway safety norm EN 61243-3",
      "High-dielectric telescopic insulating rod included",
    ],
  },
  {
    name: "Automatic Tan Delta Test Kit",
    category: "High Voltage Insulation Testing",
    tag: "12 kV HV Source",
    img: tanDeltaKit,
    price: "Contact for OEM Price",
    features: [
      "Automatic capacitance and dielectric dissipation factor (tan δ) tester",
      "Integrated 12 kV high-voltage precision test source",
      "Dielectric loss testing for power transformers, bushings & cables",
      "Advanced digital interference suppression for live substations",
      "Automated testing sequences with full PC reporting suite",
    ],
  },
  {
    name: "Secondary Relay Injection Kit",
    category: "Protection Relay Testing",
    tag: "Precision Injection",
    img: pRelayKit,
    price: "Contact for OEM Price",
    features: [
      "Multi-phase current and voltage secondary injection test set",
      "High precision electronic timer with millisecond resolution",
      "Overcurrent, directional, differential and distance relay testing",
      "Rugged flight-case housing built for harsh substation yards",
      "Comprehensive test template library for leading relay makes",
    ],
  },
];

function FeaturedProducts() {
  const { products } = useProducts();

  const displayList = useMemo(() => {
    const featured = products.filter((p) => p.featured);
    if (featured.length > 0) {
      return featured.slice(0, 9).map((p) => ({
        name: p.name,
        category: p.category,
        tag: p.brand || "Precision Instrument",
        img: p.image || "/assets/product-placeholder.png",
        price: "Contact for OEM Price",
        features: p.features || [],
      }));
    }
    return featuredProducts;
  }, [products]);

  return (
    <section className="relative bg-slate-50/80 py-8 sm:py-16 md:py-24 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0050FF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

      <div className="container-page relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50/80 px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#E82027] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#E82027]" />
            Industrial Product Line
          </span>
          <h2 className="mt-2.5 sm:mt-3 font-display text-2xl font-extrabold text-[#061A30] sm:text-4xl lg:text-[42px] tracking-tight">
            Featured Testing &amp; Measurement Products
          </h2>
          <p className="mt-2.5 sm:mt-4 text-xs sm:text-base leading-relaxed text-slate-600 font-medium">
            Explore our curated showcase of high-precision electrical and electronic testing instruments
            engineered for safety, reliability, and extreme industrial environments.
          </p>
          <div className="mx-auto mt-4 sm:mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#E82027] to-[#0050FF]" />
        </div>

        {/* 3x3 Card Grid */}
        <div className="mt-8 sm:mt-14 grid gap-5 sm:gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {displayList.map((p, i) => (
            <FeaturedProductCard key={p.name} p={p} index={i} />
          ))}
        </div>

        <div className="mt-8 sm:mt-14 text-center">
          <Link
            to="/brands"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#061A30] hover:bg-[#0050FF] px-7 py-3 text-xs font-black uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Explore Authorized Brands</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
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
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <article
        ref={ref}
        className={`fp-card ${inView ? "in-view" : ""} group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white shadow-[0_4px_24px_rgba(6,26,48,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#0050FF]/40 hover:shadow-[0_20px_48px_rgba(0,80,255,0.16)]`}
        style={{ animationDelay: `${index * 80}ms` }}
      >
        {/* Top Animated Gradient Accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E82027] via-[#0050FF] to-[#E82027] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

        {/* Product Image Area */}
        <div className="relative flex h-48 sm:h-60 items-center justify-center p-4 sm:p-6 bg-white overflow-hidden">
          {/* Top Badges */}
          <span className="absolute left-3.5 top-3.5 sm:left-4 sm:top-4 rounded-full bg-[#061A30] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-white shadow-sm flex items-center gap-1.5 z-10">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
            NEW
          </span>

          <span className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 rounded-full border border-blue-200/80 bg-blue-50/90 px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wide text-[#0050FF] shadow-2xs z-10">
            {p.tag}
          </span>

          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            className="max-h-36 sm:max-h-44 w-auto object-contain p-2 transition-transform duration-500 group-hover:scale-110 mix-blend-multiply z-0"
          />
        </div>

        {/* Product Details Area */}
        <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-4 sm:p-7 bg-white">
          <div>
            <p className="text-[10.5px] sm:text-[11px] font-black uppercase tracking-wider text-[#E82027]">
              {p.category}
            </p>
            <h3 className="mt-1 font-display text-base sm:text-[19px] font-black text-[#061A30] group-hover:text-[#0050FF] transition-colors leading-snug">
              {p.name}
            </h3>

            <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-col sm:gap-0 sm:space-y-2">
              {(p.features || []).slice(0, 4).map((f, fi) => (
                <div
                  key={`${f}-${fi}`}
                  className="flex items-start gap-1.5 sm:gap-2.5 rounded-lg border border-slate-100 bg-slate-50/80 p-2 sm:border-0 sm:bg-transparent sm:p-0 text-[10.5px] sm:text-[12.5px] leading-snug text-slate-700 font-medium"
                >
                  <CheckCircle2 className="fp-check mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0050FF]" />
                  <span className="break-words">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 sm:mt-6 flex items-center gap-2.5 pt-3 sm:pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#061A30] hover:bg-[#0050FF] px-4 py-2 sm:py-2.5 text-center text-xs font-black uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </article>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={p.name}
        productCategory={p.category}
        price={p.price}
      />
    </>
  );
}

/* -------------------------------- brands -------------------------------- */

function Brands() {
  const loop = [...brands, ...brands];
  return (
    <section className="overflow-hidden py-10 sm:py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Partner Brands"
          title="Authorized Channel Partners & Trusted Brands"
          description="We represent premium global instrumentation brands across power, electronics, safety and process industries."
        />
      </div>
      <div className="relative mt-8 sm:mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex gap-4 sm:gap-6 motion-safe:animate-[marquee_28s_linear_infinite]">
          {loop.map((b, i) => (
            <div
              key={`${b}-${i}`}
              className="grid h-20 sm:h-24 w-40 sm:w-52 shrink-0 place-items-center rounded-xl border border-border bg-card font-display text-sm sm:text-base font-semibold tracking-wide text-muted-foreground transition hover:border-electric/50 hover:text-navy-deep"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 sm:mt-8 text-center">
        <Link
          to="/brands"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-electric hover:text-navy-deep"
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
    <section className="bg-secondary/60 py-8 sm:py-16 md:py-24">
      <div className="container-page grid gap-6 sm:gap-10 lg:grid-cols-2 lg:items-center">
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
            description="Watch how our instruments and application engineers deliver measurable outcomes across power, railways and lab environments — then get in touch for a demonstration tailored to your requirement."
          />
          <div className="mt-5 sm:mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-navy-deep hover:border-electric shadow-sm hover:shadow"
            >
              Request a Demo <ArrowRight className="h-4 w-4" />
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
    <section className="py-10 sm:py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Case Studies"
          title="Solutions Delivered Across Critical Industries"
          description="A snapshot of engineered outcomes from projects across power, transportation and academia."
        />
        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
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
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <h3 className="font-display text-base sm:text-lg font-semibold text-navy-deep">{c.title}</h3>
                <dl className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                  <div>
                    <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-electric">Challenge</dt>
                    <dd className="text-muted-foreground">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-electric">Solution</dt>
                    <dd className="text-muted-foreground">{c.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-electric">Result</dt>
                    <dd className="text-muted-foreground">{c.result}</dd>
                  </div>
                </dl>
                <Link
                  to="/projects"
                  className="mt-2 sm:mt-3 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-deep hover:text-electric"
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
    <section className="py-6 sm:py-10 pb-8 sm:pb-16">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[image:var(--gradient-hero)] p-6 sm:p-10 text-white shadow-elegant md:p-14">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative flex flex-col items-start gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 sm:mb-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Talk to an expert
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold">
                Need a Reliable Testing Solution for Your Industry?
              </h2>
              <p className="mt-2 sm:mt-3 text-xs sm:text-base text-white/80">
                Connect with our technical team for product selection, demonstration, quotation and
                engineering consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
              >
                Request Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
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
    const payload = {
      name: data.name.trim(),
      company: data.company || "",
      email: data.email.trim(),
      phone: data.phone || "",
      service_or_product: `${data.industry || "General Industry"} — ${data.requirement || "Enquiry"}`,
      message: data.message.trim(),
      source_url: typeof window !== "undefined" ? window.location.href : "/",
    };

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    try {
      const existing = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
      existing.unshift({
        id: Date.now(),
        ...payload,
        status: "new",
        created_at: new Date().toISOString(),
      });
      localStorage.setItem("client_inquiries", JSON.stringify(existing));
      window.dispatchEvent(new Event("shylendra_inquiries_changed"));
    } catch {}

    toast.success("Thanks! Our team will get back to you within one working day.");
    form.reset();
    setSubmitting(false);
  };

  return (
    <section id="enquiry-form" className="bg-secondary/60 py-8 sm:py-16 md:py-24">
      <div className="container-page grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Enquiry"
            title="Send Us Your Requirement"
            description="Share a few details and our application engineers will respond with a tailored recommendation and quotation."
          />
          <div className="mt-6 sm:mt-8 space-y-3.5 text-sm">
          {/* Landline & Mobile/WhatsApp side-by-side in 2 columns */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-start gap-2.5 sm:gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3 sm:p-3.5 shadow-2xs">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-[#E82027]">
                <PhoneCall className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-deep text-xs sm:text-sm truncate">Landline</p>
                <a href="tel:+918026633195" className="block text-[11px] sm:text-xs text-muted-foreground hover:text-electric truncate mt-0.5">
                  +91-80-26633195
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3 sm:p-3.5 shadow-2xs">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-[#E82027]">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-deep text-xs sm:text-sm truncate">Mobile</p>
                <a href="tel:+919845186114" className="block text-[11px] sm:text-xs text-muted-foreground hover:text-electric truncate mt-0.5">
                  +91 98451 86114
                </a>
                <a
                  href="https://wa.me/919845186114"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3 sm:p-3.5 shadow-2xs">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-[#E82027]">
              <Mail className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-navy-deep text-xs sm:text-sm">Email</p>
              <a href="mailto:info@shylendraelectronics.in" className="text-xs sm:text-sm text-muted-foreground hover:text-electric break-all">
                info@shylendraelectronics.in
              </a>
            </div>
          </div>

          {/* Head Office */}
          <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3 sm:p-3.5 shadow-2xs">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-[#E82027]">
              <Building2 className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-navy-deep text-xs sm:text-sm">Head Office</p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
                3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India
              </p>
            </div>
          </div>
        </div>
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
 placeholder="Tell us about your application, quantities, timelines..."
 className="w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/25"
 />
 </div>
 <button
 type="submit"
 disabled={submitting}
 className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-deep shadow-elegant transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
 >
 {submitting ?"Sending..." : (<>Submit Enquiry <ArrowRight className="h-4 w-4" /></>)}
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
 <option value="" disabled>Select...</option>
 {options.map((o) => (
 <option key={o} value={o}>{o}</option>
 ))}
 </select>
 </div>
 );
}
