import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

// Local Banner Image Assets
const BANNER_GENERATING = "/assets/industries/power-sector/generating-plant-banner.webp";
const BANNER_TRANSMISSION = "/assets/industries/power-sector/transmission-segment-banner.webp";
const BANNER_DISTRIBUTION = "/assets/industries/power-sector/distribution-banner.webp";

// Product Images
import cbKit from "../assets/product-circuit-breaker-kit.png";
import tanDelta from "../assets/product-tan-delta-kit.png";
import relayKit from "../assets/product-relay-testing-kit.png";
import dcMicroOhmmeter from "../assets/product-dc-micro-ohmmeter.png";
import windingResistance from "../assets/product-winding-resistance.png";
import irTester15kv from "../assets/product-ir-tester-15kv.png";
import portablePdDetector from "../assets/product-portable-pd-detector.png";
import ctPtAnalyser from "../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from "../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from "../assets/product-earthing-safety-tools.png";
import primaryInjection from "../assets/product-primary-injection.png";
import insulationTester1kv from "../assets/product-insulation-tester-1kv.png";
import earthTester from "../assets/product-earth-tester.png";
import powerQualityAnalyser from "../assets/product-power-quality-analyser.png";

export type PowerProduct = {
  id: string;
  slug?: string;
  title: string;
  brand?: string;
  image: string;
  category: string;
  powerSectorCategory: "generating-plant" | "transmission-segment" | "distribution";
  shortDescription: string;
  features: string[];
};

export type PowerSectorCategorySection = {
  id: "generating-plant" | "transmission-segment" | "distribution";
  name: string;
  label: string;
  bannerImage: string;
  heading: string;
  supportingText: string;
  ctaText: string;
  sectionBg: string;
  sectionTitle: string;
  headingDescription: string;
  sectionIntroText?: string;
  products: PowerProduct[];
};

