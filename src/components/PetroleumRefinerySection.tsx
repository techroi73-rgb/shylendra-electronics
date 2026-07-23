import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from"react";
import { Link } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Factory } from"lucide-react";

import bannerAsset from"../assets/petroleum-refinery-banner.jpg";
import isMultimeterImg from"../assets/product-pr-is-multimeter.png";
import pdTestImg from"../assets/product-pr-pd-test.png";
import explosionDmmImg from"../assets/product-pr-explosion-dmm.png";
import insulationImg from"../assets/product-pr-insulation.png";
import clampImg from"../assets/product-pr-clamp.png";
import thermalImg from"../assets/product-pr-thermal.png";

type Product = {
 id: string;
 title: string;
 image: string;
 category: string;
 brand?: string;
 shortDescription: string;
 features: string[];
 tags?: string[];
 slug: string;
 quoteSubject: string;
 imageAlt: string;
};

type Category = {
 id:"petroleum-refinery";
 name: string;
 label: string;
 description: string;
 products: Product[];
};

export const petroleumRefineryCategories: Category[] = [
 {
 id:"petroleum-refinery",
 name:"Petroleum Refinery",
 label:"PETROLEUM REFINERY",
 description:
"Explore specialized testing, diagnostic and safety equipment for petroleum, refinery, chemical and hazardous industrial applications.",
 products: [
 {
 id:"intrinsically-safe-trms-digital-multimeter",
 title:"Intrinsically Safe TRMS Digital Multimeter",
 image: isMultimeterImg,
 category:"Petroleum Refinery",
 shortDescription:
"ATEX/IEC Ex certified TRMS multimeter engineered for hazardous and explosive industrial areas.",
 features: [
"ATEX / IEC Ex IIC gas group certified",
"TRMS AC and DC acquisition",
"High current resolution",
"Large backlit digital screen",
 ],
 tags: ["ATEX","Hazardous Area"],
 slug:"intrinsically-safe-trms-digital-multimeter",
 quoteSubject:"Intrinsically Safe TRMS Digital Multimeter",
 imageAlt:"Intrinsically safe TRMS digital multimeter",
 },
 {
 id:"partial-discharge-test",
 title:"Partial Discharge Test",
 image: pdTestImg,
 category:"Petroleum Refinery",
 shortDescription:
"Handheld PD analyser with wireless UHF and HFCT sensor support for on-site diagnostics.",
 features: [
"Multiple online PD sensor technologies",
"PRPD & PRPS pattern analysis",
"Waveform and amplitude spectrum analysis",
"Wireless UHF and HFCT sensor connection",
 ],
 tags: ["Handheld","Wireless"],
 slug:"partial-discharge-test",
 quoteSubject:"Partial Discharge Test",
 imageAlt:"Handheld partial discharge test instrument",
 },
 {
 id:"explosion-proof-digital-multimeter-ir-tester",
 title:"Explosion-Proof Digital Multimeter / IR Tester",
 image: explosionDmmImg,
 category:"Petroleum Refinery",
 shortDescription:
"ATEX-certified multimeter and IR tester approved for intrinsically safe circuits up to ~1000 V.",
 features: [
"Intrinsically safe for explosive atmospheres",
"ATEX certified",
"Approved on IS & non-IS circuits up to ~1000 V",
"Energy-pack battery options — CAT IV rated",
 ],
 tags: ["ATEX","CAT IV"],
 slug:"explosion-proof-digital-multimeter-ir-tester",
 quoteSubject:"Explosion-Proof Digital Multimeter / IR Tester",
 imageAlt:"Explosion-proof digital multimeter and IR tester",
 },
 {
 id:"insulation-tester",
 title:"Insulation Tester",
 image: insulationImg,
 category:"Petroleum Refinery",
 shortDescription:
"Intrinsically safe insulation tester covering 1 kΩ to 2 TΩ with external voltage indication.",
 features: [
"Range ~1 kΩ – 2 TΩ",
"Test voltages 32 V / 100 V / 500 V",
"External-voltage indication",
"Warning LED for dangerous voltage",
 ],
 tags: ["Intrinsically Safe"],
 slug:"insulation-tester",
 quoteSubject:"Insulation Tester",
 imageAlt:"Portable insulation resistance tester",
 },
 {
 id:"clamp-on-power-meter",
 title:"Clamp-On Power Meter",
 image: clampImg,
 category:"Petroleum Refinery",
 shortDescription:
"AC/DC clamp meter with power, energy and harmonic analysis, Bluetooth and PC software.",
 features: [
"AC/DC V up to ~1000 V, I up to 2000 A AC / 3000 A DC",
"Power, energy & power-factor measurement",
"Harmonics up to ~25th order, THD-F / THD-R",
"True inrush, Bluetooth and data recording",
 ],
 tags: ["AC/DC","Bluetooth"],
 slug:"clamp-on-power-meter",
 quoteSubject:"Clamp-On Power Meter",
 imageAlt:"Clamp-on power quality meter",
 },
 {
 id:"thermal-imaging-camera",
 title:"Thermal Imaging Camera",
 image: thermalImg,
 category:"Petroleum Refinery",
 shortDescription:
"Professional thermal camera for electrical, mechanical and building thermographic inspection.",
 features: [
"Detects thermal bridges, humidity & seepage",
"Faulty contact and imbalance detection",
"Motor overheating & lubrication issues",
"Wide screen, focus-free field of view",
 ],
 tags: ["Thermography"],
 slug:"thermal-imaging-camera",
 quoteSubject:"Thermal Imaging Camera",
 imageAlt:"Handheld thermal imaging camera",
 },
 ],
 },
];

