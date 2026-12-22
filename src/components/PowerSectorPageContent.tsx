import React, { useEffect, useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { EnquiryModal } from "./EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";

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
import substationTestSystem from "../assets/product-substation-test-system.png";
import earthResistivityTester from "../assets/product-earth-resistivity-tester.png";
import ctPtAnalyser from "../assets/product-ct-pt-analyser.png";
import stepTouchLineImpedance from "../assets/product-step-touch-line-impedance.png";
import earthingSafetyTools from "../assets/product-earthing-safety-tools.png";
import primaryInjection from "../assets/product-primary-injection.png";
import partialDischargeTest from "../assets/product-partial-discharge-test.png";
import insulationTester1kv from "../assets/product-insulation-tester-1kv.png";
import earthTester from "../assets/product-earth-tester.png";
import powerQualityAnalyser from "../assets/product-power-quality-analyser.png";
import acDcCurrentClamp from "../assets/product-ac-dc-current-clamp.png";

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
        brand: "Doble",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "tan-delta-kit",
        slug: "capacitance-tan-delta-test-kit",
        title: "Capacitance and Tan Delta testing kit",
        brand: "Doble",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "relay-test-kit",
        slug: "relay-test-kit-drts64",
        title: "Relay testing kit",
        brand: "Doble",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "dc-micro-ohmmeter",
        slug: "dc-micro-ohmmeter-200a",
        title: "DC micro-ohmmeter 200A",
        brand: "Doble",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "winding-resistance",
        slug: "winding-resistance-test-set",
        title: "Winding Resistance Test set",
        brand: "Doble",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "ir-tester-15kv",
        slug: "insulation-resistance-tester-1kv-15kv",
        title: "Insulation Resistance tester from 1kV to 15kV",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Generating Plant",
        powerSectorCategory: "generating-plant",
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
        id: "substation-test-system",
        slug: "substation-test-system",
        title: "Substation Test System",
        brand: "Doble",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: substationTestSystem,
        shortDescription:
          "Multifunction substation maintenance & commissioning test system for current, voltage and power transformers designed to perform primary tests requested in substations commissioning. It allows to perform accurate tests on CTs, VTs, PTs and ground grid",
        features: [
          "Variable output frequency: 15 – 500 Hz",
          "Power dissipation factor test with the optional module TD 5000",
          "2000V AC high-pot test",
          "Accurate tests on CTs, VTs, PTs and ground grid",
        ],
      },

      {
        id: "ct-pt-analyser",
        slug: "ct-pt-analyser",
        title: "CT/PT Analyser",
        brand: "Doble",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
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
        slug: "step-touch-line-impedance-test",
        title: "Step & Touch and Line impedance Test",
        brand: "Doble",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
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
        slug: "earthing-short-circuiting-voltage-detector-safety-tools",
        title: "Earthing & Short-Circuiting devices, Voltage detectors",
        brand: "Sofamel",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: earthingSafetyTools,
        shortDescription: "",
        features: [
          "Earthing and short-circuiting device available from low voltage to Extra High voltage",
          "Voltage detectors available from 1Kv to 420Kv",
          "Safety tools and accessories are available",
        ],
      },
      {
        id: "primary-injection-test-kit",
        slug: "primary-injection-high-current-test-set",
        title: "Primary injection test kit",
        brand: "Doble",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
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
        slug: "partial-discharge-test",
        title: "Partial Discharge Test",
        brand: "Doble",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: partialDischargeTest,
        shortDescription: "",
        features: [
          "One device for GIS & MV Switchgear, HV/MV cables, transformers, rotating machines.",
          "Ultra-Wide Band, fast integrated processing capability",
          "Multiple Connectivity (Wi-Fi, Fibre Optics, USB, Bluetooth)",
          "PD Pulse detector and waveform analyser.",
        ],
      },
      {
        id: "earth-resistivity-tester",
        slug: "earth-and-resistivity-tester",
        title: "Earth & Resistivity Tester",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Transmission Segment",
        powerSectorCategory: "transmission-segment",
        image: earthResistivityTester,
        shortDescription:
          "Tester for all types of earth measurements, including pylon earth measurements (with the C.A 6474) - soil resistivity - earth coupling - ground potential - continuity & resistance.",
        features: [
          "3P measurement up to 10 kΩ and stray voltages up to 60 V RMS",
          "4P and selective 4P measurement",
          "Earth loop measurement with 2 clamps from 0.01Ω to 500Ω",
          "Ground potential measurement & Pylon earth measurement with the C.A 6474",
          "Soil resistivity measurement: calculates ρ using Wenner / Schlumberger methods",
          "PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report",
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
          "Insulation measurement is possible in manual mode, locked mode or programmed-duration mode with the timer",
          "CA 6528 indicates the test results instantaneously: the screen turns red if the threshold is overrun",
          "Voltage: 0 to 700 VAC/DC, Insulation: up to 11 GΩ",
          "Automatic voltage detection",
          "Compliant with IEC 61557-1-2-4-10",
        ],
      },
      {
        id: "earth-tester",
        slug: "earth-tester",
        title: "Earth Tester CA 6471",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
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
        id: "pqa",
        slug: "power-quality-analyzer-ca-8345",
        title: "Power Quality Analyser CA 8345",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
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
      {
        id: "ac-dc-current-clamp",
        slug: "ac-dc-current-clamp",
        title: "AC-DC Current Clamp",
        brand: "Chauvin Arnoux",
        category: "Power Sector / Distribution",
        powerSectorCategory: "distribution",
        image: acDcCurrentClamp,
        shortDescription: "",
        features: [
          "Measurement range : 100mA-100A peak",
          "Bandwidth : 100 kHz (-3 dB)",
          "Clamping diameter 11.8 mm",
        ],
      },
    ],
  },
];

