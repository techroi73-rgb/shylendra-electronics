import { useEffect, useRef, useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import insulationTester1kv from"../assets/product-insulation-tester-1kv.png";
import earthTester from"../assets/product-earth-tester.png";
import powerQualityAnalyser from"../assets/product-power-quality-analyser.png";

export const Route = createFileRoute("/industries/power-sector/distribution")({
 head: () => ({
 meta: [
 { title:"Distribution Testing Instruments — Shylendra Electronics" },
 {
 name:"description",
 content:
"Advanced testing and measurement solutions for power distribution networks — insulation, earthing, safety verification and preventive maintenance.",
 },
 { property:"og:title", content:"Distribution — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Premium instruments for power distribution: insulation testing, earthing analysis and safety verification.",
 },
 ],
 }),
 component: DistributionPage,
});

type Product = {
 name: string;
 category: string;
 img: string;
 features: string[];
};

const products: Product[] = [
 {
 name:"Insulation Tester 1kV",
 category:"Power Sector / Distribution",
 img: insulationTester1kv,
 features: [
"Insulation measurement in manual, locked or programmed-duration mode with timer",
"CA 6528 indicates results instantly; screen turns red if threshold is overrun",
"Voltage range: 0 to 700 VAC/DC",
"Insulation measurement up to 11 GΩ",
"Automatic voltage detection",
"Compliant with IEC 61557-1-2-4-10",
"Suitable for safe and accurate insulation testing in distribution systems",
 ],
 },
 {
 name:"Earth Tester",
 category:"Power Sector / Distribution",
 img: earthTester,
 features: [
"Measurement range from 0.001 Ω up to 100 kΩ",
"Auto soil-resistivity calculation using Wenner or Schlumberger methods",
"Adjustable measurement frequency between 41 Hz and 512 Hz",
"Supports 3P and 4P measurements",
"5-in-1: Earth, Selective Earth, Resistivity, Coupling and Continuity",
"Suitable for earthing system analysis and distribution network safety checks",
 ],
 },
 {
  name: "Power Quality Analyser",
  category: "Power Sector / Distribution",
  img: powerQualityAnalyser,
  features: [
    "Full compliance with IEC 61000-4-30 Class A Ed 3, with 4 voltage and 4 current input.",
    "Voltage ranges up to 1000V AC/DC.",
    "Current measurement will be more than 5000A using clamp.",
    "Transient, recording, alarm, true inrush and complete power analysis.",
    "Electrical network monitoring with setting of alarms",
  ],
 },
];

function DistributionPage() {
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
 <span className="text-white">Distribution</span>
 </nav>
 <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
 Power Sector / Distribution
 </p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Distribution
 </h1>
 <div className="mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
 <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
 Shylendra Electronics supports the power distribution sector with advanced
 testing and measurement solutions to ensure safe, reliable and efficient
 operation of electrical distribution systems. These products help in
 insulation testing, earthing analysis, safety verification and preventive
 maintenance for distribution infrastructure.
 </p>
 </div>
 </section>

  {/* Intro text block */}
  <section className="bg-white py-10 md:py-12">
   <div className="container-page">
    <p className="max-w-4xl text-base leading-relaxed text-slate-600 md:text-[17px]">
     Power distribution is an important cluster of industries that include the production of machinery, electric lines and transformers as well as line management systems (such as "smart-grid" technology) that improve efficiency. For providing power to massive infrastructure, streamlined and efficient power distribution is necessary. For enhancing the efficiency of power distribution, we have effective power efficiency solutions and equipment.
    </p>
   </div>
  </section>

 {/* Products */}

 {/* CTA */}
 <section className="bg-[#061A30] py-16 text-white">
 <div className="container-page flex flex-col items-center gap-6 text-center">
 <h2 className="font-display text-2xl font-bold md:text-3xl">
 Need help selecting the right distribution testing product?
 </h2>
 <p className="max-w-2xl text-white/80">
 Our engineers will help you shortlist the ideal instrument for your
 distribution network requirement.
 </p>
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md bg-[#E71920] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B01218]"
 >
 Talk to an Expert <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </section>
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
 className={`ds-card ${inView ?"in-view" :""} group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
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
 <CheckCircle2 className="ds-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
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
 @keyframes dsFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes dsCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .ds-card.in-view { animation: dsFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .ds-card:hover .ds-check { animation: dsCheckPulse 0.9s ease-in-out infinite; }
 `}</style>
 </article>
 );
}
