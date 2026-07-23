import { useEffect, useRef, useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import thirdRailVde from"../assets/product-3rd-rail-vde.png";
import multisafeVd from"../assets/product-multisafe-vd.png";

export const Route = createFileRoute("/industries/railways-metro/metro-railways")({
 head: () => ({
 meta: [
 { title:"Metro Railways Testing Instruments — Shylendra Electronics" },
 {
 name:"description",
 content:
"Advanced voltage detection and safety testing tools for high-voltage electrified metro railway systems.",
 },
 { property:"og:title", content:"Metro Railways — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Third rail voltage detectors and safety instruments engineered for metro railway networks.",
 },
 ],
 }),
 component: MetroRailwaysPage,
});

type Product = {
 name: string;
 category: string;
 img: string;
 features: string[];
};

const products: Product[] = [
 {
 name:"3rd Rail Voltage Detector VDE",
 category:"Railways / Metro Railways",
 img: thirdRailVde,
 features: [
"Nominal voltage range 1100 V AC / 1500 V DC with automatic voltage detection",
"Surge voltage strength above 18 kV",
"LED indication with colour coding",
"Magnet support for secure contact",
"Designed for third rail voltage detection in metro railway systems",
"Suitable for high-voltage electrified transit safety testing",
 ],
 },
 {
 name:"Multisafe Voltage Detector",
 category:"Railways / Metro Railways",
 img: multisafeVd,
 features: [
"Nominal voltage range 50 V to 36 kV AC / DC with automatic voltage detection",
"Surge voltage strength above 500 kV",
"LED indication and buzzer function available",
"Suitable for voltage detection in metro railway electrical systems",
"Designed for safe and reliable field testing applications",
 ],
 },
];

function MetroRailwaysPage() {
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
 <Link to="/industries/railways-metro" className="hover:text-[#E71920]">Railways & Metro</Link>
 <span>/</span>
 <span className="text-white">Metro Railways</span>
 </nav>
 <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
 Railways / Metro Railways
 </p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Metro Railways
 </h1>
 <div className="mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
 <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
 Metro Railways require electrical system designs that provide safe,
 reliable and stable power with efficient performance. Shylendra Electronics
 provides advanced voltage detection tools to detect electrical potential
 between the third rail and ground on high-voltage electrified transit
 systems.
 </p>
 </div>
 </section>

 {/* Products */}
 <section className="bg-[#F8FAFC] py-20 md:py-24">
 <div className="container-page">
 <div className="mx-auto max-w-3xl text-center">
 <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
 Featured Instruments
 </p>
 <h2 className="font-display text-3xl font-bold text-[#061A30] md:text-4xl">
 Metro Railways
 </h2>
 <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
 </div>

 <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {products.map((p, i) => (
 <ProductCard key={p.name} p={p} index={i} />
 ))}
 </div>
 </div>
 </section>

 {/* CTA */}
 <section className="bg-[#061A30] py-16 text-white">
 <div className="container-page flex flex-col items-center gap-6 text-center">
 <h2 className="font-display text-2xl font-bold md:text-3xl">
 Need help selecting the right metro railway testing product?
 </h2>
 <p className="max-w-2xl text-white/80">
 Our engineers will help you shortlist the ideal instrument for your metro
 or electrified transit network.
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
 className={`mr-card ${inView ?"in-view" :""} group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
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
 <CheckCircle2 className="mr-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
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
 @keyframes mrFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes mrCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .mr-card.in-view { animation: mrFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .mr-card:hover .mr-check { animation: mrCheckPulse 0.9s ease-in-out infinite; }
 `}</style>
 </article>
 );
}
