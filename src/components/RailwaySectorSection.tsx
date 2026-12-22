import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatedIndustryBanner } from "./AnimatedIndustryBanner";
import { EnquiryModal } from "./EnquiryModal";
import { fetchLiveProductsWithOverrides, getDeletedProductKeys, isProductDeleted } from "../lib/use-catalog";
import { products as staticProducts } from "../data/products";

import bannerAsset from "../assets/railway-sector-banner.jpg";
import heroRailwaysMetro from "../assets/hero-railways-metro.png";

type Product = (typeof staticProducts)[number] & {
  title?: string;
  shortDescription?: string;
};

type SectorSection = {
  id: "metro-railways" | "railway-application";
  name: string;
  label: string;
  description: string;
  introText: string;
  bannerImage: string;
};

const SECTOR_SECTIONS: SectorSection[] = [
  {
    id: "metro-railways",
    name: "Metro Railways",
    label: "METRO RAILWAYS",
    description: "Explore specialized testing equipment and safety solutions for metro, urban transit and third-rail applications.",
    introText: "Metro Railways electrical system design must provide safe, reliable and stable power with efficient performance. We provide enhanced voltage detection tools to detect electrical potential between the third rail and ground on high voltage electrified transit systems.",
    bannerImage: heroRailwaysMetro,
  },
  {
    id: "railway-application",
    name: "Railway Application",
    label: "RAILWAY APPLICATION",
    description: "Discover dependable testing and measurement solutions for mainline railway electrification, signaling, maintenance and operational safety.",
    introText: "Railway applications such as illumination of passenger carriages, ventilation, signaling, transformers, and traction power. For voltage detection, relay validation, insulation resistance, and earthing measurement, we render specialized RDSO-compliant instruments.",
    bannerImage: bannerAsset,
  },
];

