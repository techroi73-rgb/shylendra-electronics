import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Wrench } from "lucide-react";
import { AnimatedIndustryBanner } from "./AnimatedIndustryBanner";
import { EnquiryModal } from "./EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";

import bannerAsset from "../assets/plant-maintenance-banner.jpg";
import vatImg from "../assets/product-pm-vat.png";
import clampImg from "../assets/product-pm-clamp.png";
import irImg from "../assets/product-pm-ir.png";
import mtImg from "../assets/product-pm-mt.png";
import itImg from "../assets/product-pm-it.png";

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
 id: "plant-maintenance";
 name: string;
 label: string;
 description: string;
 products: Product[];
};

export const plantMaintenanceCategories: Category[] = [
 {
 id: "plant-maintenance",
 name: "Plant Maintenance",
 label: "PLANT MAINTENANCE",
 description:
"Explore electrical testing, safety, inspection and diagnostic equipment for preventive maintenance, troubleshooting and industrial asset reliability.",
 products: [
 {
 id: "voltage-absence-tester",
 title: "Voltage Absence Tester",
 image: vatImg,
 category: "Plant Maintenance",
 shortDescription:
"Essential tool for electricians to confirm the absence of voltage before working on installations up to ~1000 V.",
 features: [
"Essential tool for electricians to check that no voltage is present before working on any electrical installation connected to the network.",
"Compliant with IEC 61243-3, it can be used to work on any 1,000 V CAT IV, indoors or outdoors.",
"The comprehensive Autotest checks the electrical circuits, the power supply, the displays and the condition of the measurement leads.",
"Stray voltage detection",
 ],
 tags: ["CAT IV", "IEC 61243-3"],
 slug: "voltage-absence-tester",
 quoteSubject: "Voltage Absence Tester",
 imageAlt: "Voltage absence tester with probes",
 },
 {
 id: "high-current-leakage-clamp-meter",
 title: "High Current / Leakage Current Clamp Meter",
 image: clampImg,
 category: "Plant Maintenance",
 shortDescription:
"Two-in-one clamp meter and DMM measuring leakage from ~30 µA up to 2000 A AC / 3000 A DC.",
 features: [
"Current: 30 µA to 100 A AC. 10,000-count backlit display",
"50/60 Hz anti-harmonic filter",
"Current: 2,000 A AC/ 3,000 ADC. AC and DC voltage up to 1,000 V.",
"TrueInrush current measurement. 2 in 1 clamp meter + Digital Multimeter",
"Data recording",
 ],
 tags: ["Clamp + DMM", "True Inrush"],
 slug: "high-current-leakage-clamp-meter",
 quoteSubject: "High Current / Leakage Current Clamp Meter",
 imageAlt: "High current leakage clamp meter",
 },
 {
 id: "ir-thermometer",
 title: "IR Thermometers",
 image: irImg,
 category: "Plant Maintenance",
 shortDescription:
"Rugged IP65 infrared thermometer with dual-laser sighting for precise non-contact measurements.",
 features: [
"Wide dynamic range for measurement: -35 °C to +450 °C",
"Configurable high and low alarms. IP65 ingress protection",
"Excellent metrological performance",
"Dual LASER sight for precise targeting of the test area",
 ],
 tags: ["IP65", "Dual Laser"],
 slug: "ir-thermometer",
 quoteSubject: "IR Thermometer",
 imageAlt: "Handheld infrared thermometer",
 },
 {
 id: "multitester-machine-electrical-tester",
 title: "Multitester Machine & Electrical Tester",
 image: mtImg,
 category: "Plant Maintenance",
 shortDescription:
"Multifunction electrical safety tester with 2- and 4-wire continuity, insulation, RCD and voltage-drop testing.",
 features: [
"2-wire/4-wire continuity, 0.1 A, 0.2 A, 10 A; voltage drop ΔU, 25 A.",
"5 kV Dielectric test, Insulation resistance of 50 GΩ, continuity 25 A.",
"Testing of RCD types A, AC, B, B+, F and EV.",
"Customizable automatic test sequence with Automatic printing of Pass/Fail sticker.",
"1 USB-B port and 2 USB-A ports, Wifi communication, Storage of up to 100,000 tests.",
 ],
 tags: ["Multifunction", "Auto Sequence"],
 slug: "multitester-machine-electrical-tester",
 quoteSubject: "Multitester Machine & Electrical Tester",
 imageAlt: "Multitester machine and electrical tester",
 },
 {
 id: "installation-tester",
 title: "Installation Tester",
 image: itImg,
 category: "Plant Maintenance",
 shortDescription:
"Portable installation tester covering earth, insulation, continuity and RCD measurements with Android reporting.",
 features: [
"Earth measurement by stake and loop methods",
"Insulation testing. Continuity measurement at 0.2A",
"RCD testing: current and trip time",
"Automatic test sequences. ANDROID application for report generation",
 ],
 tags: ["Portable", "Android App"],
 slug: "installation-tester",
 quoteSubject: "Installation Tester",
 imageAlt: "Portable electrical installation tester",
 },
 ],
 },
];

