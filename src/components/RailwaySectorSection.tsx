import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from"react";
import { Link } from"@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from"lucide-react";

import bannerAsset from"../assets/railway-sector-banner.jpg";
// Metro Railways
import thirdRailVde from"../assets/product-3rd-rail-vde.png";
import multisafeVd from"../assets/product-multisafe-vd.png";
// Railway Application
import tietzsch from"../assets/product-tietzsch.png";
import relayRdso from"../assets/product-relay-rdso.png";
import irTester5kv from"../assets/product-ir-tester-5kv.png";
import microOhmMeter from"../assets/product-micro-ohm-meter.png";
import clampEarthTester from"../assets/product-clamp-earth-tester.png";
import nonContactVd from"../assets/product-non-contact-vd.png";

type Product = {
 id: string;
 title: string;
 image: string;
 brand?: string;
 shortDescription: string;
 features: string[];
};

type Category = {
 id:"metro-railways" |"railway-application";
 name: string;
 description: string;
 products: Product[];
};

const railwaySectorCategories: Category[] = [
 {
 id:"metro-railways",
 name:"Metro Railways",
 description:
"Explore specialized testing equipment and safety solutions for metro and third-rail applications.",
 products: [
 {
 id:"3rd-rail-vde",
 title:"3rd Rail Voltage Detector (VDE)",
 image: thirdRailVde,
 shortDescription:
"Automatic third-rail voltage detection engineered for high-voltage electrified metro systems.",
 features: [
"Nominal voltage 1100 V AC / 1500 V DC — automatic detection",
"Surge voltage strength > 18 kV",
"LED indication with colour coding",
"Magnet support for secure contact",
 ],
 },
 {
 id:"multisafe-vd",
 title:"Multisafe Voltage Detector",
 image: multisafeVd,
 shortDescription:
"Wide-range voltage detector for metro railway electrical systems and safe field testing.",
 features: [
"Nominal range 50 V – 36 kV AC/DC with automatic detection",
"Surge voltage strength > 500 kV",
"LED indication and buzzer function",
"Safe, reliable field testing design",
 ],
 },
 ],
 },
 {
 id:"railway-application",
 name:"Railway Application",
 description:
"Testing and measurement solutions designed for railway electrical systems, infrastructure and maintenance.",
 products: [
 {
 id:"tietzsch",
 title:"Tietzsch Railway Voltage Detector",
 image: tietzsch,
 shortDescription:
"Quick, reliable voltage detection between overhead line and rail for railway systems.",
 features: [
"Voltage detection between overhead line and rail",
"Suitable for railway systems and switchgears",
"Surge-voltage-resistant design",
"Large voltage and frequency display",
 ],
 },
 {
 id:"relay-rdso",
 title:"Relay Testing as per RDSO Specification",
 image: relayRdso,
 shortDescription:
"Dedicated relay test set built to RDSO specifications for railway signalling relays.",
 features: [
"Two high-power current outputs at 15 Hz",
"Maximum current output ~250 A",
"AC voltage output",
"DC voltage output",
 ],
 },
 {
 id:"ir-tester-5kv",
 title:"Insulation Resistance Tester",
 image: irTester5kv,
 shortDescription:
"High-range insulation tester with automatic DAR, PI and DD calculations for railway assets.",
 features: [
"Measurement range 10 kΩ – 10 TΩ",
"Test voltages 40 V – 5100 V",
"Step-voltage testing supported",
"Auto DAR, PI, DD and temperature-reference",
 ],
 },
 {
 id:"micro-ohm-meter",
 title:"Micro Ohm Meter",
 image: microOhmMeter,
 shortDescription:
"Portable micro-ohm meter for low-resistance measurements in railway maintenance.",
 features: [
"Range ~2 mΩ – 20 kΩ",
"Backlit colour TFT display",
"High measurement accuracy",
"Battery operation with thermal printer",
 ],
 },
 {
 id:"clamp-earth-tester",
 title:"Clamp-on Earth Tester",
 image: clampEarthTester,
 shortDescription:
"Non-invasive clamp-on earth-loop impedance testing for railway earthing networks.",
 features: [
"Easy earth-loop impedance measurement",
"Parallel earth-network support",
"Low-loop impedance measurement",
"Simultaneous current measurement",
 ],
 },
 {
 id:"non-contact-vd",
 title:"Non-contact Voltage Detectors",
 image: nonContactVd,
 shortDescription:
"Complete non-contact HV detection kit with audio-visual indication for railway safety.",
 features: [
"High-voltage detection across multiple ranges",
"Non-contact probe design",
"Audio and visual high-voltage indication",
"Complete kit with insulated probe and carry bag",
 ],
 },
 ],
 },
];

export function RailwaySectorSection() {
 const [activeId, setActiveId] =
 useState<Category["id"]>("metro-railways");
 const active = railwaySectorCategories.find((c) => c.id === activeId)!;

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
 <div className="relative h-[250px] w-full overflow-hidden rounded-3xl shadow-xl md:h-[330px] lg:h-[370px]">
 <img
 src={bannerAsset}
 alt="Railway Sector — modern metro train on electrified railway tracks"
 className="h-full w-full object-cover object-right md:object-center"
 loading="lazy"
 />
 {/* Navy diagonal overlay */}
 <div
 className="absolute inset-y-0 left-0 w-[62%] sm:w-[55%] md:w-[48%] bg-[#071D49]/85"
 style={{ clipPath:"polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
 aria-hidden="true"
 />
 {/* Text content */}
 <div className="absolute inset-0 flex items-center">
 <div className="pl-6 sm:pl-10 md:pl-14 lg:pl-16 max-w-[55%]">
 <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-white/85">
 Railway Sector
 </p>
 <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
 Railways
 </h2>
 <div className="mt-3 h-1 w-16 rounded-full bg-[#E82027] md:w-20" />
 </div>
 </div>
 </div>

 {/* Category buttons */}
 <div
 role="tablist"
 aria-label="Railway sector categories"
 className="mx-auto mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-[18px]"
 >
 {railwaySectorCategories.map((cat) => {
 const isActive = cat.id === activeId;
 return (
 <button
 key={cat.id}
 type="button"
 role="tab"
 aria-selected={isActive}
 onClick={() => setActiveId(cat.id)}
 className={[
"group flex h-[64px] min-w-0 cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-[22px] text-left shadow-sm transition-all duration-[250ms] hover:-translate-y-0.5 hover:border-[#E82027] hover:shadow-md sm:h-[68px]",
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
"font-display min-w-0 text-base font-semibold",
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

 {/* Product carousel */}
 <ProductCarousel
 key={active.id}
 products={active.products}
 categoryName={active.name}
 onQuote={(title) => scrollToEnquiry(`${title} (${active.name})`)}
 />
 </div>
 <style>{`
 @keyframes rsFadeUp {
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
 return [
 ...products.map((p) => ({ ...p, _k: p.id })),
 ...clones,
 ];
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
 <div className="mt-6 animate-[rsFadeUp_0.35s_ease-out]">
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
