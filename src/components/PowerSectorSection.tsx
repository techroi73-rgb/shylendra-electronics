import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from"react";
import { Link } from"@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from"lucide-react";
import { EnquiryModal } from "./EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";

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
import earthingSafetyTools from "../assets/product-earthing-safety-tools.png";
import primaryInjection from "../assets/product-primary-injection.png";
import partialDischargeTest from "../assets/product-partial-discharge-test.png";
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
    "ONE single connection set up to automatically perform all possible Circuit Breaker tests",
    "Up to 6 static and dynamic contact resistance measurement - 200A DC output each",
    "16 or 24 fully user configurable Main/PIR and auxiliary input contacts",
    "Library of standard test plans are available with the test set",
  ],
 },
 {
 id:"tan-delta-kit",
 title:"Capacitance and Tan Delta testing kit",
 image: tanDelta,
 shortDescription:
"Compact fully-automatic 12 kV unit for transformers, generators and rotating machines.",
 features: [
"Compact & lightweight ONE piece fully automatic test unit",
"Output voltage up to 12 kV",
"Variable output frequency: 1 to 500 Hz",
"Compensating reactor for generator/motor testing",
"Local control with large graphical display",
 ],
 },
 {
 id:"relay-test-kit",
 title:"Relay testing kit",
 image: relayKit,
 shortDescription:
"6I + 4V generators with GPS/IRIG-B for electromechanical, numerical & IEC 61850 relays.",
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
 id:"dc-micro-ohmmeter",
 title:"DC micro-ohmmeter 200A",
 image: dcMicroOhmmeter,
 shortDescription:
"True DC micro-ohmmeter for EHV breaker contacts, bushings and low-resistance joints.",
 features: [
"Microprocessor-based, true DC microohmmeter designed for testing EHV circuit-breaker contact resistances, bushing contact joints, welding joints, or for any low-resistance measuring application",
"Measure resistance values from 1 micro-ohm to 5 ohms",
"Selectable true DC test current from 1A to 200A",
 ],
 },
 {
 id:"winding-resistance",
 title:"Winding Resistance Test set",
 image: windingResistance,
 shortDescription:
"Dual-channel simultaneous winding measurement with auto demagnetisation.",
 features: [
"Selectable test current from 1A to 25A",
"1 micro-ohm to 2000 Ohms",
"Features dual resistance-reading input channels that can measure two winding resistances simultaneously",
"Demagnetizes transformer after test",
"Built-in 2.5\" wide thermal printer",
 ],
 },
 {
 id:"ir-tester-15kv",
 title:"Insulation Resistance tester from 1kV to 15kV",
 image: irTester15kv,
 shortDescription:
"10 kΩ to 30 TΩ, 40 V–15 kV with auto DAR / PI / DD / ΔR calculations.",
 features: [
"Wide measurement range from 10 kΩ to 30 TΩ / test voltage from 40V - 15kV",
"3 filters to optimize measurement stability",
"Automatic calculation of DAR / PI / DD / ΔR (ppm/V) ratios.",
"Large backlit LCD screen with display, bargraph and R(t)+u(t) , i(t) and i(u) graphs",
 ],
 },
 ],
 },
 {
 id: "transmission-segment",
 name: "Transmission Segment",
 products: [
 {
 id: "ct-pt-analyser",
 title: "CT/PT Analyser",
 image: ctPtAnalyser,
 shortDescription: "",
 features: [
 "Able to test CT with saturation voltage up to 2kV and till 30kV by applying DC indirect method",
 "Time saving testing: only 1 set up connection to perform all tests",
 "Ratio & Phase Error, Excitation, Resistance, Accuracy, Burden Test will be performed.",
 "CT Explorer function: able to find the nameplate data of the CT",
 ],
 },
 {
 id: "step-touch",
 title: "Step & Touch and Line impedance Test",
 image: stepTouchLineImpedance,
 shortDescription: "",
 features: [
 "High current output from 1A to 105A",
 "performs the measurement of: soil resistivity, ground grid resistance, step and touch tests",
 "Short-circuit proof with 25 kAeff / 100 ms; 36 kAeff / 75 ms",
 ],
 },
 {
 id: "earthing-tools",
 title: "Earthing & Short-Circuiting devices, Voltage detectors",
 image: earthingSafetyTools,
 shortDescription: "",
 features: [
 "Earthing and short-circuiting device available from low voltage to Extra High voltage",
 "Voltage detectors available from 1Kv to 420Kv",
 "Safety tools and accessories are available",
 ],
 },
 {
 id: "primary-injection",
 title: "Primary injection test kit",
 image: primaryInjection,
 shortDescription: "",
 features: [
 "High current output up to 7000 A",
 "Powerful output up to 35 KVA",
 "Low voltage breaker testing, CT testing",
 ],
 },
 {
 id: "partial-discharge-test",
 title: "Partial Discharge Test",
 image: partialDischargeTest,
 shortDescription: "",
 features: [
 "One device for GIS & MV Switchgear, HV/MV cables, transformers, rotating machines.",
 "Ultra-Wide Band, fast integrated processing capability",
 "Multiple Connectivity (Wi-Fi, Fibre Optics, USB, Bluetooth)",
 "PD Pulse detector and waveform analyser.",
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
    "Insulation measurement is possible in manual mode, locked mode or programmed-duration mode with the timer",
    "CA 6528 indicates the test results instantaneously: the screen turns red if the threshold is overrun",
    "Voltage: 0 to 700 VAC/DC, Insulation: up to 11 GΩ",
    "Automatic voltage detection",
    "Compliant with IEC 61557-1-2-4-10",
  ],
  },
  {
  id:"earth-tester",
  title:"Earth Tester",
  image: earthTester,
  shortDescription:
 "5-in-1 earth tester: earth, selective, resistivity, coupling and continuity.",
  features: [
    "Measurement starting from 0.001Ω upto 100kΩ",
    "For soil resistivity measurements, simply program the distances used for the measurement and the instrument automatically calculates r using the Wenner or Schlumberger methods.",
    "Adjustment of the measurement frequency between 41 Hz and 512 Hz (3P & 4P measurements)",
    "5 in 1: Earth • Selective earth• Resistivity • Coupling • Continuity",
  ],
  },
  {
  id:"pqa",
  title:"Power Quality Analyser",
  image: powerQualityAnalyser,
  shortDescription:
 "IEC 61000-4-30 Class A Ed 3 — 4V/4I inputs, transients, alarms and full power analysis.",
  features: [
    "Full compliance with IEC 61000-4-30 Class A Ed 3, with 4 voltage and 4 current input.",
    "Voltage ranges up to 1000V AC/DC.",
    "Current measurement will be more than 5000A using clamp.",
    "Transient, recording, alarm, true inrush and complete power analysis.",
    "Electrical network monitoring with setting of alarms",
  ],
 },
 ],
 },
];

