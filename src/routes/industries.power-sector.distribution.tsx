import { useEffect, useRef, useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { EnquiryModal } from"../components/EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";
import insulationTester1kv from"../assets/product-insulation-tester-1kv.png";
import earthTester from"../assets/product-earth-tester.png";
import powerQualityAnalyser from"../assets/product-power-quality-analyser.png";
import acDcCurrentClamp from "../assets/product-ac-dc-current-clamp.png";

export const Route = createFileRoute("/industries/power-sector/distribution")({
 head: () => ({
 meta: [
 { title:"Distribution Testing Instruments — Shylendra Electronics" },
 {
 name:"description",
 content:
"Advanced testing and measurement solutions for power distribution networks — insulation, earthing, safety verification, AC-DC current clamps and preventive maintenance.",
 },
 { property:"og:title", content:"Distribution — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Premium instruments for power distribution: insulation testing, earthing analysis, AC-DC current clamps and safety verification.",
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
"Insulation measurement is possible in manual mode, locked mode or programmed-duration mode with the timer",
"CA 6528 indicates the test results instantaneously: the screen turns red if the threshold is overrun",
"Voltage: 0 to 700 VAC/DC, Insulation: up to 11 GΩ",
"Automatic voltage detection",
"Compliant with IEC 61557-1-2-4-10",
 ],
 },
 {
 name:"Earth Tester",
 category:"Power Sector / Distribution",
 img: earthTester,
 features: [
"Measurement starting from 0.001Ω upto 100kΩ",
"For soil resistivity measurements, simply program the distances used for the measurement and the instrument automatically calculates r using the Wenner or Schlumberger methods.",
"Adjustment of the measurement frequency between 41 Hz and 512 Hz (3P & 4P measurements)",
"5 in 1: Earth • Selective earth• Resistivity • Coupling • Continuity",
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
 {
  name: "AC-DC Current Clamp",
  category: "Power Sector / Distribution",
  img: acDcCurrentClamp,
  features: [
    "Measurement range : 100mA-100A peak",
    "Bandwidth : 100 kHz (-3 dB)",
    "Clamping diameter 11.8 mm",
    "Precision AC and DC current waveform measurement",
  ],
 },
];

function DistributionPage() {
  const [productsList, setProductsList] = useState<Product[]>(products);

  const loadLive = () => {
    const deletedKeys = getDeletedProductKeys();
    fetchLiveProductsWithOverrides()
      .then((data) => {
        const matched = data.filter(
          (p) =>
            p.power_sector_category === "distribution" ||
            p.powerSectorCategory === "distribution" ||
            p.category?.toLowerCase().includes("distribution")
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
              category: "Power Sector / Distribution",
              img: p.image && !String(p.image).includes("placeholder") ? p.image : cur.img,
              features: Array.isArray(p.features) && p.features.length > 0 ? p.features : cur.features,
            };
          } else {
            result.push({
              name: p.name,
              category: "Power Sector / Distribution",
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
 const [modalOpen, setModalOpen] = useState(false);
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
 return (
 <>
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
 @keyframes dsFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
 @keyframes dsCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
 .ds-card.in-view { animation: dsFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
 .ds-card:hover .ds-check { animation: dsCheckPulse 0.9s ease-in-out infinite; }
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