export function PowerSectorPageContent() {
  const [activeSection, setActiveSection] = useState<string>("generating-plant");
  const [liveProducts, setLiveProducts] = useState<any[]>([]);
  const prefersReducedMotion = useReducedMotion();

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

  const pageData = useMemo(() => {
    const deletedKeys = getDeletedProductKeys();
    return POWER_SECTOR_PAGE_DATA.map((sec) => {
      // Start with the base section products (excluding deleted)
      const items: PowerProduct[] = sec.products
        .filter((p) => !isProductDeleted(p, deletedKeys))
        .map((p) => ({ ...p }));

      // Find any live products for this section from the database/API
      const dbProds = liveProducts.filter((p) => {
        const pSec = p.power_sector_category || p.powerSectorCategory;
        const pInd = Array.isArray(p.industries) ? p.industries : [];
        const matchesInd = pInd.includes("Power Sector");
        if (!matchesInd && !pSec) return false;
        return pSec === sec.id;
      });

      // Update in-place if already existing (by slug, id, or title), or append only genuinely new custom products
      for (const p of dbProds) {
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

        const normalized: PowerProduct = {
          id: p.id || p.slug,
          slug: p.slug || p.id,
          title: p.name || p.title,
          brand: p.brand || (existingIdx !== -1 ? items[existingIdx].brand : "Doble"),
          category: p.category || `Power Sector / ${sec.name}`,
          powerSectorCategory: sec.id,
          image: p.image && !p.image.includes("placeholder") ? p.image : (existingIdx !== -1 ? items[existingIdx].image : "/assets/product-placeholder.png"),
          shortDescription: p.description || p.overview || (existingIdx !== -1 ? items[existingIdx].shortDescription : ""),
          features: Array.isArray(p.features) && p.features.length > 0 ? p.features : (existingIdx !== -1 ? items[existingIdx].features : []),
        };

        if (existingIdx !== -1) {
          items[existingIdx] = {
            ...items[existingIdx],
            ...normalized,
            image: normalized.image || items[existingIdx].image,
          };
        } else {
          items.push(normalized);
        }
      }

      return {
        ...sec,
        products: items,
      };
    });
  }, [liveProducts]);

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

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<{ title: string; category?: string }>({ title: "", category: "" });

  const scrollToEnquiry = (productName: string, category: string) => {
    setEnquiryProduct({ title: productName, category });
    setEnquiryModalOpen(true);
  };

  return (
    <div className="w-full bg-slate-50">
      {/* Category Navigation Bar */}
      <nav
        aria-label="Power Sector Category Navigation"
        className="static md:sticky md:top-[70px] z-30 border-y border-slate-200 bg-white/95 backdrop-blur-md shadow-xs py-3 sm:py-4"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
            {pageData.map((cat) => {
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
      {pageData.map((section) => {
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
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {product.shortDescription}
                        </p>

                        {/* Bullet Features */}
                        {product.features && product.features.length > 0 && (
                          <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3">
                            {product.features.map((feature: string, fIdx: number) => (
                              <li key={fIdx} className="flex gap-2">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E71920]" />
                                <span>{feature}</span>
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

      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        productName={enquiryProduct.title}
        productCategory={enquiryProduct.category}
      />
    </div>
  );
}