const POWER_SECTOR_PAGE_DATA: PowerSectorCategorySection[] = [
  {
    id: "generating-plant",
    name: "Generating Plant",
    label: "POWER SECTOR",
    bannerImage: BANNER_GENERATING,
    heading: "Generating Plant",
    supportingText:
      "Reliable testing, monitoring and measurement solutions for modern power generation facilities.",
    ctaText: "Explore Generating Plant Products",
    sectionBg: "bg-white",
    sectionTitle: "Generating Plant Products",
    headingDescription:
      "Explore reliable testing, monitoring and electrical measurement solutions designed for modern power generation facilities.",
    sectionIntroText:
      "For generating an efficient amount of energy from power plants, all power transformers, generators, and rotating machines need to be fully operational. Therefore in order to keep the systems updated and maintained, they need to be checked and tested frequently and with enhanced precision. For this, we render high accuracy testing kits and measuring instruments and ensure the high performance of power plant machines.",
    products: [
      {
        id: "cb-test-kit",
        slug: "circuit-breaker-test-kit",
        title: "Circuit Breaker Test Kit",
        brand: "ISA Altanova",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: cbKit,
        shortDescription:
          "One-connection setup for all circuit-breaker tests with 200 A DC contact resistance.",
        features: [
          "One setup for all CB tests",
          "Up to 6 static & dynamic contact-resistance measurements",
          "16 or 24 configurable Main/PIR & aux inputs",
          "Standard test-plan library included",
        ],
      },
      {
        id: "tan-delta-kit",
        slug: "capacitance-tan-delta-kit",
        title: "Capacitance & Tan Delta Testing Kit",
        brand: "ISA Altanova",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: tanDelta,
        shortDescription:
          "Compact fully-automatic 12 kV unit for transformers, generators and rotating machines.",
        features: [
          "Output up to 12 kV",
          "Variable frequency 1–500 Hz",
          "Compensating reactor for generators & motors",
          "Graphical local control",
        ],
      },
      {
        id: "relay-test-kit",
        slug: "relay-test-kit-drts64",
        title: "Relay Testing Kit",
        brand: "ISA Altanova",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: relayKit,
        shortDescription:
          "6I + 4V generators with GPS/IRIG-B for electromechanical, numerical & IEC 61850 relays.",
        features: [
          "6×32 A / 3×64 A / 1×128 A current outputs",
          "4×300 V @ 100 VA voltage outputs",
          "Battery simulator output",
          "Complete relay library",
        ],
      },
      {
        id: "dc-micro-ohmmeter",
        slug: "dc-micro-ohmmeter-200a",
        title: "DC Micro-Ohmmeter 200A",
        brand: "ISA Altanova",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: dcMicroOhmmeter,
        shortDescription:
          "True DC micro-ohmmeter for EHV breaker contacts, bushings and low-resistance joints.",
        features: [
          "Range 1 µΩ – 5 Ω",
          "Selectable 1–200 A true DC current",
          "Microprocessor-based",
          "Bushing, welding & busbar joints",
        ],
      },
      {
        id: "winding-resistance",
        slug: "winding-resistance-test-set",
        title: "Winding Resistance Test Set",
        brand: "ISA Altanova",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: windingResistance,
        shortDescription:
          "Dual-channel simultaneous winding measurement with auto demagnetisation.",
        features: [
          "1–25 A selectable current",
          "1 µΩ – 2000 Ω range",
          "Auto demagnetisation",
          "Built-in thermal printer",
        ],
      },
      {
        id: "ir-tester-15kv",
        slug: "insulation-tester-15kv",
        title: "Insulation Resistance Tester 1kV to 15kV",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
        image: irTester15kv,
        shortDescription:
          "10 kΩ to 30 TΩ, 40 V–15 kV with auto DAR / PI / DD / ΔR calculations.",
        features: [
          "3 filters for stability",
          "R(t), i(t) and i(u) graphs",
          "Large backlit LCD",
          "Auto DAR / PI / DD / ΔR",
        ],
      },
    ],
  },
  {
    id: "transmission-segment",
    name: "Transmission Segment",
    label: "POWER SECTOR",
    bannerImage: BANNER_TRANSMISSION,
    heading: "Transmission Segment",
    supportingText:
      "Advanced testing and monitoring solutions for high-voltage transmission networks and electrical substations.",
    ctaText: "Explore Transmission Products",
    sectionBg: "bg-slate-50/80",
    sectionTitle: "Transmission Segment Products",
    headingDescription:
      "Discover advanced testing, diagnostic and monitoring solutions for transmission networks, substations and high-voltage systems.",
    sectionIntroText:
      "The transmission of electricity is greatly influenced by the voltage distribution across the transmission lines, which can only be achieved with proper voltage control, testing, and monitoring. To attain the ideal electricity transmission, the right equipment is a prerequisite for the organizations.",
    products: [
      {
        id: "portable-pd",
        slug: "portable-pd-detector",
        title: "Portable PD Detector",
        brand: "ISA Altanova",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: portablePdDetector,
        shortDescription:
          "Handheld PD detector with 5 online sensor technologies and wireless UHF/HFCT.",
        features: [
          "PRPD, PRPS, Waveform & Amplitude spectrums",
          "Wireless UHF and HFCT sensors",
          "Handheld field diagnostics",
        ],
      },
      {
        id: "ct-pt-analyser",
        slug: "ct-pt-analyser",
        title: "CT / PT Analyser",
        brand: "ISA Altanova",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: ctPtAnalyser,
        shortDescription:
          "Single-setup CT/PT testing — ratio, excitation, resistance, accuracy and burden.",
        features: [
          "Up to 2 kV (30 kV DC indirect)",
          "CT Explorer nameplate function",
          "One-connection full test suite",
        ],
      },
      {
        id: "step-touch",
        slug: "step-touch-line-impedance",
        title: "Step & Touch and Line Impedance Test Set",
        brand: "ISA Altanova",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: stepTouchLineImpedance,
        shortDescription:
          "1–105 A output for soil resistivity, ground-grid, step/touch and line impedance.",
        features: [
          "Short-circuit proof 25 kA/100 ms",
          "3P and 4P methods",
          "Substation grounding safety",
        ],
      },
      {
        id: "earthing-tools",
        slug: "earthing-safety-tools",
        title: "Earthing & Short-Circuiting Devices & Safety Tools",
        brand: "Tietzsch",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: earthingSafetyTools,
        shortDescription:
          "LV to EHV earthing & short-circuiting devices with 1 kV–420 kV voltage detectors.",
        features: [
          "Voltage detectors 1 kV – 420 kV",
          "Full safety tool range",
          "Transmission maintenance ready",
        ],
      },
      {
        id: "primary-injection",
        slug: "primary-injection-test-set",
        title: "Primary Injection / High Current Test Set",
        brand: "ISA Altanova",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: primaryInjection,
        shortDescription:
          "Up to 35 kVA output for LV breaker testing, CT testing and primary-injection commissioning.",
        features: [
          "Up to 35 kVA output",
          "LV circuit breaker testing",
          "CT testing capable",
        ],
      },
    ],
  },
  {
    id: "distribution",
    name: "Distribution",
    label: "POWER SECTOR",
    bannerImage: BANNER_DISTRIBUTION,
    heading: "Distribution",
    supportingText:
      "Accurate and dependable solutions for electrical distribution, maintenance, protection and network safety.",
    ctaText: "Explore Distribution Products",
    sectionBg: "bg-white",
    sectionTitle: "Distribution Products",
    headingDescription:
      "Explore dependable testing, measurement and maintenance solutions for electrical distribution systems and network safety.",
    sectionIntroText:
      "Power distribution is an important cluster of industries that include the production of machinery, electric lines and transformers as well as line management systems (such as \"smart-grid\" technology) that improve efficiency. For providing power to massive infrastructure, streamlined and efficient power distribution is necessary. For enhancing the efficiency of power distribution, we have effective power efficiency solutions and equipment.",
    products: [
      {
        id: "insulation-1kv",
        slug: "insulation-tester-1kv",
        title: "Insulation Tester 1kV",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
        image: insulationTester1kv,
        shortDescription:
          "Insulation up to 11 GΩ with instant red-screen threshold alerts, IEC 61557 compliant.",
        features: [
          "Manual, locked or timed modes",
          "0–700 V AC/DC voltage range",
          "Automatic voltage detection",
          "IEC 61557-1-2-4-10 compliant",
        ],
      },
      {
        id: "earth-tester",
        slug: "earth-tester-ca6471",
        title: "Earth Tester CA 6471",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
        image: earthTester,
        shortDescription:
          "5-in-1 earth tester: earth, selective, resistivity, coupling and continuity.",
        features: [
          "0.001 Ω – 100 kΩ range",
          "Wenner / Schlumberger methods",
          "41–512 Hz adjustable",
          "3P and 4P measurement",
        ],
      },
      {
        id: "pqa",
        slug: "power-quality-analyser-ca8345",
        title: "Power Quality Analyser CA 8345",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
        image: powerQualityAnalyser,
        shortDescription:
          "IEC 61000-4-30 Class A Ed 3 — 4V/4I inputs, transients, alarms and full power analysis.",
        features: [
          "Voltage up to 1000 V AC/DC",
          "Current > 5000 A via clamp",
          "Transients and alarms",
          "Complete power analysis",
        ],
      },
    ],
  },
];

