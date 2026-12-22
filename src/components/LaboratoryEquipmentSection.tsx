import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import bannerAsset from "../assets/laboratory-banner.jpg";
import dgaImg from "../assets/product-lab-myrkos-dga.png";
import dsoImg from "../assets/product-lab-handheld-dso.png";
import hmcImg from "../assets/product-lab-blue-hmc.png";
import hpmImg from "../assets/product-lab-hpm.png";
import bdvImg from "../assets/product-lab-bdv.png";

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
  id: "laboratory-equipment";
  name: string;
  label: string;
  description: string;
  products: Product[];
};

export const laboratoryEquipmentCategories: Category[] = [
  {
    id: "laboratory-equipment",
    name: "Laboratory Equipment",
    label: "LABORATORY EQUIPMENT",
    description:
      "Explore precision testing, measurement, calibration and diagnostic equipment for laboratory and industrial applications.",
    products: [
      {
        id: "digital-storage-oscilloscope",
        title: "Digital Storage Oscilloscope (DSO)",
        image: dsoImg,
        category: "Laboratory Equipment",
        shortDescription:
          "4-channel isolated DSO with 300 MHz bandwidth, up to 2.5 GS/s sampling (100 GS/s in ETS zoom mode) and touchscreen Android-style graphical commands.",
        features: [
          "Sampling rate of 2.5 GS/s in one-shot mode and max. 100 GS/s in ETS zoom mode.",
          "4 Isolated channels with 300Mhz bandwidth",
          "2,500 real acquisition points on screen - Vectors with interpolation",
          "Touch screen – ANDROID-type icons and graphical commands – customizable channel colours",
        ],
        tags: ["Bench", "Touchscreen", "2.5 GS/s"],
        slug: "digital-storage-oscilloscope",
        quoteSubject: "Digital Storage Oscilloscope (DSO)",
        imageAlt: "4-channel digital storage oscilloscope with isolated channels",
      },
      {
        id: "handheld-multifunction-calibrator",
        title: "Handheld Multifunction Calibrators",
        image: hmcImg,
        category: "Laboratory Equipment",
        shortDescription:
          "Rugged handheld calibrator measuring and simulating DC voltage (50 mV–50 V), DC current (up to 50 mA), frequency, resistance, thermocouples and RTDs.",
        features: [
          "DC voltage of 50mV to 50 V and DC current with 50 mA.",
          "Capability to Measure & Simulate DC Voltages, DC Current, Frequency, Resistance, Thermocouples & RTDs",
          "By using thermocouple 0°C to 1820°C temperature can be measure",
        ],
        tags: ["Portable", "Calibration", "RTD/TC"],
        slug: "handheld-multifunction-calibrator",
        quoteSubject: "Handheld Multifunction Calibrator",
        imageAlt: "Handheld multifunction process calibrator",
      },
      {
        id: "high-precision-multimeter",
        title: "High Precision Multimeter",
        image: hpmImg,
        category: "Laboratory Equipment",
        shortDescription:
          "Top-of-range graphical multimeter with 100k-count display, IP67 protection, 70 × 52 mm LCD, 200 kHz bandwidth, 0.02% accuracy and wrong-input warning.",
        features: [
          "High-performance graphical Multimeter with 100k counts. IP67 protection against water projection and dust, ideal for outdoor conditions",
          "Easy-to-read 70x52 mm LCD screen. Secondary measurements in addition to the main measurement to facilitate analysis.",
          "Top-of-the-range specifications: 100 kcts, 200 kHz bandwidth and 0.02% accuracy",
          "Audible alert when the cables are connected to the wrong inputs and automatic recognition of the function",
        ],
        tags: ["IP67", "100k Count", "0.02% Accuracy"],
        slug: "high-precision-multimeter",
        quoteSubject: "High Precision Multimeter",
        imageAlt: "High precision graphical multimeter with 100k counts",
      },
      {
        id: "oil-bdv-kit",
        title: "Oil BDV Kit",
        image: bdvImg,
        category: "Laboratory Equipment",
        shortDescription:
          "Fully automatic microprocessor-based 100 kV transformer oil breakdown voltage test kit with variable rise rate and built-in thermal printer.",
        features: [
          "Fully automatic microprocessor based Oil BDV kit.",
          "Output voltage of 100kV, with user variable voltage rise rate.",
          "Preprogramed international test standards and with customized test sequences.",
          "In built thermal printer facility",
        ],
        tags: ["Automatic", "100 kV", "Transformer Oil"],
        slug: "oil-bdv-test-kit",
        quoteSubject: "Oil BDV Kit",
        imageAlt: "Automatic 100 kV Oil BDV test kit",
      },
      {
        id: "dissolved-gas-analyser",
        title: "Dissolved Gas Analyser (DGA)",
        image: dgaImg,
        category: "Laboratory Equipment",
        shortDescription:
          "Portable DGA delivering results in approximately 2 minutes with on-screen oil sampling guidance, 9-gas measurement and built-in diagnostic tools.",
        features: [
          "Accurate results in just 2 minutes also with On-screen oil sampling and gas extraction instructions.",
          "Interference-free measurement of all nine gases",
          "Intuitive step-by-step on-screen operation. Built-in diagnostic tools and solubility coefficients for all common insulating oils",
        ],
        tags: ["Transformer Oil", "Portable", "9 Gases"],
        slug: "dissolved-gas-analyser",
        quoteSubject: "Dissolved Gas Analyser (DGA)",
        imageAlt: "Portable 9-gas Dissolved Gas Analyser instrument",
      },
    ],
  },
];

