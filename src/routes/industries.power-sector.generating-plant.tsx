import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { EnquiryModal } from "../components/EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";
import cbKit from "../assets/product-circuit-breaker-kit.png";
import tanDelta from "../assets/product-tan-delta-kit.png";
import relayKit from "../assets/product-drts64.png";
import dcMicroOhmmeter from "../assets/product-dc-micro-ohmmeter.png";
import windingResistance from "../assets/product-winding-resistance.png";
import irTester15kv from "../assets/product-ir-tester-15kv.png";

export const Route = createFileRoute("/industries/power-sector/generating-plant")({
  head: () => ({
    meta: [
      { title: "Generating Plant Testing Instruments — Shylendra Electronics" },
      {
        name: "description",
        content:
          "High-accuracy testing kits and measuring instruments for power plant transformers, generators, breakers and rotating machines.",
      },
      { property: "og:title", content: "Generating Plant Testing Instruments — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Circuit breaker test kits and precision measuring instruments engineered for generating plant reliability and maintenance.",
      },
    ],
  }),
  component: GeneratingPlantPage,
});

type Product = {
  name: string;
  category: string;
  image?: string;
  img?: string;
  features: string[];
  description?: string;
};

const initialProducts: Product[] = [
  {
    name: "Circuit Breaker Test Kit",
    category: "Power Sector / Generating Plant",
    img: cbKit,
    features: [
      "ONE single connection set up to automatically perform all possible Circuit Breaker tests",
      "Up to 6 static and dynamic contact resistance measurement - 200A DC output each",
      "16 or 24 fully user configurable Main/PIR and auxiliary input contacts",
      "Library of standard test plans are available with the test set",
    ],
  },
  {
    name: "Capacitance and Tan Delta testing kit",
    category: "Power Sector / Generating Plant",
    img: tanDelta,
    features: [
      "Compact & lightweight ONE piece fully automatic test unit",
      "Output voltage up to 12 kV",
      "Variable output frequency: 1 to 500 Hz",
      "Compensating reactor for generator/motor testing",
      "Local control with large graphical display",
    ],
  },
  {
    name: "Relay testing kit",
    category: "Power Sector / Generating Plant",
    img: relayKit,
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
    name: "DC micro-ohmmeter 200A",
    category: "Power Sector / Generating Plant",
    img: dcMicroOhmmeter,
    features: [
      "Microprocessor-based, true DC microohmmeter designed for testing EHV circuit-breaker contact resistances",
      "Measure resistance values from 1 micro-ohm to 5 ohms",
      "Selectable true DC test current from 1A to 200A",
    ],
  },
  {
    name: "Winding Resistance Test set",
    category: "Power Sector / Generating Plant",
    img: windingResistance,
    features: [
      "Selectable test current from 1A to 25A",
      "1 micro-ohm to 2000 Ohms",
      "Dual resistance-reading input channels for simultaneously measuring two winding resistances",
      "Demagnetizes transformer after test",
    ],
  },
  {
    name: "Insulation Resistance tester from 1kV to 15kV",
    category: "Power Sector / Generating Plant",
    img: irTester15kv,
    features: [
      "Wide measurement range from 10 kΩ to 30 TΩ / test voltage from 40V - 15kV",
      "3 filters to optimize measurement stability",
      "Automatic calculation of DAR / PI / DD / ΔR (ppm/V) ratios.",
      "Large backlit LCD screen with bargraph and graphs",
    ],
  },
];