export function PowerSectorSection({ stackButtons = false }: { stackButtons?: boolean } = {}) {
  const [activeId, setActiveId] = useState<Category["id"]>("generating-plant");
  const [liveProducts, setLiveProducts] = useState<any[]>([]);

  useEffect(() => {
    const loadLive = () => {
      fetchLiveProductsWithOverrides()
        .then((data) => setLiveProducts(data))
        .catch((err) => console.error("Error loading power sector products:", err));
    };
    loadLive();
    window.addEventListener("shylendra_products_changed", loadLive);
    window.addEventListener("storage", loadLive);
    return () => {
      window.removeEventListener("shylendra_products_changed", loadLive);
      window.removeEventListener("storage", loadLive);
    };
  }, []);

  const active = powerSectorCategories.find((c) => c.id === activeId)!;

  const currentProducts = useMemo(() => {
    const deletedKeys = getDeletedProductKeys();
    const staticProds = active.products
      .filter((p) => !isProductDeleted(p, deletedKeys))
      .map((p) => ({ ...p }));
    if (liveProducts.length === 0) return staticProds;

    const dbProds = liveProducts.filter((p) => {
      const pSub = (p.powerSectorCategory || p.power_sector_category || "").toLowerCase();
      if (pSub) return pSub === activeId;

      const cat = (p.category || "").toLowerCase();
      if (activeId === "generating-plant" && (cat.includes("generating") || cat.includes("plant"))) return true;
      if (activeId === "transmission-segment" && (cat.includes("transmission") || cat.includes("line"))) return true;
      if (activeId === "distribution" && cat.includes("distribution")) return true;

      return false;
    }).map((p) => {
      const rawFeats = p.features;
      let feats: string[] = [];
      if (Array.isArray(rawFeats)) feats = rawFeats.map(String);
      else if (typeof rawFeats === "string") feats = rawFeats.split("\n").filter(Boolean);
      if (feats.length === 0 && p.description) feats = [p.description];

      return {
        id: p.slug || p.id,
        title: p.title || p.name,
        image: p.image && !String(p.image).includes("placeholder") ? p.image : cbKit,
        shortDescription: p.short_description || p.description || "High precision power sector equipment",
        features: feats,
      };
    });

    const items = [...staticProds];
    for (const dp of dbProds) {
      const dpId = String(dp.id || "").toLowerCase().trim();
      const dpTitle = String(dp.title || "").toLowerCase().trim();
      const idx = items.findIndex(
        (sp) =>
          String(sp.id || "").toLowerCase().trim() === dpId ||
          String(sp.title || "").toLowerCase().trim() === dpTitle
      );
      if (idx !== -1) {
        items[idx] = {
          ...items[idx],
          ...dp,
          image: dp.image === cbKit && items[idx].image ? items[idx].image : dp.image,
          features: dp.features.length > 0 ? dp.features : items[idx].features,
        };
      } else {
        items.push(dp);
      }
    }

    return items;
  }, [active, activeId, liveProducts]);

  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<{ title: string; category?: string }>({
    title: "",
    category: "",
  });

  const handleRequestQuote = (title: string, catName: string) => {
    setEnquiryProduct({ title, category: catName });
    setModalOpen(true);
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
          className={`mx-auto mt-8 grid grid-cols-1 gap-3 ${stackButtons ? "" : "sm:grid-cols-3 sm:gap-[18px]"}`}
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
                    ? "border-[#E82027] bg-[#FDEBEC] shadow-md"
                    : "border-[#DCE4EE] bg-white",
                ].join("")}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={[
                      "h-2.5 w-2.5 rounded-full transition",
                      isActive ? "bg-[#E82027]" : "bg-[#DCE4EE] group-hover:bg-[#E82027]",
                    ].join("")}
                  />
                  <span
                    className={[
                      "font-display min-w-0 text-sm font-semibold sm:text-base",
                      isActive ? "text-[#E82027]" : "text-[#062653]",
                    ].join("")}
                  >
                    {cat.name}
                  </span>
                </span>
                <ArrowRight
                  className={[
                    "h-4 w-4 transition-transform duration-[250ms] group-hover:translate-x-[3px]",
                    isActive ? "text-[#E82027]" : "text-slate-400 group-hover:text-[#E82027]",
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
            Showing{" "}
            <span className="font-semibold text-[#071D49]">
              {currentProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* Product carousel */}
        <ProductCarousel
          key={active.id}
          products={currentProducts}
          categoryName={active.name}
          onQuote={(title) => handleRequestQuote(title, active.name)}
        />
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={enquiryProduct.title}
        productCategory={`Power Sector / ${enquiryProduct.category || active.name}`}
        price="Contact for OEM Price"
      />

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