export function PetroleumRefinerySection() {
 const [activeId, setActiveId] =
 useState<Category["id"]>("petroleum-refinery");
 const active = petroleumRefineryCategories.find((c) => c.id === activeId)!;

 const scrollToEnquiry = (subject: string) => {
 try {
 sessionStorage.setItem("enquirySubject", subject);
 } catch {
 /* ignore */
 }
 const el = document.getElementById("enquiry-form");
 if (el) el.scrollIntoView({ behavior:"smooth", block:"start" });
 };

 return (
 <section className="bg-[#F7F9FC] px-6 py-8 md:py-10">
 <div className="container-page">
 {/* Compact banner */}
 <div className="relative h-[240px] w-full overflow-hidden rounded-[16px] shadow-xl md:h-[310px] lg:h-[330px]">
 <img
 src={bannerAsset}
 alt="Petroleum Refinery — modern refinery with processing towers and storage tanks at dusk"
 className="h-full w-full object-cover object-right md:object-center"
 loading="lazy"
 />
 <div
 className="absolute inset-y-0 left-0 w-[64%] sm:w-[56%] md:w-[50%] bg-[#062653]/85"
 style={{ clipPath:"polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
 aria-hidden="true"
 />
 <div
 className="absolute -bottom-6 -left-6 h-24 w-40 rotate-[-14deg] bg-[#E82027]/90 shadow-lg"
 aria-hidden="true"
 />
 <div
 className="absolute inset-0 opacity-[0.08] mix-blend-screen"
 style={{
 backgroundImage:
"linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
 backgroundSize:"28px 28px",
 }}
 aria-hidden="true"
 />
 <div className="absolute inset-0 flex items-center">
 <div className="max-w-[58%] pl-6 sm:pl-10 md:pl-14 lg:pl-16">
 <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/85 sm:text-xs">
 Petroleum Sector
 </p>
 <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[54px]">
 Petroleum Refinery
 </h2>
 <div className="mt-3 h-1 w-16 rounded-full bg-[#E82027] md:w-20" />
 </div>
 </div>
 </div>


 {/* Section heading */}
 <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
 <div className="max-w-2xl">
 <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#E82027]">
 {active.label}
 </p>
 <h3 className="mt-1.5 font-display text-[26px] font-bold text-[#071D49] md:text-[30px]">
 {active.name} Products
 </h3>
 <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
 {active.description}
 </p>
 </div>
 <p className="text-[13px] text-slate-500">
 Showing{""}
 <span className="font-semibold text-[#071D49]">
 {active.products.length}
 </span>{""}
 products
 </p>
 </div>

 <ProductCarousel
 key={active.id}
 products={active.products}
 categoryLabel={active.label}
 onQuote={(p) => scrollToEnquiry(`${p.quoteSubject} (${active.name})`)}
 />
 </div>
 <style>{`
 @keyframes prsFadeUp {
 from { opacity: 0; transform: translateY(8px); }
 to { opacity: 1; transform: translateY(0); }
 }
 `}</style>
 </section>
 );
}

/* ------------------------- Product Carousel ------------------------- */

const GAP = 20;
const AUTOPLAY_MS = 4000;
const TRANSITION_MS = 700;

function ProductCarousel({
 products,
 categoryLabel,
 onQuote,
}: {
 products: Product[];
 categoryLabel: string;
 onQuote: (product: Product) => void;
}) {
 const viewportRef = useRef<HTMLDivElement | null>(null);
 const [visible, setVisible] = useState(3);
 const [viewportW, setViewportW] = useState(0);
 const [index, setIndex] = useState(0);
 const [animate, setAnimate] = useState(true);
 const [paused, setPaused] = useState(false);
 const touchStartX = useRef<number | null>(null);

 const N = products.length;

 const slides = useMemo(() => {
 if (!N) return [] as (Product & { _k: string })[];
 const clones = products.slice(0, Math.min(visible, N)).map((p, i) => ({
 ...p,
 _k: `clone-${i}-${p.id}`,
 }));
 return [...products.map((p) => ({ ...p, _k: p.id })), ...clones];
 }, [products, visible, N]);

 useLayoutEffect(() => {
 const el = viewportRef.current;
 if (!el) return;
 const compute = () => {
 const w = el.clientWidth;
 setViewportW(w);
 if (w >= 1600) setVisible(4);
 else if (w >= 1024) setVisible(3);
 else if (w >= 640) setVisible(2);
 else setVisible(1);
 };
 compute();
 const ro = new ResizeObserver(compute);
 ro.observe(el);
 return () => ro.disconnect();
 }, []);

 const cardW = useMemo(() => {
 if (!viewportW || !visible) return 0;
 return (viewportW - GAP * (visible - 1)) / visible;
 }, [viewportW, visible]);

 const advance = useCallback(() => {
 setAnimate(true);
 setIndex((i) => i + 1);
 }, []);

 const goBack = useCallback(() => {
 setAnimate(true);
 setIndex((i) => i - 1);
 }, []);

 useEffect(() => {
 setAnimate(false);
 setIndex(0);
 const id = requestAnimationFrame(() => setAnimate(true));
 return () => cancelAnimationFrame(id);
 }, [products]);

 useEffect(() => {
 if (paused || N <= visible) return;
 const t = setInterval(advance, AUTOPLAY_MS);
 return () => clearInterval(t);
 }, [advance, paused, N, visible]);

 const onTransitionEnd = () => {
 if (index >= N) {
 setAnimate(false);
 setIndex(0);
 requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
 } else if (index < 0) {
 setAnimate(false);
 setIndex(N - 1);
 requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
 }
 };

 const translateX = -(index * (cardW + GAP));
 const canScroll = N > visible;

 return (
 <div className="mt-6 animate-[prsFadeUp_0.35s_ease-out]">
 <div
 ref={viewportRef}
 className="overflow-hidden"
 onMouseEnter={() => setPaused(true)}
 onMouseLeave={() => setPaused(false)}
 onTouchStart={(e) => {
 touchStartX.current = e.touches[0].clientX;
 setPaused(true);
 }}
 onTouchEnd={(e) => {
 const start = touchStartX.current;
 touchStartX.current = null;
 if (start != null) {
 const dx = e.changedTouches[0].clientX - start;
 if (dx < -40) advance();
 else if (dx > 40) goBack();
 }
 setPaused(false);
 }}
 >
 <div
 onTransitionEnd={onTransitionEnd}
 style={{
 transform: `translate3d(${translateX}px,0,0)`,
 transition: animate
 ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`
 :"none",
 gap: `${GAP}px`,
 }}
 className="flex flex-nowrap will-change-transform"
 >
 {slides.map((p, i) => (
 <article
 key={p._k}
 style={{ width: cardW || undefined, flex: `0 0 ${cardW || 0}px` }}
 className="group flex shrink-0 flex-col overflow-hidden rounded-[14px] border border-[#DDE5EE] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
 >
 <div className="flex h-[200px] items-center justify-center overflow-hidden bg-white p-4">
 <img
 src={p.image}
 alt={p.imageAlt}
 loading={i === 0 ?"eager" :"lazy"}
 className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
 />
 </div>
 <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
 <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E82027]">
 {categoryLabel}
 </p>
 {p.brand && (
 <p className="mt-0.5 text-[11px] font-medium text-slate-500">
 {p.brand}
 </p>
 )}
 <h4 className="mt-1.5 line-clamp-2 font-display text-[17px] font-semibold leading-snug text-[#071D49]">
 {p.title}
 </h4>
 <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
 {p.shortDescription}
 </p>
 <ul className="mt-2 space-y-1">
 {p.features.slice(0, 4).map((f) => (
 <li
 key={f}
 className="flex items-start gap-1.5 text-[12px] leading-relaxed text-slate-600"
 >
 <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#E82027]" />
 <span>{f}</span>
 </li>
 ))}
 </ul>
 <div className="mt-4 flex flex-1 items-end gap-2">
 <button
 type="button"
 onClick={() => onQuote(p)}
 className="flex-1 rounded-lg bg-[#062653] px-3 py-1.5 text-center text-[12px] font-semibold text-white transition hover:bg-[#071D49]"
 >
 Request Quote
 </button>
 </div>
 </div>
 </article>
 ))}
 </div>
 </div>

 {canScroll && (
 <div className="mt-4 flex items-center justify-end gap-2">
 <button
 type="button"
 aria-label="Previous product"
 onClick={goBack}
 className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7DEEA] bg-white text-[#062653] shadow-sm transition hover:border-[#E82027] hover:text-[#E82027]"
 >
 <ChevronLeft className="h-4 w-4" />
 </button>
 <button
 type="button"
 aria-label="Next product"
 onClick={advance}
 className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7DEEA] bg-white text-[#062653] shadow-sm transition hover:border-[#E82027] hover:text-[#E82027]"
 >
 <ChevronRight className="h-4 w-4" />
 </button>
 </div>
 )}
 </div>
 );
}
