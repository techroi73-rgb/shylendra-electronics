import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { EnquiryModal } from "../components/EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";
import substationTestSystem from "../assets/product-substation-test-system.png";
import earthResistivityTester from "../assets/product-earth-resistivity-tester.png";
import ctPtAnalyser from "../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from "../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from "../assets/product-earthing-safety-tools.png";
import partialDischargeTest from "../assets/product-partial-discharge-test.png";
import portablePdKit from "../assets/product-portable-pd-kit.png";

import primaryInjection from "../assets/product-primary-injection.png";

export const Route = createFileRoute("/industries/power-sector/transmission-segment")({
  head: () => ({
    meta: [
      { title: "Transmission Segment Testing Instruments — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Advanced testing, diagnostic and safety solutions for power transmission networks — Substation Test System, Earth & Resistivity testing, CT/PT analysis, earthing, line impedance and more.",
      },
      { property: "og:title", content: "Transmission Segment — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Premium instruments for transmission substations: Substation Test System, Earth & Resistivity testing, CT/PT, earthing safety and line impedance testing.",
      },
    ],
  }),
  component: TransmissionSegmentPage,
});

type Product = {
  name: string;
  category: string;
  img: string;
  features: string[];
};

const products: Product[] = [
  {
    name: "Substation Test System",
    category: "Power Sector / Transmission Segment",
    img: substationTestSystem,
    features: [
      "Multifunction substation maintenance & commissioning test system for current, voltage and power transformers",
      "Designed to perform primary tests requested in substations commissioning",
      "Allows to perform accurate tests on CTs, VTs, PTs and ground grid",
      "Variable output frequency: 15 – 500 Hz",
      "Power dissipation factor test with the optional module TD 5000",
      "2000V AC high-pot test",
      "PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report",
    ],
  },
  {
    name: "CT/PT Analyser",
    category: "Power Sector / Transmission Segment",
    img: ctPtAnalyser,
    features: [
      "Able to test CT with saturation voltage up to 2kV and till 30kV by applying DC indirect method",
      "Time saving testing: only 1 set up connection to perform all tests",
      "Ratio & Phase Error, Excitation, Resistance, Accuracy, Burden Test will be performed.",
      "CT Explorer function: able to find the nameplate data of the CT",
    ],
  },
  {
    name: "Step & Touch and Line impedance Test",
    category: "Power Sector / Transmission Segment",
    img: stepTouchLineImpedance,
    features: [
      "High current output from 1A to 105A",
      "performs the measurement of: soil resistivity, ground grid resistance, step and touch tests",
      "Short-circuit proof with 25 kAeff / 100 ms; 36 kAeff / 75 ms",
    ],
  },
  {
    name: "Earthing & Short-Circuiting devices, Voltage detectors",
    category: "Power Sector / Transmission Segment",
    img: earthingSafetyTools,
    features: [
      "Earthing and short-circuiting device available from low voltage to Extra High voltage",
      "Voltage detectors available from 1Kv to 420Kv",
      "Safety tools and accessories are available",
    ],
  },
  {
    name: "Primary injection test kit",
    category: "Power Sector / Transmission Segment",
    img: primaryInjection,
    features: [
      "High current output up to 7000 A",
      "Powerful output up to 35 KVA",
      "Low voltage breaker testing, CT testing",
    ],
  },
  {
    name: "Partial Discharge Test",
    category: "Power Sector / Transmission Segment",
    img: partialDischargeTest,
    features: [
      "One device for GIS & MV Switchgear, HV/MV cables, transformers, rotating machines.",
      "Ultra-Wide Band, fast integrated processing capability",
      "Multiple Connectivity (Wi-Fi, Fibre Optics, USB, Bluetooth)",
      "PD Pulse detector and waveform analyser.",
    ],
  },
  {
    name: "Earth & Resistivity Tester",
    category: "Power Sector / Transmission Segment",
    img: earthResistivityTester,
    features: [
      "Tester for all types of earth measurements, including pylon earth measurements (with the C.A 6474)",
      "Soil resistivity - earth coupling - ground potential - continuity & resistance",
      "3P measurement up to 10 kΩ and stray voltages up to 60 V RMS",
      "4P and selective 4P measurement",
      "Earth loop measurement with 2 clamps from 0.01Ω to 500Ω",
      "Ground potential measurement & Pylon earth measurement with the C.A 6474",
      "Soil resistivity measurement: calculates ρ using Wenner / Schlumberger methods",
      "PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report",
    ],
  },
];

