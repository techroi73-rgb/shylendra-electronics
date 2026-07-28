import { useEffect, useRef, useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import cbKit from"../assets/product-circuit-breaker-kit.png";
import tanDelta from"../assets/product-tan-delta-kit.png";
import relayKit from"../assets/product-relay-testing-kit.png";
import dcMicroOhmmeter from"../assets/product-dc-micro-ohmmeter.png";
import windingResistance from"../assets/product-winding-resistance.png";
import irTester15kv from"../assets/product-ir-tester-15kv.png";

export const Route = createFileRoute("/industries/power-sector/generating-plant")({
 head: () => ({
 meta: [
 { title:"Generating Plant Testing Instruments — Shylendra Electronics" },
 {
 name:"description",
 content:
"High-accuracy testing kits and measuring instruments for power plant transformers, generators, breakers and rotating machines.",
 },
 { property:"og:title", content:"Generating Plant Testing Instruments — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Circuit breaker test kits and precision measuring instruments engineered for generating plant reliability and maintenance.",
 },
 ],
 }),
 component: GeneratingPlantPage,
});

type Product = {
 name: string;
 category: string;
 img: string;
 features: string[];
};

const products: Product[] = [
 {
 name:"Circuit Breaker Test Kit",
 category:"Power Sector / Generating Plant",
 img: cbKit,
 features: [
"ONE single connection setup for all possible circuit breaker tests",
"Up to 6 static & dynamic contact resistance measurements with 200 A DC output each",
"16 or 24 fully user-configurable Main/PIR and auxiliary input contacts",
"Library of standard test plans available with the test set",
"Designed for reliable circuit breaker testing in power plants",
 ],
 },
 {
 name:"Capacitance and Tan Delta Testing Kit",
 category:"Power Sector / Generating Plant",
 img: tanDelta,
 features: [
"Compact and lightweight one-piece fully automatic test unit",
"Output voltage up to 12 kV",
"Variable output frequency from 1 to 500 Hz",
"Compensating reactor for generator and motor testing",
"Local control with large graphical display",
"Suitable for power transformers, generators, and rotating machines",
 ],
 },
 {
 name:"Relay Testing Kit",
 category:"Power Sector / Generating Plant",
 img: relayKit,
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
 name:"DC Micro-Ohmmeter 200A",
 category:"Power Sector / Generating Plant",
 img: dcMicroOhmmeter,
 features: [
"Microprocessor-based true DC micro-ohmmeter",
"Designed for testing EHV circuit-breaker contact resistances",
"Suitable for bushing joints, welding joints and low-resistance measurements",
"Measures resistance from 1 micro-ohm to 5 ohms",
"Selectable true DC test current from 1 A to 200 A",
"Ideal for power plant maintenance and testing",
 ],
 },
 {
 name:"Winding Resistance Test Set",
 category:"Power Sector / Generating Plant",
 img: windingResistance,
 features: [
"Selectable test current from 1 A to 25 A",
"Measures from 1 micro-ohm to 2000 ohms",
"Dual resistance-reading input channels for simultaneous winding measurement",
"Demagnetises transformer after test",
"Built-in 2.5-inch wide thermal printer",
"Suitable for transformer winding resistance testing",
 ],
 },
 {
 name:"Insulation Resistance Tester from 1kV to 15kV",
 category:"Power Sector / Generating Plant",
 img: irTester15kv,
 features: [
"Wide measurement range from 10 kΩ to 30 TΩ",
"Test voltage range from 40 V to 15 kV",
"3 filters to optimise measurement stability",
"Automatic calculation of DAR, PI, DD and ΔR ratios",
"Large backlit LCD with R(t)+U(t), i(t) and i(u) graphs",
"Suitable for insulation testing of power plant equipment",
 ],
 },
];

function GeneratingPlantPage() {
 return (
 <SiteLayout>
 {/* Hero */}
 <section className="relative overflow-hidden bg-[#061A30] text-white">
 <div className="absolute inset-0 bg-grid-pattern opacity-10" />
 <div className="container-page relative py-16 md:py-24">
 <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70">
 <Link to="/" className="hover:text-[#E71920]">Home</Link>
 <span>/</span>
 <Link to="/industries" className="hover:text-[#E71920]">Industry Sectors</Link>
 <span>/</span>
 <Link to="/industries/power-sector" className="hover:text-[#E71920]">Power Sector</Link>
 <span>/</span>
 <span className="text-white">Generating Plant</span>
 </nav>
 <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
 Power Sector / Generating Plant
 </p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Generating Plant Testing Instruments
 </h1>
 <div className="mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
 <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
 For generating an efficient amount of energy from power plants, all power
 transformers, generators, and rotating machines need to be fully operational.
 To keep these systems updated and maintained, they must be checked and tested
 frequently with enhanced precision. Shylendra Electronics provides
 high-accuracy testing kits and measuring instruments to ensure the high
 performance of power plant machines.
 </p>
 </div>
 </section>

  {/* Intro text block */}
  <section className="bg-white py-10 md:py-12">
   <div className="container-page">
    <p className="max-w-4xl text-base leading-relaxed text-slate-600 md:text-[17px]">
     For generating an efficient amount of energy from power plants, all power transformers, generators, and rotating machines need to be fully operational. Therefore in order to keep the systems updated and maintained, they need to be checked and tested frequently and with enhanced precision. For this, we render high accuracy testing kits and measuring instruments and ensure the high performance of power plant machines.
    </p>
   </div>
  </section>

 {/* Products */}
 </SiteLayout>
 );
}

function ProductCard({ p, index }: { p: Product; index: number }) {
 const ref = useRef<HTMLElement | null>(null);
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
 { threshold: 0.2 },
 );
 io.observe(el);
 return () => io.disconnect();
 }, []);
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
 className={`gp-card ${inView ?"in-view" :""} group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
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
 <CheckCircle2 className="gp-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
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
 <style>{`
 @keyframes gpFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes gpCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .gp-card.in-view { animation: gpFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .gp-card:hover .gp-check { animation: gpCheckPulse 0.9s ease-in-out infinite; }
 `}</style>
 </article>
 );
}
