import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Send,
  ShieldCheck,
  Zap,
  Gauge,
  Radio,
  AlertTriangle,
  FlaskConical,
  Cpu,
  Activity,
  Train,
  Printer,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { EnquiryModal } from "../components/EnquiryModal";

/* ─── Asset imports ─────────────────────────────────────────── */
import heroBg from "../assets/hero-bg-banner.png";
/* Section 1 – IS Multimeter */
import imgIsMultimeter from "../assets/product-pr-is-multimeter.png";
import imgMtx3297ex from "../assets/product-mtx-3297ex.png";
/* Section 2 – IS Insulation Tester */
import imgIsInsulation from "../assets/product-pr-insulation.png";
import imgExCertMarking from "../assets/ex-cert-marking.png";
/* Section 3 – Digital Voltage Testers */
import imgVoltTester from "../assets/product-dsp-volt-tester.png";
import imgTelescopicTester from "../assets/product-multisafe-vd.png";
/* Section 4 – Machine / Switchboard Tester */
import imgSwitchboardTester from "../assets/product-multitester.png";

/* ─── Route definition ──────────────────────────────────────── */
export const Route = createFileRoute("/industries/special-solutions")({
  head: () => ({
    meta: [
      {
        title:
          "Special Solutions | Intrinsically Safe and High-Voltage Testers — Shylendra Electronics",
      },
      {
        name: "description",
        content:
          "Explore intrinsically safe multimeters, insulation testers, digital voltage testers up to 36 kV, railway voltage testers and machine and switchboard testing solutions.",
      },
      {
        property: "og:title",
        content:
          "Special Solutions | Intrinsically Safe and High-Voltage Testers — Shylendra Electronics",
      },
      {
        property: "og:description",
        content:
          "Intrinsically safe Ex-certified instruments and high-voltage testers for hazardous environments, railways, machines and electrical switchboards.",
      },
    ],
  }),
  component: SpecialSolutionsPage,
});

/* ─── Smooth-scroll utility ─────────────────────────────────── */
const NAVBAR_OFFSET = 100; // px – sticky navbar height

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}