function TransmissionSegmentPage() {
  const [productsList, setProductsList] = useState<Product[]>(products);

  const loadLive = () => {
    const deletedKeys = getDeletedProductKeys();
    fetchLiveProductsWithOverrides()
      .then((data) => {
        const matched = data.filter(
          (p) =>
            p.power_sector_category === "transmission-segment" ||
            p.powerSectorCategory === "transmission-segment" ||
            p.category?.toLowerCase().includes("transmission")
        );

        const result: Product[] = products
          .filter((item) => !isProductDeleted({ slug: item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") }, deletedKeys))
          .map((item) => ({ ...item }));

        for (const p of matched) {
          const pSlug = (p.slug || p.id || "").toLowerCase().trim();
          const pTitle = (p.name || p.title || "").toLowerCase().trim();

          const existingIdx = result.findIndex((item) => {
            const itemTitle = (item.name || "").toLowerCase().trim();
            const itemSlug = itemTitle.replace(/[^a-z0-9]+/g, "-");
            return (
              (pSlug && (itemSlug === pSlug || itemTitle.includes(pSlug))) ||
              (pTitle && itemTitle === pTitle)
            );
          });

          if (existingIdx !== -1) {
            const cur = result[existingIdx];
            result[existingIdx] = {
              ...cur,
              name: p.name || cur.name,
              category: "Power Sector / Transmission Segment",
              img: p.image && !String(p.image).includes("placeholder") ? p.image : cur.img,
              features: Array.isArray(p.features) && p.features.length > 0 ? p.features : cur.features,
            };
          } else {
            result.push({
              name: p.name,
              category: "Power Sector / Transmission Segment",
              img: p.image || "/assets/product-placeholder.png",
              features: Array.isArray(p.features) ? p.features : [],
            });
          }
        }

        setProductsList(result);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadLive();
    window.addEventListener("shylendra_products_changed", loadLive);
    window.addEventListener("storage", loadLive);
    return () => {
      window.removeEventListener("shylendra_products_changed", loadLive);
      window.removeEventListener("storage", loadLive);
    };
  }, []);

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
            <span className="text-white">Transmission Segment</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
            Power Sector / Transmission Segment
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
            Transmission Segment
          </h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            Shylendra Electronics supports the power transmission sector with advanced
            testing, diagnostic, measurement and safety solutions. These products help
            ensure reliable transmission infrastructure, accurate CT/PT analysis,
            partial discharge monitoring, earthing safety, line impedance testing and
            breaker/CT testing performance across substations and transmission networks.
          </p>
        </div>
      </section>

      {/* Intro text block */}
      <section className="bg-white py-10 md:py-12">
        <div className="container-page">
          <p className="max-w-4xl text-base leading-relaxed text-slate-600 md:text-[17px]">
            The transmission of electricity is greatly influenced by the voltage distribution across the transmission lines, which can only be achieved with proper voltage control, testing, and monitoring. To attain the ideal electricity transmission, the right equipment is a prerequisite for the organizations.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-slate-50">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsList.map((p, index) => (
              <ProductCard key={p.name} p={p} index={index} />
            ))}
          </div>
        </div>
      </section>

 {/* CTA */}
 <section className="bg-[#061A30] py-16 text-white">
 <div className="container-page flex flex-col items-center gap-6 text-center">
 <h2 className="font-display text-2xl font-bold md:text-3xl">
 Need help selecting the right transmission testing product?
 </h2>
 <p className="max-w-2xl text-white/80">
 Our engineers will help you shortlist the ideal instrument for your
 substation or transmission network requirement.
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
 const [modalOpen, setModalOpen] = useState(false);
 return (
 <>
 <article
 ref={ref}
 className={`ts-card ${inView ?"in-view" :""} group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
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
 <CheckCircle2 className="ts-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
 <span>{f}</span>
 </li>
 ))}
 </ul>
 <div className="mt-6 flex flex-col gap-2 pt-2 sm:flex-row">
 <button
 type="button"
 onClick={() => setModalOpen(true)}
 className="flex-1 rounded-md bg-[#E71920] px-3 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B01218] hover:shadow-[0_10px_20px_-8px_rgba(231,25,32,0.6)] cursor-pointer"
 >
 Enquire Now
 </button>
 </div>
 </div>
 <style>{`
 @keyframes tsFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes tsCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .ts-card.in-view { animation: tsFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .ts-card:hover .ts-check { animation: tsCheckPulse 0.9s ease-in-out infinite; }
 `}</style>
 </article>

 <EnquiryModal
   isOpen={modalOpen}
   onClose={() => setModalOpen(false)}
   productName={p.name}
   productCategory={p.category}
   price="Contact for OEM Price"
 />
 </>
 );
}