import { AnimatedIndustryBanner } from "./AnimatedIndustryBanner";
import { EnquiryModal } from "./EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";

export function LaboratoryEquipmentSection({ stackList = false }: { stackList?: boolean } = {}) {
  const [activeId] = useState<Category["id"]>("laboratory-equipment");
  const [liveProducts, setLiveProducts] = useState<any[]>([]);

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

  const baseActive = laboratoryEquipmentCategories.find((c) => c.id === activeId)!;

  const active = useMemo(() => {
    const deletedKeys = getDeletedProductKeys();
    const items = baseActive.products
      .filter((p) => !isProductDeleted(p, deletedKeys))
      .map((p) => ({ ...p }));

    const dbLab = liveProducts.filter((p) => {
      const pInd = Array.isArray(p.industries) ? p.industries : [];
      return pInd.includes("Laboratory Equipment") || pInd.includes("Laboratory");
    });

    for (const p of dbLab) {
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

      const normalized = {
        id: p.id || p.slug,
        title: p.name || p.title,
        image: p.image && !p.image.includes("placeholder") ? p.image : (existingIdx !== -1 ? items[existingIdx].image : "/assets/product-placeholder.png"),
        category: p.category || "Laboratory Equipment",
        brand: p.brand || (existingIdx !== -1 ? items[existingIdx].brand : "Doble"),
        shortDescription: p.description || p.overview || (existingIdx !== -1 ? items[existingIdx].shortDescription : ""),
        features: Array.isArray(p.features) && p.features.length > 0 ? p.features : (existingIdx !== -1 ? items[existingIdx].features : []),
        slug: p.slug || p.id,
        quoteSubject: p.name || p.title,
        imageAlt: p.name || p.title,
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
      ...baseActive,
      products: items,
    };
  }, [baseActive, liveProducts]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProdTitle, setSelectedProdTitle] = useState("");

  const handleOpenModal = (subject: string) => {
    setSelectedProdTitle(subject);
    setModalOpen(true);
  };

  return (
    <section className="bg-[#F7F9FC] px-6 py-8 md:py-10">
      <div className="container-page">
        {/* Animated Industry Banner */}
        <AnimatedIndustryBanner
          label="Laboratory Sector"
          heading="Laboratory Equipment"
          description="High-precision oscilloscopes, calibrators, Dissolved Gas Analysers, and laboratory testing instruments."
          bannerImage={bannerAsset}
          industryType="laboratory-equipment"
        />

        {/* Intro text below Laboratory Equipment banner */}
        <p className="mt-6 text-[15px] leading-relaxed text-gray-700" style={{ maxWidth: "80rem" }}>
          For Laboratory Experiments, we provide a wide range of safe electrical testing and measuring equipment from trusted brands. These equipment are made with high precision by taking all required measures under consideration.
        </p>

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
            Showing{" "}
            <span className="font-semibold text-[#071D49]">
              {active.products.length}
            </span>{" "}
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
            handleOpenModal(p.title)
          }
        />
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedProdTitle}
        productCategory="Laboratory Equipment"
      />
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

  const renderCard = (p: Product, key: string, widthClass = "") => (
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
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-[lesFadeUp_0.35s_ease-out]">
        {products.map((p) => renderCard(p, p.id, "w-full"))}
      </div>
    );
  }

  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <div className="mt-6 animate-[lesFadeUp_0.35s_ease-out]">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="-ml-5">
          {products.map((p) => (
            <CarouselItem key={p.id} className="pl-5 basis-full md:basis-1/2 lg:basis-1/3">
              {renderCard(p, p.id, "w-full")}
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-8 flex items-center justify-center gap-4">
          <CarouselPrevious className="static translate-x-0 translate-y-0" />
          <CarouselNext className="static translate-x-0 translate-y-0" />
        </div>
      </Carousel>
    </div>
  );
}
