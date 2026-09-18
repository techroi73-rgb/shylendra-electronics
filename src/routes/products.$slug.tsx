import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  HelpCircle,
  Phone,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { EnquiryModal } from "../components/EnquiryModal";
import {
  getProductBySlug,
  getRelatedProducts,
  getFallbackFeatures,
  getFallbackSpecs,
  getFallbackApplications,
  getFallbackDownloads,
  canonicalBrand,
} from "../data/products";
import { useProduct } from "../lib/use-catalog";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return { initialProduct: product || null, slug: params.slug };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.initialProduct;
    if (!product) {
      return {
        meta: [
          { title: "Product Details — Shylendra Electronics" },
        ],
      };
    }
    return {
      meta: [
        {
          title: `${product.name} | ${product.brand} — Shylendra Electronics`,
        },
        {
          name: "description",
          content: product.description?.slice(0, 155),
        },
        {
          property: "og:title",
          content: `${product.name} | ${product.brand}`,
        },
        {
          property: "og:description",
          content: product.description?.slice(0, 155),
        },
        { property: "og:image", content: product.image },
      ],
      links: [{ rel: "canonical", href: `/products/${product.slug}` }],
    };
  },
  errorComponent: () => (
    <SiteLayout>
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-2xl font-bold">
          Unable to load instrument details
        </h1>
        <Link
          to="/products"
          className="mt-4 inline-block text-primary hover:underline"
        >
          Back to Products
        </Link>
      </div>
    </SiteLayout>
  ),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { initialProduct, slug } = Route.useLoaderData();
  const { product, loading } = useProduct(slug, initialProduct);
  const [modalOpen, setModalOpen] = useState(false);

  if (loading && !product) {
    return (
      <SiteLayout>
        <div className="container-page py-24 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#061A30] border-r-transparent align-[-0.125em]" />
          <p className="mt-4 text-sm text-slate-500">Loading instrument details...</p>
        </div>
      </SiteLayout>
    );
  }

  if (!product) {
    return (
      <SiteLayout>
        <div className="container-page py-24 text-center">
          <h1 className="font-display text-2xl font-bold text-navy-deep">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            The instrument you requested could not be located in our catalog.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/products"
              className="rounded-xl bg-[#061A30] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E82027] transition"
            >
              Browse Products
            </Link>
            <Link
              to="/brands"
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              View Brands
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const features = getFallbackFeatures(product);
  const specs = getFallbackSpecs(product);
  const applications = getFallbackApplications(product);
  const downloads = getFallbackDownloads(product);
  const related = getRelatedProducts(product, 3);
  const brandName = canonicalBrand(product.brand) || product.brand;

  return (
    <SiteLayout>
      <PageHero
        eyebrow={brandName}
        title={product.name}
        description={product.description}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: product.name },
        ]}
      >
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-white/20 px-3 py-1 font-bold text-white backdrop-blur">
            {product.category}
          </span>
          <span className="rounded-full bg-[#E82027] px-3 py-1 font-bold text-white">
            {brandName}
          </span>
        </div>
      </PageHero>

      {/* Main Content Area */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          {/* Left: Product Image & Quick Actions */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="sticky top-28 w-full flex flex-col items-center gap-6">
              <div className="flex h-[360px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 shadow-xs md:h-[420px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Action Buttons */}
              <div className="w-full space-y-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="w-full rounded-xl bg-[#061A30] hover:bg-[#E82027] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Request Price &amp; Quotation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <Link
                  to="/contact"
                  className="block w-full rounded-xl border border-slate-300 bg-white hover:bg-slate-50 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-800 transition"
                >
                  Speak with an Engineer
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Technical Specifications & Features */}
          <div className="lg:col-span-7 space-y-10">
            {/* Overview / Description */}
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#061A30]">
                Instrument Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {product.overview || product.description}
              </p>
            </div>

            {/* Key Features */}
            {features.length > 0 && (
              <div>
                <h3 className="font-display text-lg font-bold text-[#061A30] mb-4">
                  Key Capabilities &amp; Features
                </h3>
                <ul className="grid gap-3 sm:grid-cols-1">
                  {features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs font-medium text-slate-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E82027]" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technical Specifications */}
            {specs.length > 0 && (
              <div>
                <h3 className="font-display text-lg font-bold text-[#061A30] mb-4">
                  Technical Specifications
                </h3>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-slate-200">
                      {specs.map((spec, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                        >
                          <td className="w-1/3 px-4 py-3 font-bold text-slate-900 border-r border-slate-200">
                            {spec.label}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Applications */}
            {applications.length > 0 && (
              <div>
                <h3 className="font-display text-lg font-bold text-[#061A30] mb-4">
                  Recommended Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
          <div className="container-page">
            <h2 className="font-display text-2xl font-bold text-[#061A30] mb-8">
              Related Instruments &amp; Systems
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => {
                const rBrand = canonicalBrand(rel.brand) || rel.brand;
                return (
                  <article
                    key={rel.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-[190px] items-center justify-center bg-slate-50 p-4 border-b border-slate-100">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="max-h-full max-w-full object-contain transition group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {rel.category}
                      </span>
                      <h4 className="mt-1 font-display text-sm font-bold text-[#061A30]">
                        {rel.name}
                      </h4>
                      <div className="mt-auto pt-3">
                        <Link
                          to="/products/$slug"
                          params={{ slug: rel.slug }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0050FF] hover:text-[#E82027]"
                        >
                          <span>View Specs</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={product.name}
        productCategory={`${brandName} — ${product.category}`}
      />
    </SiteLayout>
  );
}
