import { useState, useRef } from"react";
import { Link } from"@tanstack/react-router";
import { CheckCircle2 } from"lucide-react";
import Autoplay from"embla-carousel-autoplay";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
} from"@/components/ui/carousel";

import bannerAsset from"../assets/laboratory-banner.jpg";
import dgaImg from"../assets/product-lab-dga.png";
import dsoImg from"../assets/product-lab-dso.png";
import hmcImg from"../assets/product-lab-hmc.png";
import hpmImg from"../assets/product-lab-hpm.png";
import bdvImg from"../assets/product-lab-bdv.png";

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
 id:"laboratory-equipment";
 name: string;
 label: string;
 description: string;
 products: Product[];
};

export const laboratoryEquipmentCategories: Category[] = [
 {
 id:"laboratory-equipment",
 name:"Laboratory Equipment",
 label:"LABORATORY EQUIPMENT",
 description:
"Explore precision testing, measurement, calibration and diagnostic equipment for laboratory and industrial applications.",
 products: [
 {
 id:"dissolved-gas-analyser",
 title:"Dissolved Gas Analyser (DGA)",
 image: dgaImg,
 category:"Laboratory Equipment",
 shortDescription:
"Portable DGA delivering accurate transformer oil analysis in around two minutes with guided sampling.",
 features: [
"Accurate results in ~2 minutes",
"On-screen oil sampling & gas extraction guidance",
"Interference-free measurement of 9 gases",
"Built-in diagnostic tools & solubility library",
 ],
 tags: ["Transformer Oil","Portable"],
 slug:"dissolved-gas-analyser",
 quoteSubject:"Dissolved Gas Analyser (DGA)",
 imageAlt:"Portable Dissolved Gas Analyser instrument",
 },
 {
 id:"digital-storage-oscilloscope",
 title:"Digital Storage Oscilloscope (DSO)",
 image: dsoImg,
 category:"Laboratory Equipment",
 shortDescription:
"4-channel isolated DSO with 300 MHz bandwidth, 2.5 GS/s sampling and touchscreen operation.",
 features: [
"Sampling up to 2.5 GS/s (100 GS/s in ETS zoom)",
"4 isolated channels, ~300 MHz bandwidth",
"~2,500 real acquisition points on screen",
"Touchscreen with graphical commands",
 ],
 tags: ["Bench","Touchscreen"],
 slug:"digital-storage-oscilloscope",
 quoteSubject:"Digital Storage Oscilloscope (DSO)",
 imageAlt:"4-channel digital storage oscilloscope",
 },
 {
 id:"handheld-multifunction-calibrator",
 title:"Handheld Multifunction Calibrator",
 image: hmcImg,
 category:"Laboratory Equipment",
 shortDescription:
"Rugged handheld calibrator that measures and simulates voltage, current, frequency, resistance and temperature.",
 features: [
"DC voltage ~50 mV – 50 V, DC current up to ~50 mA",
"Measure & simulate V, I, frequency and resistance",
"Thermocouple & RTD support",
"Temperature range ~0 °C to 1820 °C",
 ],
 tags: ["Portable","Calibration"],
 slug:"handheld-multifunction-calibrator",
 quoteSubject:"Handheld Multifunction Calibrator",
 imageAlt:"Handheld multifunction process calibrator",
 },
 {
 id:"high-precision-multimeter",
 title:"High Precision Multimeter",
 image: hpmImg,
 category:"Laboratory Equipment",
 shortDescription:
"Top-of-range graphical multimeter with ~100k counts, IP67 protection and ~0.02% accuracy.",
 features: [
"~100k counts, ~100 kHz bandwidth",
"IP67 protection — dust & water projection",
"~70 × 52 mm LCD with secondary measurements",
"~0.02% accuracy with mis-connection audible alert",
 ],
 tags: ["IP67","Graphical"],
 slug:"high-precision-multimeter",
 quoteSubject:"High Precision Multimeter",
 imageAlt:"High precision graphical multimeter",
 },
 {
 id:"oil-bdv-kit",
 title:"Oil BDV Kit",
 image: bdvImg,
 category:"Laboratory Equipment",
 shortDescription:
"Fully automatic microprocessor-based oil breakdown voltage kit with output up to ~100 kV.",
 features: [
"Automatic microprocessor-based BDV testing",
"Output voltage up to ~100 kV",
"User-variable voltage rise rate",
"Pre-programmed standards & inbuilt thermal printer",
 ],
 tags: ["Automatic","Transformer Oil"],
 slug:"oil-bdv-kit",
 quoteSubject:"Oil BDV Kit",
 imageAlt:"Automatic Oil BDV test kit",
 },
 ],
 },
];

