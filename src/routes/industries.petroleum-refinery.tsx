import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { AnimatedIndustryBanner } from "../components/AnimatedIndustryBanner";
import { petroleumRefineryCategories } from "../components/PetroleumRefinerySection";
import { EnquiryModal } from "../components/EnquiryModal";

import heroPetroleumRefinery from "../assets/hero-petroleum-refinery.png";
import bannerAsset from "../assets/petroleum-refinery-banner.jpg";

export const Route = createFileRoute("/industries/petroleum-refinery")({
  head: () => ({
    meta: [
      { title: "Petroleum & Refinery Testing Solutions — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Intrinsically safe multimeters, Ex-proof voltage testers, thermal imagers and electrical audit instruments for oil & gas refineries.",
      },
      { property: "og:title", content: "Petroleum & Refinery Testing Solutions — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Intrinsically safe test & measurement instruments for hazardous environments in petroleum, oil and chemical refineries.",
      },
    ],
  }),
  component: PetroleumRefineryPage,
});

function PetroleumRefineryPage() {
  const category = petroleumRefineryCategories[0];
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<{ title: string; category?: string }>({
    title: "",
    category: "",
  });

  const handleRequestQuote = (title: string, catName: string) => {
    setEnquiryProduct({ title, category: catName });
    setModalOpen(true);
  };

  return (
    <SiteLayout>
      <PageHero
        bgImage={heroPetroleumRefinery}
        eyebrow="Industry Sector"
        title="Petroleum & Refinery Testing Solutions"
        description="Intrinsically-safe and Ex-rated test instruments for petroleum, oil & gas and refinery hazardous-area maintenance."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: "Petroleum & Refinery" },
        ]}
      />

 <section className="bg-[#F7F9FC] px-6 py-8 md:py-10">
 <div className="container-page">
 <AnimatedIndustryBanner
 label="Petroleum Sector"
 heading="Petroleum Refinery"
 description="Explore specialized testing, diagnostic and safety equipment for petroleum, refinery, chemical and hazardous industrial applications."
 bannerImage={bannerAsset}
 industryType="petroleum-refinery"
 />

 <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
 <div className="max-w-2xl">
 <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#E82027]">
 {category.label}
 </p>
 <h3 className="mt-1.5 font-display text-[26px] font-bold text-[#071D49] md:text-[30px]">
 {category.name} Products
 </h3>
 <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
 {category.description}
 </p>
 </div>
 <p className="text-[13px] text-slate-500">
 Showing{" "}
 <span className="font-semibold text-[#071D49]">
 {category.products.length}
 </span>{" "}
 products
 </p>
 </div>

 {/* 2-column Grid display for Dropdown Industry Page */}
 <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
 {category.products.map((p) => (
 <article
 key={p.id}
 className="group flex flex-col overflow-hidden rounded-[14px] border border-[#DDE5EE] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
 >
 <div className="flex h-[220px] items-center justify-center overflow-hidden bg-white p-4">
 <img
 src={p.image}
 alt={p.imageAlt}
 className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
 />
 </div>
 <div className="flex flex-1 flex-col border-t border-slate-100 p-5">
 <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E82027]">
 {category.label}
 </p>
 {p.brand && (
 <p className="mt-0.5 text-[11px] font-medium text-slate-500">
 {p.brand}
 </p>
 )}
 <h4 className="mt-1.5 font-display text-[18px] font-semibold leading-snug text-[#071D49]">
 {p.title}
 </h4>
 <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
 {p.shortDescription}
 </p>
 <ul className="mt-3 space-y-1.5">
 {p.features.map((f) => (
 <li
 key={f}
 className="flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-600"
 >
 <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E82027]" />
 <span>{f}</span>
 </li>
 ))}
 </ul>
              <button
                type="button"
                onClick={() => handleRequestQuote(p.title, category.name)}
                className="w-full rounded-lg bg-[#062653] px-4 py-2.5 text-center text-[13px] font-semibold text-white transition hover:bg-[#071D49]"
              >
                Request Quote
              </button>
            </div>
          </article>
        ))}
      </div>
      </div>
      </section>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={enquiryProduct.title}
        productCategory={`Petroleum & Refinery / ${enquiryProduct.category || category.name}`}
        price="Contact for OEM Price"
      />
    </SiteLayout>
  );
}
