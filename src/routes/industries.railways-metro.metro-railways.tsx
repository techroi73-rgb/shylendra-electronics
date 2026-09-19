import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { EnquiryModal } from "../components/EnquiryModal";
import thirdRailVde from "../assets/product-3rd-rail-vde.png";
import multisafeVd from "../assets/product-multisafe-vd.png";

export const Route = createFileRoute("/industries/railways-metro/metro-railways")({
  head: () => ({
    meta: [
      { title: "Metro Railways Testing Instruments — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Advanced voltage detection and safety testing tools for high-voltage electrified metro railway systems.",
      },
      { property: "og:title", content: "Metro Railways — Shylendra Electronics" },
      {
        property: "og:description",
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
  slug: string;
  img: string;
  features: string[];
  specs: { label: string; value: string }[];
};

const products: Product[] = [
  {
    name: "3rd Rail Voltage Detector (VDE)",
    category: "Railways / Metro Railways",
    slug: "3rd-rail-voltage-detector-vde",
    img: thirdRailVde,
    specs: [
      { label: "Voltage Range", value: "1100V AC / 1500V DC" },
      { label: "Detection", value: "Automatic voltage detection" },
      { label: "Surge Strength", value: "> 18 kV" },
    ],
    features: [
      "Nominal voltage range of 1100V AC / 1500V DC with automatic voltage detection.",
      "Surge voltage strength of >18KV",
      "LED indication colour coded. Magnet for secure contact",
    ],
  },
  {
    name: "Multisafe Voltage Detector",
    category: "Railways / Metro Railways",
    slug: "multisafe-voltage-detector",
    img: multisafeVd,
    specs: [
      { label: "Voltage Range", value: "50V-36kV AC/DC" },
      { label: "Detection", value: "Automatic recognition" },
      { label: "Surge Strength", value: "> 500 kV" },
    ],
    features: [
      "Nominal voltage range of 50V-36kV AC / DC with automatic voltage detection.",
      "Surge voltage strength of >500kV",
      "LED indication and buzzer function available.",
    ],
  },
];

function MetroRailwaysPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; category?: string }>({
    name: "",
    category: "",
  });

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
            <Link to="/industries/railways-metro" className="hover:text-[#E71920]">Railways &amp; Metro</Link>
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
            Metro Railways electrical system design must provide safe, reliable and stable power with efficient performance. Shylendra Electronics provides enhanced voltage detection tools to detect electrical potential between the third rail and ground on high-voltage electrified transit systems.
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
              Metro Railways Products
            </h2>
            <p className="mt-4 text-sm text-[#475569] md:text-base">
              Explore specialised testing equipment and safety solutions for metro and third-rail applications.
            </p>
            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#E71920]" />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 max-w-3xl mx-auto">
            {products.map((p) => (
              <article
                key={p.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex h-60 items-center justify-center bg-slate-50 p-6">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#061A30] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    METRO RAILWAYS
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-[#061A30] leading-snug">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#E71920]">
                    Metrel
                  </p>

                  <div className="mt-4 space-y-1 rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs">
                    {p.specs.map((s) => (
                      <div key={s.label} className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-500">{s.label}:</span>
                        <span className="font-bold text-[#061A30] text-right truncate max-w-[170px]">{s.value}</span>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 flex-1">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E71920]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="flex-1 rounded-lg bg-[#061A30] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E71920]"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct({ name: p.name, category: p.category });
                        setModalOpen(true);
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#061A30] transition hover:bg-[#E71920] hover:text-white cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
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
            Our engineers will help you shortlist the ideal instrument for your metro or electrified transit network.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#E71920] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B01218]"
          >
            Talk to an Expert <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedProduct.name}
        productCategory={selectedProduct.category}
      />
    </SiteLayout>
  );
}