/* ─── Page ──────────────────────────────────────────────────── */
function SpecialSolutionsPage() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({
    name: "Special Solutions Equipment",
    category: "Special Solutions",
  });

  const handleEnquire = (name: string, category = "Special Solutions") => {
    setSelectedProduct({ name, category });
    setEnquiryModalOpen(true);
  };

  return (
    <SiteLayout>
      {/* ── Hero ── */}
      <PageHero
        bgImage={heroBg}
        eyebrow="SPECIALIZED TESTING TECHNOLOGY"
        title="Special Solutions"
        description="Advanced electrical testing and measurement solutions designed for hazardous environments, high-voltage applications, railway systems, machines and electrical switchboards."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: "Special Solutions" },
        ]}
      >
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="#enquiry"
            className="inline-flex h-[46px] items-center gap-2 rounded-md bg-gradient-to-b from-[#E71920] to-[#B01218] px-6 text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(231,25,32,0.7)] transition hover:-translate-y-0.5"
          >
            Request a Technical Consultation
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex h-[46px] items-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 text-[13px] font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            Contact Our Team
          </Link>
        </div>
      </PageHero>

      {/* ── Section 1 – Intrinsically Safe Multimeter ── */}
      <SectionMultimeter onEnquire={handleEnquire} />

      {/* ── Section 2 – Intrinsically Safe Insulation Tester ── */}
      <SectionInsulationTester onEnquire={handleEnquire} />

      {/* ── Section 3 – Digital Voltage Testers ── */}
      <SectionVoltageTesters onEnquire={handleEnquire} />

      {/* ── Section 4 – Machine & Switchboard Testers ── */}
      <SectionSwitchboardTesters onEnquire={handleEnquire} />

      {/* ── Enquiry ── */}
      <EnquirySection />

      {/* ── Popup Enquiry Modal ── */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        productName={selectedProduct.name}
        productCategory={selectedProduct.category}
      />
    </SiteLayout>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 1 — INTRINSICALLY SAFE MULTIMETER
═══════════════════════════════════════════════════════════════ */
const multimeterSpecs = [
  "MULTIMETER – INTRINSICALLY SAFE (Ex certified) with ATEX/IEC Ex IIC (gas) 0, 1, 2, IIIC (dust) 20, 21, 22 and Mines M1",
  "VLowZ low-impedance voltage measurement in the presence of \"stray\" disturbance voltages.",
  "Low-pass filter for measuring the PWM signal",
  "1µV resolution for voltage and 0.01 µA resolution for current",
  "60,000-count display resolution",
  "100 kHz bandwidth",
  "Secure terminal strip with clear indication of the connections to avoid any risk of error",
  "After using the Multimeter in a non-hazardous zone, it is not necessary to wait before using it in an explosive zone",
];

function SectionMultimeter({ onEnquire }: { onEnquire: (name: string, category?: string) => void }) {
  return (
    <section
      id="intrinsically-safe-multimeter"
      className="scroll-mt-28 bg-white py-16 md:py-20"
    >
      <div className="container-page">
        {/* Label */}
        <div className="flex items-center gap-2 mb-2">
          <span className="h-1 w-8 rounded-full bg-[#E82027]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E82027]">
            Ex Certified
          </p>
        </div>

        <h2 className="font-display text-[28px] font-extrabold text-[#071D49] md:text-[36px]">
          Multimeter – Intrinsically Safe
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left – product image & MTX 3297Ex Zones Card */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <div className="group flex h-[380px] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5EE] bg-[#F7F9FC] p-8 shadow-sm md:h-[440px]">
              <img
                src={imgIsMultimeter}
                alt="Multimeter – Intrinsically Safe (MTX 3297Ex)"
                loading="eager"
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* 2nd attached image typed out as native UI card */}
            <div className="w-full max-w-[360px] rounded-2xl border border-slate-300 bg-[#D4D8DE] p-5 shadow-sm text-slate-900">
              <h3 className="font-display text-[26px] font-black tracking-tight text-slate-950">
                The MTX 3297Ex
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[14px] font-extrabold text-slate-900">
                <span>is certified as</span>
                {/* Ex badge */}
                <span className="inline-flex items-center justify-center rounded-md border border-slate-900 bg-amber-400 px-1.5 py-0.5 text-[12px] font-black text-slate-950 shadow-2xs">
                  ⟨Ex⟩
                </span>
                <span>and</span>
                {/* IECEx badge */}
                <span className="inline-flex items-center justify-center rounded bg-[#00509E] px-1.5 py-0.5 text-[11px] font-black tracking-wider text-white shadow-2xs">
                  IECEx
                </span>
              </div>
              <p className="mt-1 text-[13.5px] font-extrabold text-slate-900">
                for the following zones:
              </p>

              <div className="mt-4 space-y-3.5">
                {/* Zone 1: Gas */}
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2B3A4A] text-white shadow-xs">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 21v-7a2 2 0 012-2h3v9M9 12l4-3v12M13 15l4-3v9" />
                      <path d="M7 6c0-1.5 1.5-2 2-3 1 1 2 1.5 2 3a2 2 0 01-4 0z" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-[14px] font-bold text-slate-900">
                    IIC (gas) <span className="font-black text-[#E82027]">0</span>, 1 and 2
                  </p>
                </div>

                {/* Zone 2: Dust */}
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2B3A4A] text-white shadow-xs">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="3" fill="currentColor" />
                      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                    </svg>
                  </div>
                  <p className="text-[14px] font-bold text-slate-900">
                    IIIC (dust) <span className="font-black text-[#E82027]">20</span>, 21 and 22
                  </p>
                </div>

                {/* Zone 3: Mines */}
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2B3A4A] text-white shadow-xs">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M14.5 9.5l5-5m-15 15l5-5" />
                      <path d="M6 6l12 12M5 11l6-6M13 19l6-6" />
                    </svg>
                  </div>
                  <p className="text-[14px] font-bold text-slate-900">
                    Mines <span className="font-black text-[#E82027]">M1</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right – content */}
          <div className="lg:col-span-7">
            <ul className="space-y-3.5">
              {multimeterSpecs.map((s, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[14.5px] leading-relaxed text-slate-700 font-medium"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#E82027]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onEnquire("Multimeter – Intrinsically Safe (MTX 3297Ex)", "Special Solutions / Intrinsically Safe")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#061A30] hover:bg-[#E82027] px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 2 — INTRINSICALLY SAFE INSULATION TESTER
═══════════════════════════════════════════════════════════════ */
const insulationSpecs = [
  "ISO 1Ex Ex-proof version",
  "Designed in accordance with EN 60079-0:2018",
  "Designed in accordance with EN 60079-11:2012",
  "Voltage range up to 500 V",
  "Resistance measurement range from 1 kΩ to 20 GΩ",
];

function SectionInsulationTester({ onEnquire }: { onEnquire: (name: string, category?: string) => void }) {
  return (
    <section
      id="intrinsically-safe-insulation-tester"
      className="scroll-mt-28 bg-[#F7F9FC] py-16 md:py-20"
    >
      <div className="container-page">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-1 w-8 rounded-full bg-[#E82027]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E82027]">
            Ex Certified
          </p>
        </div>
        <h2 className="font-display text-[28px] font-extrabold text-[#071D49] md:text-[36px]">
          Intrinsically Safe Insulation Tester
        </h2>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-slate-600">
          Designed for safe insulation resistance testing in potentially explosive
          industrial environments.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Product Image & Ex-Proof Certification (Displays 1st on mobile) */}
          <div className="order-1 lg:order-2 flex flex-col items-center gap-6">
            <div className="group flex h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5EE] bg-white p-6 shadow-sm md:h-[360px]">
              <img
                src={imgIsInsulation}
                alt="Intrinsically safe Ex-proof insulation tester"
                loading="lazy"
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Ex cert visual image */}
            <div className="flex h-[110px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#DDE5EE] bg-white p-4 shadow-sm md:h-[130px]">
              <img
                src={imgExCertMarking}
                alt="Ex Certification Marking: I M2 (M1) Ex ib [ia Ma] I Mb / II 2G Ex ib IIB T4 Gb"
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Technical Specifications & Enquire Button (Displays 2nd on mobile) */}
          <div className="order-2 lg:order-1">
            {/* Spec list */}
            <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.2em] text-[#071D49]">
              Technical Specifications
            </p>
            <ul className="space-y-3">
              {insulationSpecs.map((s, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-[#DDE5EE] bg-white px-4 py-3 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E82027]" />
                  <span className="text-[13.5px] leading-relaxed text-slate-700">
                    {s}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={() => onEnquire("Intrinsically Safe Insulation Tester", "Special Solutions / Intrinsically Safe")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#061A30] hover:bg-[#E82027] px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 3 — DIGITAL VOLTAGE TESTERS BEYOND 1000 V / 36 kV
═══════════════════════════════════════════════════════════════ */
const featureCards = [
  { Icon: Gauge, title: "Precise Voltage Display", desc: "Numerical voltage readout for definitive measurements." },
  { Icon: AlertTriangle, title: "Dangerous-Voltage LED", desc: "Clear LED indication alerts operator of hazardous live voltage." },
  { Icon: ShieldCheck, title: "CAT IV 600 V", desc: "Highest safety category for utility and industrial environments." },
  { Icon: CheckCircle2, title: "VDE Certified", desc: "Independently tested and certified to VDE standards." },
  { Icon: Zap, title: "Up to 36 kV AC/DC", desc: "HS series covers 6 V to 36 kV AC/DC in three models." },
  { Icon: Activity, title: "300 kV Surge Tested", desc: "HS-11 surge-voltage tested up to 300 kV for maximum reliability." },
  { Icon: Radio, title: "Acoustic Warning", desc: "Audible alarm for dangerous voltage presence." },
  { Icon: Train, title: "Railway Application", desc: "Telescopic model available for rail and OHE voltage testing." },
];

const voltageTesterSpecs = [
  "2 pole testers with precise display of the voltage 1 V up to 1200 V AC / 0,01 up to 1500 V DC in DSP series",
  "clear LED indicator for dangerous voltage. CAT IV 600 V – VDE certified",
  "HS series from 6V – 36kV AC/DC in 3 models. Surge voltage tested upto 300kV (HS-11)",
  "Moulded protective impedance reduces high voltage to harmless value of 5V",
  "Acoustic warning of dangerous voltage",
  "Also available Telescopic voltage tester for RAILWAY application",
];

function SectionVoltageTesters({ onEnquire }: { onEnquire: (name: string, category?: string) => void }) {
  return (
    <section
      id="digital-high-voltage-testers"
      className="scroll-mt-28 bg-white py-16 md:py-20"
    >
      <div className="container-page">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-1 w-8 rounded-full bg-[#E82027]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E82027]">
            High-Voltage Testing
          </p>
        </div>
        <h2 className="font-display text-[28px] font-extrabold text-[#071D49] md:text-[36px]">
          Digital Voltage Testers Beyond 1000 V and up to 36 kV AC/DC
        </h2>

        {/* Product images + specs row */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left – images */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="group flex h-[190px] items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5EE] bg-[#F7F9FC] p-4 shadow-sm md:h-[210px]">
              <img
                src={imgVoltTester}
                alt="MultiSafe DSP 4 Two-Pole Digital Voltage Tester"
                loading="lazy"
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="group flex h-[190px] items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5EE] bg-[#F7F9FC] p-4 shadow-sm md:h-[210px]">
              <img
                src={imgTelescopicTester}
                alt="HS Series Telescopic Voltage Tester for Railway & High Voltage"
                loading="lazy"
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right – specs */}
          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {voltageTesterSpecs.map((s, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[14.5px] leading-relaxed text-slate-700 font-medium"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#E82027]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onEnquire("Digital Voltage Testers (DSP & HS Series up to 36 kV)", "Special Solutions / High Voltage")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#061A30] hover:bg-[#E82027] px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 4 — MACHINE & ELECTRICAL SWITCHBOARD TESTERS
═══════════════════════════════════════════════════════════════ */
const switchboardSpecs = [
  "Dielectric testing with 5000V AC",
  "IR testing up to 50G at 1000 V DC",
  "Continuity testing with 25A AC",
  "Voltage, Current, PF, Harmonic and power measurement",
  "Leakage current measurement",
  "RCD and ELCB checking",
  "Automatic printing of Pass/Fail sticker",
  "2-wire/4-wire continuity, 0.1 A, 0.2 A, 10 A; voltage drop ∆U, 25 A",
];

const ca6163Columns = [
  [
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <path d="M14 11h12a2 2 0 012 2v18a2 2 0 01-2 2H14a2 2 0 01-2-2V13a2 2 0 012-2z" fill="#fff" opacity="0.9" />
          <rect x="17" y="9" width="6" height="3" rx="1" fill="#0077AA" />
          <circle cx="19" cy="21" r="3.5" stroke="#009FE3" strokeWidth="1.5" fill="#fff" />
          <path d="M21.5 23.5L25 27" stroke="#009FE3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      text: "Visual inspections",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="20" y="26" fill="#fff" fontSize="16" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">MΩ</text>
        </svg>
      ),
      text: "Insulation",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="20" y="26" fill="#fff" fontSize="17" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">HV</text>
        </svg>
      ),
      text: "Dielectric test",
    },
  ],
  [
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="14" y="23" fill="#fff" fontSize="13" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">HV</text>
          <path d="M23 27L29 17h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      text: "Dielectric ramp test",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <rect x="9" y="11" width="10" height="18" rx="1.5" stroke="#fff" strokeWidth="1.5" />
          <circle cx="14" cy="16" r="1.5" fill="#fff" />
          <circle cx="14" cy="22" r="1.5" fill="#fff" />
          <path d="M23 26c2-4 4-7 8-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      ),
      text: "RCD ramp test",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <rect x="9" y="11" width="10" height="18" rx="1.5" stroke="#fff" strokeWidth="1.5" />
          <circle cx="14" cy="16" r="1.5" fill="#fff" />
          <circle cx="14" cy="22" r="1.5" fill="#fff" />
          <path d="M23 26h3V19h4v7h3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
      text: "RCD pulse test",
    },
  ],
  [
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="16" y="26" fill="#fff" fontSize="19" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Z</text>
          <text x="28" y="28" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">s</text>
        </svg>
      ),
      text: "Loop impedance",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="16" y="26" fill="#fff" fontSize="19" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Z</text>
          <text x="28" y="28" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">i</text>
        </svg>
      ),
      text: "Line impedance",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="20" y="27" fill="#fff" fontSize="20" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">W</text>
        </svg>
      ),
      text: "Single-phase and three-phase power",
    },
  ],
  [
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="20" y="14" fill="#fff" fontSize="10" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">W</text>
          <path d="M8 24h6c2-4 4-4 6 0s4 4 6 0h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      ),
      text: "Power values and leakage (CA 6163)",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <text x="14" y="26" fill="#fff" fontSize="16" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Ω</text>
          <circle cx="23" cy="22" r="1.5" fill="#fff" />
          <path d="M26 19a4 4 0 010 6M29 16a8 8 0 010 12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      ),
      text: "2/4-wire continuity; 0.1 A, ∆U voltage drop, 25 A",
    },
    {
      badge: (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg shadow-xs" fill="none">
          <rect width="40" height="40" rx="8" fill="#009FE3" />
          <path d="M14 13v12M9 25h10M11 28h6M13 31h2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <text x="27" y="25" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="system-ui, sans-serif">PE</text>
        </svg>
      ),
      text: "Direct leakage current",
    },
  ],
];

function SectionSwitchboardTesters({ onEnquire }: { onEnquire: (name: string, category?: string) => void }) {
  return (
    <section
      id="machine-switchboard-testers"
      className="scroll-mt-28 bg-[#F7F9FC] py-16 md:py-20"
    >
      <div className="container-page">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-1 w-8 rounded-full bg-[#E82027]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E82027]">
            All-in-One Testing
          </p>
        </div>
        <h2 className="font-display text-[28px] font-extrabold text-[#071D49] md:text-[36px]">
          Machine and Electrical Switchboard Testers
        </h2>

        {/* "Why carry many" callout */}
        <div className="mt-6 overflow-hidden rounded-2xl border-l-4 border-[#E82027] bg-white p-6 shadow-sm md:p-7">
          <p className="font-display text-[18px] font-extrabold leading-snug text-[#071D49] md:text-[22px]">
            <span className="text-[#E82027]">WHY</span> carry multiple
            instruments
            <br />
            <span className="text-[#E82027]">WHEN</span> testing can be done in
            <br />
            <span className="text-[#E82027]">ONE INSTRUMENT</span>
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left – product image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="group flex h-[360px] w-full max-w-[380px] items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5EE] bg-white p-6 shadow-sm md:h-[420px]">
              <img
                src={imgSwitchboardTester}
                alt="Chauvin Arnoux CA 6163 Multi-Function Machine and Switchboard Tester"
                loading="lazy"
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right – content */}
          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {switchboardSpecs.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-700 font-medium"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#E82027]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onEnquire("Machine & Electrical Switchboard Tester (CA 6163)", "Special Solutions / Switchboard & Machine Testing")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#061A30] hover:bg-[#E82027] px-6 py-3.5 text-center text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Custom UI text & badge grid for CA 6163 measurement capabilities in 2x2 card style on mobile */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#DDE5EE] bg-white p-4 sm:p-6 shadow-sm md:p-8">
          <div className="mb-5 sm:mb-6 border-b border-slate-100 pb-4">
            <h3 className="font-display text-[18px] font-extrabold text-[#071D49] md:text-[20px]">
              Measurements performed by CA 6163
            </h3>
            <p className="mt-1 text-[12.5px] sm:text-[13.5px] font-medium text-slate-600">
              Tests according to the regulatory standards like IEC with Auto Script
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
            {ca6163Columns.flat().map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 sm:p-3 transition hover:bg-slate-50 hover:border-slate-200 shadow-2xs"
              >
                <div className="shrink-0 scale-90 sm:scale-100 origin-left">{item.badge}</div>
                <span className="text-[11.5px] sm:text-[13px] font-bold sm:font-semibold leading-snug text-slate-800">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ENQUIRY SECTION
═══════════════════════════════════════════════════════════════ */
function EnquirySection() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, any>;

    const payload = {
      name: data.name || "Customer",
      company: data.company || "",
      email: data.email || "",
      phone: data.phone || "",
      service_or_product: `Special Solutions — ${data.solutionType || "Engineered Solution"}`,
      source_url: typeof window !== "undefined" ? window.location.href : "/industries/special-solutions",
      message: [
        data.solutionType ? `Solution Type: ${data.solutionType}` : "",
        data.timeline ? `Timeline: ${data.timeline}` : "",
        data.requirements ? `Requirements: ${data.requirements}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    };

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    try {
      const existing = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
      existing.unshift({
        id: Date.now(),
        ...payload,
        status: "new",
        created_at: new Date().toISOString(),
      });
      localStorage.setItem("client_inquiries", JSON.stringify(existing));
      window.dispatchEvent(new Event("shylendra_inquiries_changed"));
    } catch {}

    toast.success("Enquiry received. Our technical team will contact you shortly.");
    form.reset();
    setSubmitting(false);
  };

  return (
    <section
      id="enquiry"
      className="bg-[image:var(--gradient-hero)] py-16 text-white md:py-20"
    >
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Left – copy */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#E82027]">
            Technical Enquiry
          </p>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Need a Specialized Electrical Testing Solution?
          </h2>
          <p className="mt-4 max-w-lg text-white/85">
            Speak with our technical team to identify the correct instrument for
            hazardous zones, high-voltage testing, railway applications, machines
            or electrical switchboards.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-white/85">
            {[
              "Intrinsically safe Ex-certified instruments",
              "High-voltage testers up to 36 kV",
              "Railway and OHE voltage testing",
              "Machine & switchboard all-in-one testing",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E82027]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right – form */}
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/10 bg-white/95 p-6 text-[#071D49] shadow-2xl md:p-8"
        >
          {/* Hidden source field */}
          <input type="hidden" name="source" value="Special Solutions Page" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Name" required />
            <Field name="company" label="Company" required />
            <Field name="email" label="Email" type="email" required />
            <Field name="phone" label="Phone" type="tel" required />
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#071D49]/70">
                Solution Category *
              </label>
              <select
                name="solutionCategory"
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#E82027] focus:ring-2 focus:ring-[#E82027]/20"
              >
                <option value="">Select…</option>
                <option>Intrinsically Safe Multimeter</option>
                <option>Intrinsically Safe Insulation Tester</option>
                <option>Digital Voltage Testers (up to 36 kV)</option>
                <option>Machine &amp; Switchboard Testers</option>
                <option>Other Special Solution</option>
              </select>
            </div>
            <Field name="requirement" label="Requirement" required />
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#071D49]/70">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                maxLength={1000}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#E82027] focus:ring-2 focus:ring-[#E82027]/20"
              />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E82027] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C91820] disabled:opacity-60 sm:flex-none"
            >
              {submitting ? "Submitting…" : "Request a Technical Consultation"}
              <Send className="h-4 w-4" />
            </button>
            <Link
              to="/contact"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#062653] px-6 py-3 text-sm font-semibold text-[#062653] transition hover:bg-[#062653] hover:text-white sm:flex-none"
            >
              Send an Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#071D49]/70">
        {label}
        {required && " *"}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={255}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#E82027] focus:ring-2 focus:ring-[#E82027]/20"
      />
    </div>
  );
}