export function PowerSectorPageContent() {
  const [activeSection, setActiveSection] = useState<string>("generating-plant");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of POWER_SECTOR_PAGE_DATA) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const scrollToEnquiry = (productName: string, category: string) => {
    try {
      sessionStorage.setItem("enquiryProduct", productName);
      sessionStorage.setItem("enquirySubject", `Product Enquiry: ${productName} (${category})`);
    } catch {
      /* ignore */
    }
    const el = document.getElementById("enquiry-form") || document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = `/contact?product=${encodeURIComponent(productName)}`;
    }
  };

  return (
    <div className="w-full bg-slate-50">
      {/* Category Navigation Bar */}
      <nav
        aria-label="Power Sector Category Navigation"
        className="sticky top-[70px] z-30 border-y border-slate-200 bg-white/95 backdrop-blur-md shadow-xs py-4"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
            {POWER_SECTOR_PAGE_DATA.map((cat) => {
              const isActive = activeSection === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => scrollToSection(cat.id)}
                  className={[
                    "group flex h-12 md:h-14 items-center justify-between gap-3 rounded-xl border px-4 md:px-5 text-left shadow-xs transition-all duration-200 cursor-pointer",
                    isActive
                      ? "border-[#E30620] bg-[#FDEBEC] text-[#E30620] font-bold shadow-sm"
                      : "border-slate-200 bg-white text-[#06265A] font-semibold hover:border-[#E30620]/60 hover:bg-slate-50",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={[
                        "h-2 w-2 rounded-full shrink-0 transition-colors",
                        isActive ? "bg-[#E30620]" : "bg-slate-300 group-hover:bg-[#E30620]",
                      ].join(" ")}
                    />
                    <span className="text-xs sm:text-sm md:text-base line-clamp-1">
                      {cat.name}
                    </span>
                  </span>
                  <ArrowRight
                    className={[
                      "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1",
                      isActive ? "text-[#E30620]" : "text-slate-400 group-hover:text-[#E30620]",
                    ].join(" ")}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3 Main Power Sector Sections */}
      {POWER_SECTOR_PAGE_DATA.map((section) => {
        const productCount = section.products.length;
        return (
          <section
            key={section.id}
            id={section.id}
            className={`${section.sectionBg} border-b border-slate-200/60 py-12 md:py-16`}
          >
            <div className="container-page">
              {/* Premium Dedicated Category Banner */}
              <div className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-slate-200/80 bg-[#06265A] text-white shadow-lg">
                <div className="relative min-h-[360px] md:min-h-[400px] w-full flex items-center p-6 sm:p-10 md:p-14">
                  {/* Background Image with Subtle Scale Animation */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={section.bannerImage}
                      alt={`${section.heading} banner`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
                    />
                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#06265A]/95 via-[#06265A]/85 to-[#06265A]/40 md:to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06265A]/80 via-transparent to-transparent md:hidden" />
                  </div>

                  {/* Banner Content */}
                  <div className="relative z-10 max-w-xl">
                    <span className="inline-flex items-center rounded-full bg-[#E30620] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                      {section.label}
                    </span>
                    <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
                      {section.heading}
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-slate-200">
                      {section.supportingText}
                    </p>
                    <button
                      type="button"
                      onClick={() => scrollToSection(`${section.id}-products`)}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E30620] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#c7051b] hover:shadow-lg active:scale-95 cursor-pointer"
                    >
                      {section.ctaText}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Intro description text — shown below the banner */}
              {section.sectionIntroText && (
                <p className="mt-6 max-w-4xl text-sm md:text-base leading-relaxed text-slate-600">
                  {section.sectionIntroText}
                </p>
              )}

              {/* Section Products Header */}
              <div id={`${section.id}-products`} className="mt-12 md:mt-16 mb-8 scroll-mt-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E30620]">
                      {section.label}
                    </span>
                    <h3 className="mt-1 font-display text-xl md:text-2xl font-bold text-[#06265A]">
                      {section.sectionTitle}
                    </h3>
                    <p className="mt-1 text-xs md:text-sm text-slate-600">
                      {section.headingDescription}
                    </p>
                  </div>

                  {/* Fixed Product Counter with Proper Spacing and Pluralization */}
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200/80 self-start md:self-auto">
                    {productCount > 0
                      ? `Showing ${productCount} ${productCount === 1 ? "product" : "products"}`
                      : "No products available"}
                  </span>
                </div>
              </div>

              {/* Products Grid Area */}
              {productCount === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center bg-slate-50">
                  <p className="text-sm font-medium text-slate-500">
                    No products are currently available in this category.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {section.products.map((product, pIdx) => (
                    <motion.article
                      key={product.id}
                      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: prefersReducedMotion ? 0 : pIdx * 0.08,
                        ease: "easeOut",
                      }}
                      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                    >
                      {/* Product Image Container */}
                      <div className="relative flex h-[180px] w-full items-center justify-center bg-slate-50/70 p-4 border-b border-slate-100">
                        <img
                          src={product.image}
                          alt={product.title}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                        />
                        {product.brand && (
                          <span className="absolute top-3 left-3 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#06265A] shadow-xs backdrop-blur-xs border border-slate-200/60">
                            {product.brand}
                          </span>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex flex-1 flex-col p-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E30620]">
                          {product.category}
                        </span>
                        <h4 className="mt-1 font-display text-base font-bold text-[#06265A] line-clamp-1 group-hover:text-[#E30620] transition">
                          {product.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                          {product.shortDescription}
                        </p>

                        {/* Bullet Features */}
                        {product.features && product.features.length > 0 && (
                          <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3">
                            {product.features.map((feature, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-1.5 text-[11px] text-slate-600"
                              >
                                <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#E30620]" />
                                <span className="line-clamp-1">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Actions */}
                        <div className="mt-auto pt-4 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() =>
                              scrollToEnquiry(product.title, product.category)
                            }
                            className="w-full rounded-lg bg-[#06265A] px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-[#E30620] cursor-pointer"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