export function PlantMaintenanceSection() {
 const [activeId, setActiveId] =
 useState<Category["id"]>("plant-maintenance");
 const [liveProducts, setLiveProducts] = useState<any[]>([]);

 useEffect(() => {
   const loadLive = () => {
     fetchLiveProductsWithOverrides()
       .then((data) => setLiveProducts(data))
       .catch((err) => console.error(err));
   };
   loadLive();
   window.addEventListener("shylendra_products_changed", loadLive);
   window.addEventListener("storage", loadLive);
   return () => {
     window.removeEventListener("shylendra_products_changed", loadLive);
     window.removeEventListener("storage", loadLive);
   };
 }, []);

 const baseActive = plantMaintenanceCategories.find((c) => c.id === activeId)!;

 const active = useMemo(() => {
   const deletedKeys = getDeletedProductKeys();
   const items = baseActive.products
     .filter((p) => !isProductDeleted(p, deletedKeys))
     .map((p) => ({ ...p }));

   const dbPlant = liveProducts.filter((p) => {
     const pInd = Array.isArray(p.industries) ? p.industries : [];
     return pInd.includes("Plant Maintenance") || (p.category && (p.category.toLowerCase().includes("plant") || p.category.toLowerCase().includes("maintenance")));
   });

   for (const p of dbPlant) {
     const pSlug = (p.slug || p.id || "").toLowerCase().trim();
     const pId = (p.id ? String(p.id) : "").toLowerCase().trim();
     const pTitle = (p.name || p.title || "").toLowerCase().trim();

     const existingIdx = items.findIndex((item) => {
       const itemSlug = (item.slug || item.id || "").toLowerCase().trim();
       const itemId = (item.id ? String(item.id) : "").toLowerCase().trim();
       const itemTitle = (item.title || "").toLowerCase().trim();
       return (
         (pSlug && (itemSlug === pSlug || itemId === pSlug)) ||
         (pId && (itemId === pId || itemSlug === pId)) ||
         (pTitle && itemTitle === pTitle)
       );
     });

     const normalized = {
       id: p.id || p.slug,
       title: p.name || p.title,
       image: p.image && !p.image.includes("placeholder") ? p.image : (existingIdx !== -1 ? items[existingIdx].image : "/assets/product-placeholder.png"),
       category: p.category || "Plant Maintenance",
       brand: p.brand || (existingIdx !== -1 ? items[existingIdx].brand : undefined),
       shortDescription: p.description || p.overview || (existingIdx !== -1 ? items[existingIdx].shortDescription : ""),
       features: Array.isArray(p.features) && p.features.length > 0 ? p.features : (existingIdx !== -1 ? items[existingIdx].features : []),
       slug: p.slug || p.id,
       quoteSubject: p.name || p.title,
       imageAlt: p.name || p.title,
     };

     if (existingIdx !== -1) {
       items[existingIdx] = { ...items[existingIdx], ...normalized };
     } else {
       items.push(normalized);
     }
   }

   return {
     ...baseActive,
     products: items,
   };
 }, [baseActive, liveProducts]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProdTitle, setSelectedProdTitle] = useState("");

  const handleOpenModal = (subject: string) => {
    setSelectedProdTitle(subject);
    setModalOpen(true);
  };

 return (
 <section className="bg-[#F7F9FC] px-6 py-8 md:py-10">
 <div className="container-page">
 {/* Animated Industry Banner */}
 <AnimatedIndustryBanner
 label="Maintenance Sector"
 heading="Plant Maintenance"
 description="Specialized diagnostic instruments, thermal cameras, and insulation testers for preventive plant maintenance."
 bannerImage={bannerAsset}
 industryType="plant-maintenance"
 />


 {/* Intro text below Plant Maintenance banner */}
 <p className="mt-6 text-[15px] leading-relaxed text-gray-700" style={{ maxWidth: "80rem" }}>
   We provide the best equipment for plant maintenance for safeguarding your industry from electrical design faults, and system failures, and keep all the important assets protected at all times.
 </p>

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
 onQuote={(p) => handleOpenModal(p.title)}
 />
 </div>

 <EnquiryModal
    isOpen={modalOpen}
    onClose={() => setModalOpen(false)}
    productName={selectedProdTitle}
    productCategory="Plant Maintenance"
  />

 <style>{`
 @keyframes pmsFadeUp {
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
 <div className="mt-6 animate-[pmsFadeUp_0.35s_ease-out]">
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
 : "none",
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
 loading={i === 0 ? "eager" : "lazy"}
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
