import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, TrainFront, ShieldCheck, Zap, Download } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { EnquiryModal } from "../components/EnquiryModal";
import relayRdso from "../assets/product-relay-rdso.png";
import irTester5kv from "../assets/product-ir-tester-5kv.png";
import microOhmMeter from "../assets/product-micro-ohm-meter.png";
import clampEarthTester from "../assets/product-clamp-earth-tester.png";
import tietzschVd from "../assets/product-tietzsch.png";

export const Route = createFileRoute(
  "/industries/railways-metro/railway-application",
)({
  head: () => ({
    meta: [
      { title: "Railway Application Testing Solutions — RDSO Compliant | Shylendra Electronics" },
      {
        name: "description",
        content:
          "RDSO specification relay testing, 5kV insulation resistance testing, micro-ohm meters, clamp-on earth testers, and voltage detectors for Indian Railways.",
      },
      { property: "og:title", content: "Railway Application — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Complete suite of testing and measurement instruments for Indian Railways signalling, traction power, track maintenance and substation compliance.",
      },
    ],
  }),
  component: RailwayApplicationPage,
});

type RailwayProduct = {
  name: string;
  category: string;
  slug: string;
  img: string;
  features: string[];
  specs: { label: string; value: string }[];
};

const railwayProducts: RailwayProduct[] = [
  {
    name: "Relay Testing as per RDSO Specification",
    category: "Railways / Railway Application",
    slug: "relay-testing-rdso-specification",
    img: relayRdso,
    features: [
      "Two current outputs and high power at 15 Hz",
      "Max current output: 250 A",
      "Max AC voltage output: 250 V and DC voltage of 300V",
    ],
    specs: [
      { label: "Specification", value: "RDSO Compliant" },
      { label: "Current Outputs", value: "Two outputs (high power at 15 Hz)" },
      { label: "Max Current", value: "250 A" },
      { label: "Max AC Voltage", value: "250 V" },
      { label: "Max DC Voltage", value: "300 V" },
    ],
  },
  {
    name: "Insulation Resistance Tester",
    category: "Railways / Railway Application",
    slug: "insulation-resistance-tester",
    img: irTester5kv,
    features: [
      "Measurement range: 10 kΩ to 10 TΩ & test voltages 40-5100V",
      "Step voltage function suitable for testing old motor/generators",
      "DAR, PI and DD quality ratios calculated automatically.",
      "Calculate resistance at reference temperature",
    ],
    specs: [
      { label: "Measurement Range", value: "10 kΩ to 10 TΩ" },
      { label: "Test Voltages", value: "40–5100 V" },
      { label: "Step Function", value: "Suitable for old motors/generators" },
      { label: "Quality Ratios", value: "DAR, PI, DD automatic" },
      { label: "Temperature", value: "Reference-temp calculation" },
    ],
  },
  {
    name: "Micro Ohm Meter",
    category: "Railways / Railway Application",
    slug: "micro-ohm-meter",
    img: microOhmMeter,
    features: [
      "Measurement ranges from 2mΩ to 20kΩ",
      "4.3\" colour TFT display w/ backlit",
      "Best Measurement Accuracy of 0.03 %",
      "Resolution 0.1 µΩ on 2 mΩ range.",
      "Mains cum Battery operated. Inbuilt thermal paper printer",
    ],
    specs: [
      { label: "Measurement Range", value: "2 mΩ to 20 kΩ" },
      { label: "Display", value: "4.3\" colour TFT (backlit)" },
      { label: "Accuracy", value: "0.03%" },
      { label: "Resolution", value: "0.1 µΩ on 2 mΩ range" },
      { label: "Power & Printer", value: "Mains + battery / Thermal printer" },
    ],
  },
  {
    name: "Clamp-on Earth Tester",
    category: "Railways / Railway Application",
    slug: "clamp-on-earth-tester",
    img: clampEarthTester,
    features: [
      "Easy to measure loop impedance in a parallel earth network",
      "Measurement of loop impedances from 0.01Ω to 1500Ω",
      "Current measurements from 0.2mA to 40A",
    ],
    specs: [
      { label: "Loop Impedance", value: "0.01 Ω to 1500 Ω" },
      { label: "Current Range", value: "0.2 mA to 40 A True-RMS" },
      { label: "Testing Method", value: "Parallel earth network" },
      { label: "Application", value: "Railway earthing & earth-loop" },
    ],
  },
  {
    name: "Tietzsch",
    category: "Railways / Railway Application",
    slug: "tietzsch",
    img: tietzschVd,
    features: [
      "It is particularly suitable for quickly and reliably determining the voltages between the overhead line and the rail of railway systems and voltages in switchgears",
      "Surge voltage strength > 200 kV due to moulded protective resistors",
      "The voltage level and frequency are displayed on the large display",
    ],
    specs: [
      { label: "Primary Application", value: "Overhead line to rail voltage" },
      { label: "Switchgear Application", value: "Voltage in switchgears" },
      { label: "Surge Strength", value: "> 200 kV" },
      { label: "Surge Protection", value: "Moulded protective resistors" },
      { label: "Display", value: "Voltage level & frequency" },
    ],
  },
];

function RailwayApplicationPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; category?: string }>({
    name: "",
    category: "",
  });

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#061A30] text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container-page relative py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-[#00D4FF]">Home</Link>
            <span>/</span>
            <Link to="/industries" className="hover:text-[#00D4FF]">Industries</Link>
            <span>/</span>
            <Link to="/industries/railways-metro" className="hover:text-[#00D4FF]">Railways</Link>
            <span>/</span>
            <span className="text-[#00D4FF]">Railway Application</span>
          </nav>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#00D4FF]">
            Railways / Railway Application
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
            Railway Application
          </h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#00D4FF]" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            Reliable testing and measurement solutions for mainline Indian Railways applications — 
            including RDSO specification relay testing, high-voltage insulation profiling, rail bond micro-ohm 
            continuity, ground loop impedance and non-contact overhead line detection.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/industries/railways-metro/metro-railways"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
            >
              <TrainFront className="h-3.5 w-3.5 text-[#00D4FF]" />
              View Metro Railways (3rd Rail)
            </Link>
            <Link
              to="/industries/railways-metro"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
            >
              All Railways Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-[#F8FAFC] py-20 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#0050FF]">
              Equipment &amp; Instruments
            </p>
            <h2 className="font-display text-2xl font-bold text-[#061A30] md:text-4xl">
              Railway Application Products &amp; Specifications
            </h2>
            <p className="mt-4 text-sm text-[#475569] md:text-base">
              All testing equipment conforms strictly to railway safety norms and technical specifications.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {railwayProducts.map((p) => (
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
                    {p.category.split("/")[1]?.trim() || "Railway"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-[#061A30] leading-snug">
                    {p.name}
                  </h3>

                  {/* Technical Spec Chips */}
                  <div className="mt-4 space-y-1 rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs">
                    {p.specs.slice(0, 3).map((s) => (
                      <div key={s.label} className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-500">{s.label}:</span>
                        <span className="font-bold text-[#061A30] text-right truncate max-w-[170px]">{s.value}</span>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 flex-1">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0050FF]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="flex-1 rounded-lg bg-[#061A30] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#0050FF]"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct({ name: p.name, category: p.category });
                        setModalOpen(true);
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#061A30] transition hover:bg-[#0050FF] hover:text-white cursor-pointer"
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

      {/* CTA Section */}
      <section className="bg-[#061A30] py-16 text-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Require RDSO-Compliant Railway Testing Kits?
            </h3>
            <p className="mt-2 text-sm text-white/75">
              Contact our application engineers for product demonstrations, technical compliance and NABL traceable calibration.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-full bg-[#E71920] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#B01218] shadow-lg shadow-red-500/30"
          >
            Request Quotation <ArrowRight className="ml-1 inline h-4 w-4" />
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
