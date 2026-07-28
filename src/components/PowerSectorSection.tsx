import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from"react";
import { Link } from"@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from"lucide-react";

import bannerAsset from"../assets/power-sector-banner.jpg";
// Generating Plant
import cbKit from"../assets/product-circuit-breaker-kit.png";
import tanDelta from"../assets/product-tan-delta-kit.png";
import relayKit from"../assets/product-relay-testing-kit.png";
import dcMicroOhmmeter from"../assets/product-dc-micro-ohmmeter.png";
import windingResistance from"../assets/product-winding-resistance.png";
import irTester15kv from"../assets/product-ir-tester-15kv.png";
// Transmission Segment
import portablePdDetector from"../assets/product-portable-pd-detector.png";
import ctPtAnalyser from"../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from"../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from"../assets/product-earthing-safety-tools.png";
import primaryInjection from"../assets/product-primary-injection.png";
// Distribution
import insulationTester1kv from"../assets/product-insulation-tester-1kv.png";
import earthTester from"../assets/product-earth-tester.png";
import powerQualityAnalyser from"../assets/product-power-quality-analyser.png";

type Product = {
 id: string;
 title: string;
 image: string;
 brand?: string;
 shortDescription: string;
 features: string[];
};

type Category = {
 id:"generating-plant" |"transmission-segment" |"distribution";
 name: string;
 products: Product[];
};

const powerSectorCategories: Category[] = [
 {
 id:"generating-plant",
 name:"Generating Plant",
 products: [
 {
 id:"cb-test-kit",
 title:"Circuit Breaker Test Kit",
 image: cbKit,
 shortDescription:
"One-connection setup for all circuit-breaker tests with 200 A DC contact resistance.",
 features: [
"One setup for all CB tests",
"Up to 6 static & dynamic contact-resistance measurements",
"16 or 24 configurable Main/PIR & aux inputs",
"Standard test-plan library included",
 ],
 },
 {
 id:"tan-delta-kit",
 title:"Capacitance & Tan Delta Testing Kit",
 image: tanDelta,
 shortDescription:
"Compact fully-automatic 12 kV unit for transformers, generators and rotating machines.",
 features: [
"Output up to 12 kV",
"Variable frequency 1–500 Hz",
"Compensating reactor for generators & motors",
"Graphical local control",
 ],
 },
 {
 id:"relay-test-kit",
 title:"Relay Testing Kit",
 image: relayKit,
 shortDescription:
"6I + 4V generators with GPS/IRIG-B for electromechanical, numerical & IEC 61850 relays.",
 features: [
"6×32 A / 3×64 A / 1×128 A current outputs",
"4×300 V @ 100 VA voltage outputs",
"Battery simulator output",
"Complete relay library",
 ],
 },
 {
 id:"dc-micro-ohmmeter",
 title:"DC Micro-Ohmmeter 200A",
 image: dcMicroOhmmeter,
 shortDescription:
"True DC micro-ohmmeter for EHV breaker contacts, bushings and low-resistance joints.",
 features: [
"Range 1 µΩ – 5 Ω",
"Selectable 1–200 A true DC current",
"Microprocessor-based",
"Bushing, welding & busbar joints",
 ],
 },
 {
 id:"winding-resistance",
 title:"Winding Resistance Test Set",
 image: windingResistance,
 shortDescription:
"Dual-channel simultaneous winding measurement with auto demagnetisation.",
 features: [
"1–25 A selectable current",
"1 µΩ – 2000 Ω range",
"Auto demagnetisation",
"Built-in thermal printer",
 ],
 },
 {
 id:"ir-tester-15kv",
 title:"Insulation Resistance Tester 1kV to 15kV",
 image: irTester15kv,
 shortDescription:
"10 kΩ to 30 TΩ, 40 V–15 kV with auto DAR / PI / DD / ΔR calculations.",
 features: [
"3 filters for stability",
"R(t), i(t) and i(u) graphs",
"Large backlit LCD",
"Auto DAR / PI / DD / ΔR",
 ],
 },
 ],
 },
 {
 id:"transmission-segment",
 name:"Transmission Segment",
 products: [
 {
 id:"portable-pd",
 title:"Portable PD Detector",
 image: portablePdDetector,
 shortDescription:
"Handheld PD detector with 5 online sensor technologies and wireless UHF/HFCT.",
 features: [
"PRPD, PRPS, Waveform & Amplitude spectrums",
"Wireless UHF and HFCT sensors",
"Handheld field diagnostics",
 ],
 },
 {
 id:"ct-pt-analyser",
 title:"CT / PT Analyser",
 image: ctPtAnalyser,
 shortDescription:
"Single-setup CT/PT testing — ratio, excitation, resistance, accuracy and burden.",
 features: [
"Up to 2 kV (30 kV DC indirect)",
"CT Explorer nameplate function",
"One-connection full test suite",
 ],
 },
 {
 id:"step-touch",
 title:"Step & Touch and Line Impedance Test",
 image: stepTouchLineImpedance,
 shortDescription:
"1–105 A output for soil resistivity, ground-grid, step/touch and line impedance.",
 features: [
"Short-circuit proof 25 kA/100 ms",
"3P and 4P methods",
"Substation grounding safety",
 ],
 },
 {
 id:"earthing-tools",
 title:"Earthing & Short-Circuiting Device / Voltage Detector / Safety Tools",
 image: earthingSafetyTools,
 shortDescription:
"LV to EHV earthing & short-circuiting devices with 1 kV–420 kV voltage detectors.",
 features: [
"Voltage detectors 1 kV – 420 kV",
"Full safety tool range",
"Transmission maintenance ready",
 ],
 },
 {
 id:"primary-injection",
 title:"Primary Injection / High Current Test Set",
 image: primaryInjection,
 shortDescription:
"Up to 35 kVA output for LV breaker testing, CT testing and primary-injection commissioning.",
 features: [
"Up to 35 kVA output",
"LV circuit breaker testing",
"CT testing capable",
 ],
 },
 ],
 },
 {
 id:"distribution",
 name:"Distribution",
 products: [
 {
 id:"insulation-1kv",
 title:"Insulation Tester 1kV",
 image: insulationTester1kv,
 shortDescription:
"Insulation up to 11 GΩ with instant red-screen threshold alerts, IEC 61557 compliant.",
 features: [
"Manual, locked or timed modes",
"0–700 V AC/DC voltage range",
"Automatic voltage detection",
"IEC 61557-1-2-4-10 compliant",
 ],
 },
 {
 id:"earth-tester",
 title:"Earth Tester",
 image: earthTester,
 shortDescription:
"5-in-1 earth tester: earth, selective, resistivity, coupling and continuity.",
 features: [
"0.001 Ω – 100 kΩ range",
"Wenner / Schlumberger methods",
"41–512 Hz adjustable",
"3P and 4P measurement",
 ],
 },
 {
 id:"pqa",
 title:"Power Quality Analyser",
 image: powerQualityAnalyser,
 shortDescription:
"IEC 61000-4-30 Class A Ed 3 — 4V/4I inputs, transients, alarms and full power analysis.",
 features: [
"Voltage up to 1000 V AC/DC",
"Current > 5000 A via clamp",
"Transients and alarms",
"Complete power analysis",
 ],
 },
 ],
 },
];