export function RailwaySectorSection() {
  const [liveProducts, setLiveProducts] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ title: string; category: string }>({
    title: "",
    category: "",
  });

  const loadLive = useCallback(() => {
    fetchLiveProductsWithOverrides()
      .then((data) => setLiveProducts(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    loadLive();
    window.addEventListener("shylendra_products_changed", loadLive);
    window.addEventListener("storage", loadLive);
    return () => {
      window.removeEventListener("shylendra_products_changed", loadLive);
      window.removeEventListener("storage", loadLive);
    };
  }, [loadLive]);

  // Merge static baseline with live database products (updates existing in-place, appends new additions)
  const getProductsForCategory = useCallback(
    (categoryId: "metro-railways" | "railway-application") => {
      const deletedKeys = getDeletedProductKeys();
      let baseList: Product[];
      if (categoryId === "metro-railways") {
        const allowedSlugs = new Set(["3rd-rail-voltage-detector-vde", "multisafe-voltage-detector"]);
        baseList = staticProducts
          .filter((p) => allowedSlugs.has(p.slug) && !isProductDeleted(p, deletedKeys))
          .map((p) => ({ ...p }));
      } else {
        const allowedSlugs = new Set([
          "relay-testing-rdso-specification",
          "insulation-resistance-tester",
          "micro-ohm-meter",
          "clamp-on-earth-tester",
          "tietzsch",
        ]);
        baseList = staticProducts
          .filter((p) => allowedSlugs.has(p.slug) && !isProductDeleted(p, deletedKeys))
          .map((p) => ({ ...p }));
      }

      if (!liveProducts || liveProducts.length === 0) return baseList;

      const result = [...baseList];

      // Find all live products relevant to this category
      const relevantDb = liveProducts.filter((p) => {
        const pSec = p.railway_category || p.railwayCategory;
        if (pSec === categoryId) return true;
        const pInd = Array.isArray(p.industries) ? p.industries : [];
        if (categoryId === "metro-railways") {
          return pInd.includes("Metro Railways") || p.category?.toLowerCase().includes("metro");
        } else {
          return pInd.includes("Railways") || pInd.includes("Railway Application") || p.category?.toLowerCase().includes("railway");
        }
      });

      for (const p of relevantDb) {
        const pSlug = (p.slug || p.id || "").toLowerCase().trim();
        const pId = (p.id ? String(p.id) : "").toLowerCase().trim();
        const pTitle = (p.name || p.title || "").toLowerCase().trim();

        const existingIdx = result.findIndex((item) => {
          const itemSlug = (item.slug || item.id || "").toLowerCase().trim();
          const itemId = (item.id ? String(item.id) : "").toLowerCase().trim();
          const itemTitle = (item.name || item.title || "").toLowerCase().trim();
          return (
            (pSlug && (itemSlug === pSlug || itemId === pSlug)) ||
            (pId && (itemId === pId || itemSlug === pId)) ||
            (pTitle && itemTitle === pTitle)
          );
        });

        if (existingIdx !== -1) {
          const cur = result[existingIdx];
          result[existingIdx] = {
            ...cur,
            name: p.name || cur.name,
            title: p.name || cur.name,
            description: p.description || cur.description,
            shortDescription: p.overview || p.description || cur.description,
            features: Array.isArray(p.features) && p.features.length > 0 ? p.features : cur.features,
            image: p.image && !p.image.includes("placeholder") ? p.image : cur.image,
            specs: Array.isArray(p.specs) && p.specs.length > 0 ? p.specs : cur.specs,
          };
        } else {
          // Genuinely new custom product added from Admin
          result.push({
            id: p.id || p.slug,
            slug: p.slug || p.id,
            name: p.name,
            title: p.name,
            brand: p.brand || "Chauvin Arnoux",
            category: categoryId === "metro-railways" ? "Railways / Metro Railways" : "Railways / Mainline Application",
            image: p.image || "/assets/product-placeholder.png",
            description: p.description || "",
            shortDescription: p.overview || p.description || "",
            features: Array.isArray(p.features) ? p.features : [],
            specs: Array.isArray(p.specs) ? p.specs : [],
            overview: p.overview || "",
            applications: Array.isArray(p.applications) ? p.applications : [],
            industries: Array.isArray(p.industries) ? p.industries : ["Railways & Metro"],
            downloads: Array.isArray(p.downloads) ? p.downloads : [],
          } as any);
        }
      }

      return result;
    },
    [liveProducts],
  );

  const handleOpenModal = useCallback((title: string, category: string) => {
    setSelectedProduct({ title, category });
    setModalOpen(true);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-12 bg-[#F7F9FC] px-4 sm:px-6 py-8 md:py-10">
      <div className="container-page">
        {/* Top quick navigation pills to jump between sections */}
        <div className="mx-auto mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
          {SECTOR_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="group flex h-[58px] cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#DCE4EE] bg-white px-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E82027] hover:bg-[#FDEBEC]/40 hover:shadow-md"
            >
              <span className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E82027] transition group-hover:scale-125" />
                <span className="font-display text-sm sm:text-base font-bold text-[#062653] group-hover:text-[#E82027] transition">
                  {sec.name}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#E82027]" />
            </button>
          ))}
        </div>

        {/* Render BOTH Sector Sections Sequentially */}
        <div className="space-y-16">
          {SECTOR_SECTIONS.map((section, index) => {
            const productsList = getProductsForCategory(section.id);

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-3xl bg-white p-6 sm:p-8 md:p-10 border border-slate-200/80 shadow-[0_4px_24px_rgba(6,26,48,0.05)]"
              >
                {/* Animated Industry Banner */}
                <AnimatedIndustryBanner
                  label="RAILWAY SECTOR"
                  heading={section.name}
                  description={section.description}
                  bannerImage={section.bannerImage}
                  industryType={section.id === "metro-railways" ? "metro-railways" : "railway-application"}
                />

                {/* Intro description text below banner */}
                <p className="mt-6 text-[14.5px] sm:text-[15px] leading-relaxed text-slate-700 max-w-5xl">
                  {section.introText}
                </p>

                {/* Section header with product count */}
                <div className="mt-10 flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#E82027]">
                      {section.label}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-[28px] font-bold text-[#071D49]">
                      {section.name} Products
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                      {section.description}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-600">
                    Showing <strong className="text-[#071D49]">{productsList.length}</strong> {productsList.length === 1 ? "product" : "products"}
                  </span>
                </div>

                {/* 2x2 Card System (2 columns on tablet/desktop) */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {productsList.map((p) => (
                    <article
                      key={p.id || p.slug}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#DDE5EE] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0050FF]/40 hover:shadow-lg"
                    >
                      {/* Product Image Stage */}
                      <div className="relative flex h-[220px] items-center justify-center overflow-hidden bg-slate-50/60 p-5 border-b border-slate-100">
                        <img
                          src={p.image}
                          alt={p.name || "Product"}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                        />
                        {p.brand && (
                          <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-0.5 text-[10.5px] font-bold text-[#071D49] border border-slate-200 shadow-2xs">
                            {p.brand}
                          </span>
                        )}
                      </div>

                      {/* Product Body */}
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E82027]">
                          {section.label}
                        </p>
                        <h4 className="mt-1 font-display text-[18px] font-bold leading-snug text-[#071D49] group-hover:text-[#0050FF] transition">
                          {p.name}
                        </h4>
                        {/* Feature Bullets */}
                        {p.features && p.features.length > 0 && (
                          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 flex-1">
                            {p.features.map((f: string) => (
                              <li key={f} className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-600">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E82027]" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Single Enquire Now Action Button */}
                        <div className="mt-6 pt-4 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => handleOpenModal(p.name, section.name)}
                            className="w-full rounded-xl bg-[#061A30] hover:bg-[#E82027] px-4 py-3 text-center text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
                          >
                            <span>Enquire Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Interactive Request Quote Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedProduct.title}
        productCategory={`Railways — ${selectedProduct.category}`}
      />
    </div>
  );
}


