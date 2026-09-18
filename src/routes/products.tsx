import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Filter,
  Search,
  SlidersHorizontal,
  X,
  Package,
} from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { EnquiryModal } from "../components/EnquiryModal";
import {
  canonicalBrand,
  type Product,
} from "../data/products";
import { useProducts } from "../lib/use-catalog";

type ProductsSearch = {
  brand?: string;
  category?: string;
  search?: string;
};

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => {
    return {
      brand: typeof search.brand === "string" ? search.brand : undefined,
      category: typeof search.category === "string" ? search.category : undefined,
      search: typeof search.search === "string" ? search.search : undefined,
    };
  },
  head: () => ({
    meta: [
      {
        title: "Products Catalog | Test & Measurement Instruments — Shylendra Electronics",
      },
      {
        name: "description",
        content: "Explore electrical test and measurement instruments from Chauvin Arnoux, Doble and Tietzsch represented by Shylendra Electronics.",
      },
      {
        property: "og:title",
        content: "Products Catalog | Test & Measurement Instruments — Shylendra Electronics",
      },
      {
        property: "og:description",
        content:
          "Authorized instruments for power sector, railways, laboratories, refineries and industrial plant maintenance.",
      },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsCatalogPage,
});

const BRANDS_LIST = ["All", "Chauvin Arnoux", "Doble", "Tietzsch"];

function ProductsCatalogPage() {
  const searchParams = Route.useSearch();
  const { products: liveProducts, brands: dynamicBrands } = useProducts();
  const [selectedBrand, setSelectedBrand] = useState<string>(
    searchParams.brand || "All",
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.category || "All",
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.search || "",
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{
    name: string;
    category: string;
  }>({ name: "", category: "" });

  useEffect(() => {
    if (searchParams.brand) {
      setSelectedBrand(searchParams.brand);
    }
  }, [searchParams.brand]);

  useEffect(() => {
    if (searchParams.category) {
      setSelectedCategory(searchParams.category);
    }
  }, [searchParams.category]);

  const categoriesList = useMemo(() => {
    const filteredByBrand = liveProducts.filter((p) => {
      const cBrand = canonicalBrand(p.brand) || p.brand;
      return (
        selectedBrand === "All" ||
        cBrand.toLowerCase() === selectedBrand.toLowerCase()
      );
    });
    const cats = Array.from(new Set(filteredByBrand.map((p) => p.category))).filter(
      Boolean,
    );
    return ["All", ...cats];
  }, [liveProducts, selectedBrand]);

  const filteredProducts = useMemo(() => {
    return liveProducts.filter((p) => {
      const cBrand = canonicalBrand(p.brand) || p.brand;
      if (
        selectedBrand !== "All" &&
        cBrand.toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false;
      }

      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inName = p.name.toLowerCase().includes(q);
        const inDesc = p.description?.toLowerCase().includes(q);
        const inCat = p.category?.toLowerCase().includes(q);
        const inBrand = p.brand?.toLowerCase().includes(q);
        if (!inName && !inDesc && !inCat && !inBrand) return false;
      }

      return true;
    });
  }, [liveProducts, selectedBrand, selectedCategory, searchQuery]);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={
          selectedBrand !== "All"
            ? `${selectedBrand} Instrumentation`
            : "Authorized Products"
        }
        title={
          selectedBrand !== "All"
            ? `${selectedBrand} Products`
            : "Electrical Test & Measurement Instruments"
        }
        description={
          selectedBrand !== "All"
            ? `Explore certified ${selectedBrand} testing and measurement instruments represented by Shylendra Electronics.`
            : "Comprehensive portfolio of certified diagnostic, protection, and safety testing instruments for power, railway, laboratory, and industrial applications."
        }
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Brands", to: "/brands" },
          ...(selectedBrand !== "All"
            ? [{ label: selectedBrand }]
            : [{ label: "Products" }]),
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/brands"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Brands</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#E82027] to-[#B01218] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5"
          >
            <span>Request Catalog &amp; Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      {/* Filter and Search Bar */}
      <section className="border-b border-slate-200 bg-white py-6">
        <div className="container-page flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Brand:
            </span>
            {dynamicBrands.map((b) => {
              const isSelected =
                selectedBrand.toLowerCase() === b.toLowerCase();
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setSelectedBrand(b);
                    setSelectedCategory("All");
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? "bg-[#061A30] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Dropdown */}
            {categoriesList.length > 1 && (
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-[#0050FF] focus:bg-white cursor-pointer"
              >
                <option value="All">All Categories</option>
                {categoriesList
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            )}

            {/* Search Input */}
            <div className="relative min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-7 py-2 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#0050FF] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-[#F8FAFC] py-14">
        <div className="container-page">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-600">
              Showing{" "}
              <span className="text-slate-900 font-extrabold">
                {filteredProducts.length}
              </span>{" "}
              {selectedBrand !== "All" ? `${selectedBrand} instruments` : "instruments"}
            </p>
            {(selectedBrand !== "All" ||
              selectedCategory !== "All" ||
              searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("All");
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#E82027] hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((p) => {
                const brandName = canonicalBrand(p.brand) || p.brand;
                return (
                  <article
                    key={p.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
                  >
                    {/* Image Container */}
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="relative flex h-[230px] items-center justify-center overflow-hidden bg-slate-50 p-6 border-b border-slate-100"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wide uppercase shadow-xs ${
                          brandName === "Chauvin Arnoux"
                            ? "bg-[#06265A] text-white"
                            : brandName === "Doble"
                            ? "bg-[#0050FF] text-white"
                            : "bg-[#E82027] text-white"
                        }`}
                      >
                        {brandName}
                      </span>
                    </Link>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                        {p.category}
                      </span>
                      <h3 className="mt-1 font-display text-[16px] font-extrabold text-[#061A30]">
                        {p.name}
                      </h3>
                      {p.features && p.features.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 flex-1">
                          {p.features.map((feat, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-600"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E82027]" />
                              <span className="leading-relaxed">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-5 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProduct({
                              name: p.name,
                              category: `${brandName} — ${p.category}`,
                            });
                            setModalOpen(true);
                          }}
                          className="w-full rounded-xl bg-[#061A30] hover:bg-[#E82027] py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>Enquire Now</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center rounded-2xl border border-dashed border-slate-300 bg-white">
              <p className="text-base font-bold text-slate-700">
                No instruments found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try selecting another brand or clearing filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedProduct.name}
        productCategory={selectedProduct.category}
      />
    </SiteLayout>
  );
}