export function PowerSectorSection({ stackButtons = false }: { stackButtons?: boolean } = {}) {
 const [activeId, setActiveId] =
 useState<Category["id"]>("generating-plant");
 const active = powerSectorCategories.find((c) => c.id === activeId)!;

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
 {/* Full-width premium banner */}
 <div className="relative h-[260px] w-full overflow-hidden rounded-3xl shadow-xl md:h-[340px] lg:h-[380px]">
 <img
 src={bannerAsset}
 alt="Power Sector — transformer substation and transmission towers"
 className="h-full w-full object-cover object-right md:object-center"
 loading="lazy"
 />
 </div>

 {/* Category buttons */}
 <div
 role="tablist"
 aria-label="Power sector categories"
 className={`mx-auto mt-8 grid grid-cols-1 gap-3 ${stackButtons ?"" :"sm:grid-cols-3 sm:gap-[18px]"}`}
 >
 {powerSectorCategories.map((cat) => {
 const isActive = cat.id === activeId;
 return (
 <button
 key={cat.id}
 type="button"
 role="tab"
 aria-selected={isActive}
 onClick={() => setActiveId(cat.id)}
 className={[
"group flex h-[46px] min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3 text-left shadow-sm transition-all duration-[250ms] hover:-translate-y-0.5 hover:border-[#E82027] hover:shadow-md sm:h-[68px] sm:gap-3 sm:rounded-[14px] sm:px-[22px]",
 isActive
 ?"border-[#E82027] bg-[#FDEBEC] shadow-md"
 :"border-[#DCE4EE] bg-white",
 ].join("")}
 >
 <span className="flex min-w-0 items-center gap-3">
 <span
 className={[
"h-2.5 w-2.5 rounded-full transition",
 isActive ?"bg-[#E82027]" :"bg-[#DCE4EE] group-hover:bg-[#E82027]",
 ].join("")}
 />
 <span
 className={[
"font-display min-w-0 text-sm font-semibold sm:text-base",
 isActive ?"text-[#E82027]" :"text-[#062653]",
 ].join("")}
 >
 {cat.name}
 </span>
 </span>
 <ArrowRight
 className={[
"h-4 w-4 transition-transform duration-[250ms] group-hover:translate-x-[3px]",
 isActive ?"text-[#E82027]" :"text-slate-400 group-hover:text-[#E82027]",
 ].join("")}
 />
 </button>
 );
 })}
 </div>

 {/* Selected category heading */}
 <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
 <div className="max-w-2xl">
 <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#E82027]">
 {active.name}
 </p>
 <h3 className="mt-1.5 font-display text-[26px] font-bold text-[#071D49] md:text-[30px]">
 {active.name} Products
 </h3>
 <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
 Explore specialized testing equipment and solutions for the
 selected power-sector application.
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

 {/* Product carousel */}
 <ProductCarousel
 key={active.id}
 products={active.products}
 categoryName={active.name}
 onQuote={(title) => scrollToEnquiry(`${title} (${active.name})`)}
 />
 </div>
 <style>{`
 @keyframes psFadeUp {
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
 categoryName,
 onQuote,
}: {
 products: Product[];
 categoryName: string;
 onQuote: (title: string) => void;
}) {
 const viewportRef = useRef<HTMLDivElement | null>(null);
 const trackRef = useRef<HTMLDivElement | null>(null);
 const [visible, setVisible] = useState(3);
 const [viewportW, setViewportW] = useState(0);
 const [index, setIndex] = useState(0); // logical index into original products (0..N-1)
 const [animate, setAnimate] = useState(true);
 const [paused, setPaused] = useState(false);
 const touchStartX = useRef<number | null>(null);

 const N = products.length;

 // Clone first `visible` items to end for seamless loop
 const slides = useMemo(() => {
 if (!N) return [] as (Product & { _k: string })[];
 if (N <= visible) {
 return products.map((p) => ({ ...p, _k: p.id }));
 }
 const clones = products.slice(0, Math.min(visible, N)).map((p, i) => ({
 ...p,
 _k: `clone-${i}-${p.id}`,
 }));
 return [
 ...products.map((p) => ({ ...p, _k: p.id })),
 ...clones,
 ];
 }, [products, visible, N]);

 // Responsive visible count + viewport width
 useLayoutEffect(() => {
 const el = viewportRef.current;
 if (!el) return;
 const compute = () => {
 const w = el.clientWidth;
 setViewportW(w);
 if (w >= 1024) setVisible(3);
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

 // Reset on category change
 useEffect(() => {
 setAnimate(false);
 setIndex(0);
 const id = requestAnimationFrame(() => setAnimate(true));
 return () => cancelAnimationFrame(id);
 }, [products]);

 // Autoplay
 useEffect(() => {
 if (paused || N <= visible) return;
 const t = setInterval(advance, AUTOPLAY_MS);
 return () => clearInterval(t);
 }, [advance, paused, N, visible]);

 // Handle seamless wrap after animating past the last real slide
 const onTransitionEnd = () => {
 if (index >= N) {
 setAnimate(false);
 setIndex(0);
 // re-enable animation next frame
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
 <div className="mt-6 animate-[psFadeUp_0.35s_ease-out]">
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
 ref={trackRef}
 onTransitionEnd={onTransitionEnd}
 style={{
 transform: `translate3d(${translateX}px,0,0)`,
 transition: animate ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)` :"none",
 gap: `${GAP}px`,
 }}
 className="flex flex-nowrap will-change-transform"
 >
 {slides.map((p) => (
 <article
 key={p._k}
 style={{ width: cardW || undefined, flex: `0 0 ${cardW || 0}px` }}
 className="group flex shrink-0 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
 >
 <div className="flex h-[200px] items-center justify-center overflow-hidden bg-white p-4">
 <img
 src={p.image}
 alt={p.title}
 loading="lazy"
 className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
 />
 </div>
 <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
 <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E82027]">
 {categoryName}
 </p>
 <h4 className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-[#071D49]">
 {p.title}
 </h4>
 <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
 {p.shortDescription}
 </p>
 <ul className="mt-2 space-y-1">
 {p.features.slice(0, 3).map((f) => (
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
 onClick={() => onQuote(p.title)}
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