export function LaboratoryEquipmentSection({ stackList = false }: { stackList?: boolean } = {}) {
 const [activeId, setActiveId] =
 useState<Category["id"]>("laboratory-equipment");

 const active = laboratoryEquipmentCategories.find((c) => c.id === activeId)!;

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
 alt="Laboratory Equipment — modern electronics test laboratory with oscilloscopes and calibration instruments"
 className="h-full w-full object-cover object-right md:object-center"
 loading="lazy"
 />
 {/* Navy diagonal overlay */}
 <div
 className="absolute inset-y-0 left-0 w-[64%] sm:w-[56%] md:w-[50%] bg-[#062653]/85"
 style={{ clipPath:"polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
 aria-hidden="true"
 />
 {/* Red diagonal accent lower-left */}
 <div
 className="absolute -bottom-6 -left-6 h-24 w-40 rotate-[-14deg] bg-[#E82027]/90 shadow-lg"
 aria-hidden="true"
 />
 {/* Subtle circuit pattern */}
 <div
 className="absolute inset-0 opacity-[0.08] mix-blend-screen"
 style={{
 backgroundImage:
"linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
 backgroundSize:"28px 28px",
 }}
 aria-hidden="true"
 />
 {/* Text content */}
 <div className="absolute inset-0 flex items-center">
 <div className="max-w-[58%] pl-6 sm:pl-10 md:pl-14 lg:pl-16">
 <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/85 sm:text-xs">
 Laboratory Sector
 </p>
 <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[54px]">
 Laboratory Equipment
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

 {/* Product carousel */}
 <ProductCarousel
 key={active.id}
 products={active.products}
 categoryLabel={active.label}
 stackList={stackList}
 onQuote={(p) =>
 scrollToEnquiry(`${p.quoteSubject} (${active.name})`)
 }
 />

 </div>
 <style>{`
 @keyframes lesFadeUp {
 from { opacity: 0; transform: translateY(8px); }
 to { opacity: 1; transform: translateY(0); }
 }
 @keyframes lesMarquee {
 from { transform: translate3d(0,0,0); }
 to { transform: translate3d(-50%,0,0); }
 }
 .les-marquee-track {
 animation: lesMarquee 25s linear infinite;
 }
 .les-marquee:hover .les-marquee-track,
 .les-marquee:active .les-marquee-track {
 animation-play-state: paused;
 }
 `}</style>
 </section>
 );
}

/* ------------------------- Product Carousel ------------------------- */

function ProductCarousel({
 products,
 categoryLabel,
 onQuote,
 stackList = false,
}: {
 products: Product[];
 categoryLabel: string;
 onQuote: (product: Product) => void;
 stackList?: boolean;
}) {
 if (!products.length) return null;

 const renderCard = (p: Product, key: string, widthClass ="") => (
 <article
 key={key}
 className={`group flex flex-col overflow-hidden rounded-[14px] border border-[#DDE5EE] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${widthClass}`}
 >
 <div className="flex h-[200px] items-center justify-center overflow-hidden bg-white p-4">
 <img
 src={p.image}
 alt={p.imageAlt}
 loading="lazy"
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
 );

 if (stackList) {
 return (
 <div className="mt-6 flex flex-col gap-5 animate-[lesFadeUp_0.35s_ease-out]">
 {products.map((p) => renderCard(p, p.id,"w-full max-w-2xl mx-auto"))}
 </div>
 );
 }

 const plugin = useRef(
 Autoplay({ delay: 3000, stopOnInteraction: true })
 );

 return (
 <div className="mt-6 animate-[lesFadeUp_0.35s_ease-out]">
 <Carousel
 opts={{
 align:"start",
 loop: true,
 }}
 plugins={[plugin.current]}
 className="w-full"
 onMouseEnter={plugin.current.stop}
 onMouseLeave={plugin.current.reset}
 >
 <CarouselContent className="-ml-5">
 {products.map((p) => (
 <CarouselItem key={p.id} className="pl-5 basis-full sm:basis-1/2 lg:basis-1/3">
 {renderCard(p, p.id,"w-full")}
 </CarouselItem>
 ))}
 </CarouselContent>
 </Carousel>
 </div>
 );
}