function GeneratingPlantPage() {
  const [productsList, setProductsList] = useState<Product[]>(initialProducts);

  const loadLive = () => {
    const deletedKeys = getDeletedProductKeys();
    fetchLiveProductsWithOverrides()
      .then((data) => {
        const result: Product[] = initialProducts
          .filter((item) => !isProductDeleted({ slug: item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") }, deletedKeys))
          .map((item) => ({ ...item }));

        const matched = data.filter(
          (p) =>
            p.power_sector_category === "generating-plant" ||
            p.powerSectorCategory === "generating-plant" ||
            p.category?.toLowerCase().includes("generating plant") ||
            [
              "Circuit Breaker Test Kit",
              "Capacitance and Tan Delta testing kit",
              "Relay test kit",
              "DC micro-ohmmeter 200A",
              "Winding Resistance Test set",
              "Insulation Resistance tester from 1kV to 15kV",
            ].some((n) => p.name?.toLowerCase().includes(n.toLowerCase()))
        );

        for (const p of matched) {
          const pTitle = (p.name || p.title || "").toLowerCase().trim();
          const pSlug = (p.slug || p.id || "").toLowerCase().trim();
          const existingIdx = result.findIndex((item) => {
            const itemTitle = (item.name || "").toLowerCase().trim();
            const itemSlug = itemTitle.replace(/[^a-z0-9]+/g, "-");
            return (pTitle && itemTitle === pTitle) || (pSlug && itemSlug === pSlug);
          });
          if (existingIdx !== -1) {
            const cur = result[existingIdx];
            result[existingIdx] = {
              ...cur,
              name: p.name || cur.name,
              img: p.image && !String(p.image).includes("placeholder") ? p.image : cur.img,
              description: p.description || cur.description,
              features: Array.isArray(p.features) && p.features.length > 0 ? p.features : cur.features,
            };
          } else {
            result.push({
              name: p.name,
              category: "GENERATING PLANT",
              img: p.image || p.img || "/assets/product-placeholder.png",
              description: p.description,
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
            <span className="text-white">Generating Plant</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#E71920]">
            Power Sector / Generating Plant
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
            Generating Plant Testing Instruments
          </h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            For generating an efficient amount of energy from power plants, all power
            transformers, generators, and rotating machines need to be fully operational.
            To keep these systems updated and maintained, they must be checked and tested
            frequently with enhanced precision. Shylendra Electronics provides
            high-accuracy testing kits and measuring instruments to ensure high performance.
          </p>
        </div>
      </section>

      {/* Intro text block */}
      <section className="bg-white py-10 md:py-12">
        <div className="container-page">
          <p className="max-w-4xl text-base leading-relaxed text-slate-600 md:text-[17px]">
            For generating an efficient amount of energy from power plants, all power transformers, generators, and rotating machines need to be fully operational. Therefore in order to keep the systems updated and maintained, they need to be checked and tested frequently and with enhanced precision.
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
      { threshold: 0.2 }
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
      className={`gp-card ${inView ? "in-view" : ""} group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(11,27,51,0.15)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E71920]/60 hover:shadow-[0_20px_45px_-15px_rgba(231,25,32,0.35)]`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-white">
        <img
          src={p.img || p.image || "/assets/product-placeholder.png"}
          alt={p.name}
          onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
          loading="lazy"
          className="max-h-full max-w-full object-contain p-6 transition duration-500 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#061A30] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
          Generating Plant
        </span>
      </div>
      <div className="flex flex-1 flex-col border-t border-[#E5E7EB] bg-[#F8FAFC] p-6 justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E71920]">
            {p.category}
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-[#061A30]">{p.name}</h3>
          {p.description && (
            <p className="mt-2 text-xs text-slate-600 leading-relaxed font-normal">
              {p.description}
            </p>
          )}
          {Array.isArray(p.features) && p.features.length > 0 && (
            <ul className="mt-4 space-y-2.5">
              {p.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-snug text-[#6B7280]">
                  <CheckCircle2 className="gp-check mt-0.5 h-4 w-4 shrink-0 text-[#E71920]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex-1 rounded-lg bg-[#E71920] px-3 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B01218] shadow-sm cursor-pointer"
          >
            Request Quote
          </button>
        </div>
      </div>
      <style>{`
        @keyframes gpFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes gpCheckPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
        .gp-card.in-view { animation: gpFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
        .gp-card:hover .gp-check { animation: gpCheckPulse 0.9s ease-in-out infinite; }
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
