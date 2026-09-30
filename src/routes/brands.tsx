import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Send,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { canonicalBrand, brandSlug } from "../data/products";
import { useProducts, useBrands } from "../lib/use-catalog";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Authorized Brands & Technology Partners — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Shylendra Electronics represents Chauvin Arnoux, Doble and Tietzsch — trusted global test & measurement brands.",
      },
      {
        property: "og:title",
        content: "Authorized Brands & Technology Partners — Shylendra Electronics",
      },
      {
        property: "og:description",
        content:
          "Partnering with trusted global brands to deliver reliable test and measurement solutions.",
      },
      { property: "og:url", content: "/brands" },
    ],
    links: [{ rel: "canonical", href: "/brands" }],
  }),
  component: BrandsPage,
});

type Brand = {
  id: string;
  name: string;
  origin: string;
  short: string;
  about: string;
  categories: string[];
  industries: string[];
  color: string;
  logo: string;
};

// Brand metadata matching the exact visual card layout
const BRAND_META: Brand[] = [
  {
    id: "chauvin-arnoux",
    name: "Chauvin Arnoux",
    origin: "France",
    short:
      "Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors and for measuring physical quantities.",
    about:
      "CHAUVIN ARNOUX designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for use in the electrical and electronics sectors and for measuring physical quantities.",
    color: "from-blue-600 to-blue-800",
    logo: "/assets/brands/chauvin-arnoux-new.png",
    categories: ["Test & Measurement", "Diagnostics"],
    industries: ["Power Sector", "Railways", "Laboratory", "Manufacturing"],
  },
  {
    id: "doble",
    name: "Doble",
    origin: "USA",
    short:
      "The world's most trusted brand in electrical diagnostics — equipping power system operators with the tools, knowledge and insights to meet tomorrow's demands.",
    about:
      "We envision a future where every electrical power system is safe, secure, and reliable. Our mission is to equip electrical power system operators with the means, knowledge, and insights to meet the increasing demands of this rapidly changing world. That's why Doble is the world's most trusted brand in electrical diagnostics. We provide energy system engineers with the tools, insights, and confidence to anticipate and overcome tomorrow's power demands today.",
    color: "from-blue-600 to-blue-800",
    logo: "/assets/brands/doble.svg",
    categories: ["Test & Measurement", "Diagnostics"],
    industries: ["Power Sector", "Substations", "Generation", "Transmission"],
  },
  {
    id: "tietzsch",
    name: "Tietzsch",
    origin: "Germany",
    short:
      "Voltage testers and testing devices — trust in safety, 60+ years of experience and quality, including Ex-proof devices.",
    about:
      "Tietzsch voltage testers and testing devices — trust in safety, 60 years of experience and quality. In 1953 the first voltage tester was introduced by Tietzsch; 60 years of experience continue with testers such as Ex-proof devices.",
    color: "from-blue-600 to-blue-800",
    logo: "/assets/brands/tietzsch-logo.png",
    categories: ["Test & Measurement", "Diagnostics"],
    industries: ["Railways", "Metro Railways", "Power Sector", "Safety & Audits"],
  },
];

function BrandsPage() {
  const [active, setActive] = useState<any | null>(null);
  const [enquireBrand, setEnquireBrand] = useState<any | null>(null);
  const { brands: liveBrands } = useBrands();
  const { products: liveProducts } = useProducts();

  const displayBrands = useMemo(() => {
    if (liveBrands.length > 0) {
      return liveBrands.map((b) => {
        let logoSrc = b.logo || "/assets/brands/chauvin-arnoux-new.png";
        if (b.name?.toLowerCase().includes("doble")) {
          logoSrc = "/assets/brands/doble.svg";
        } else if (b.name?.toLowerCase().includes("tietzsch")) {
          logoSrc = "/assets/brands/tietzsch-logo.png";
        }
        return {
          id: b.slug || b.id,
          name: b.name,
          origin: b.country || "International",
          short: b.description || "Leading test and measurement brand.",
          about: b.description || b.name,
          color: "from-blue-600 to-blue-800",
          logo: logoSrc,
          website: b.website,
          categories: ["Test & Measurement", "Diagnostics"],
          industries: ["Power Sector", "Railways", "Laboratory"],
        };
      });
    }
    return BRAND_META;
  }, [liveBrands]);

  const brandProductCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of liveProducts) {
      const c = canonicalBrand(p.brand) || p.brand;
      if (!c) continue;
      const bSlug = brandSlug(c);
      map.set(bSlug, (map.get(bSlug) || 0) + 1);
      map.set(c, (map.get(c) || 0) + 1);
      map.set(c.toLowerCase(), (map.get(c.toLowerCase()) || 0) + 1);
    }
    return map;
  }, [liveProducts]);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Global Instrumentation"
        title="Authorized Brands & Technology Partners"
        description="Partnering with trusted global and Indian brands to deliver reliable test and measurement solutions."
        crumbs={[{ label: "Home", to: "/" }, { label: "Brands & Partners" }]}
      />

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="container-page grid gap-4 sm:grid-cols-3">
          {[
            { icon: Handshake, label: "Authorized Channel Partner" },
            { icon: ShieldCheck, label: "Genuine Warranty & Calibration" },
            { icon: Zap, label: "Application-Focused Support" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10 text-electric">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-navy-deep">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand grid */}
      <section className="bg-slate-50 py-14">
        <div className="container-page">
          <div className="mb-8 max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">
              Our Brands
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-deep md:text-4xl">
              Trusted brands we represent
            </h2>
            <p className="mt-3 text-muted-foreground">
              Each brand is chosen for engineering quality, industry relevance and
              long-term service support — so you get the right instrument for the
              job.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayBrands.map((b) => {
              const count =
                brandProductCounts.get(b.name) ||
                brandProductCounts.get(b.id) ||
                0;
              return (
                <article
                  key={b.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`bg-gradient-to-br ${b.color} p-6 text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl bg-white p-0 shadow-sm ring-1 ring-slate-200">
                        <BrandLogo brand={b} className="h-full w-full" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70">
                          {b.origin}
                        </p>
                        <h3 className="font-display text-lg font-bold">{b.name}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {b.short}
                    </p>
                    <div className="mt-4">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-navy-deep/60">
                        Product Categories
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {b.categories.slice(0, 4).map((c) => (
                          <span
                            key={c}
                            className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-navy-deep"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-auto flex gap-2 pt-5">
                      <button
                        type="button"
                        onClick={() => setActive(b)}
                        className="flex-1 rounded-lg border border-electric px-3 py-2 text-xs font-semibold text-electric transition hover:bg-electric hover:text-white cursor-pointer"
                      >
                        About Brand
                      </button>
                      <Link
                        to="/products"
                        search={{ brand: b.name }}
                        className="flex-1 rounded-lg bg-navy-deep px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-[#E82027] cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>View Products</span>
                        {count > 0 ? <span>({count})</span> : ""}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner trust */}
      <section className="bg-white py-14">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">
              Partner Network
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep md:text-3xl">
              Why our partner network matters
            </h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-muted-foreground">
              Our partner network allows us to provide technically reliable,
              application-focused, and industry-ready testing and measurement
              solutions. Direct manufacturer relationships mean genuine products,
              factory calibration, engineering-level application support, and
              long-term service continuity for every instrument we supply.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Direct factory support & training",
                "Genuine warranty & spares",
                "Factory / NABL calibration",
                "Application engineering assistance",
                "Long product lifecycle support",
                "On-site demonstration",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2 text-sm text-navy-deep">
                  <CheckCircle2 className="h-4 w-4 text-electric" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[image:var(--gradient-hero)] py-16 text-white">
        <div className="container-page text-center">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold md:text-4xl">
            Looking for a Specific Brand Product?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85">
            Tell us the brand, model or application — our engineers will confirm
            availability, pricing and delivery for your requirement.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <button
              type="button"
              onClick={() => setEnquireBrand(BRAND_META[0])}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F1A80A] hover:bg-[#E29A00] px-7 py-3.5 text-sm font-bold text-[#040C1A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <span>Send Enquiry</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-7 py-3.5 text-sm font-bold text-[#061D46] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              Contact Sales Team
            </Link>
          </div>
        </div>
      </section>

      {/* Brand About Modal */}
      {active && (
        <BrandModal
          brand={active}
          onClose={() => setActive(null)}
          onEnquire={(b) => {
            setActive(null);
            setEnquireBrand(b);
          }}
          products={liveProducts}
        />
      )}

      {/* General Brand Enquiry Modal */}
      {enquireBrand && (
        <EnquiryModal brand={enquireBrand} onClose={() => setEnquireBrand(null)} />
      )}
    </SiteLayout>
  );
}

function BrandModal({
  brand,
  products = [],
  onClose,
  onEnquire,
}: {
  brand: Brand;
  products?: any[];
  onClose: () => void;
  onEnquire: (b: Brand) => void;
}) {
  const brandProducts = products.filter(
    (p) => canonicalBrand(p.brand) === brand.name || p.brand?.toLowerCase() === brand.name?.toLowerCase(),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`About ${brand.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 rounded-full bg-slate-100 p-1 text-navy-deep transition hover:bg-slate-200 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <div className={`bg-gradient-to-br ${brand.color} p-6 text-white`}>
          <div className="flex items-center gap-4">
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl bg-white p-0 shadow-sm ring-1 ring-slate-200">
              <BrandLogo brand={brand} className="h-full w-full" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70">
                {brand.origin} · Authorized Partner
              </p>
              <h3 className="font-display text-2xl font-bold">{brand.name}</h3>
            </div>
          </div>
        </div>
        <div className="overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {brand.about}
          </p>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">
              Sample Products Available
            </p>
            {brandProducts.length > 0 ? (
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {brandProducts.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="w-full text-left flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs font-medium text-navy-deep transition hover:border-electric hover:text-electric"
                    >
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      <span className="truncate">{p.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                Contact us for the latest catalogue.
              </p>
            )}
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">
              Industries Served
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {brand.industries.map((i) => (
                <span
                  key={i}
                  className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-navy-deep"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 p-4">
          <Link
            to="/products"
            search={{ brand: brand.name }}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-deep transition hover:border-electric hover:text-electric cursor-pointer"
          >
            View All {brand.name} Products ({brandProducts.length})
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(brand)}
            className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2 text-sm font-semibold text-white transition hover:bg-electric/90 cursor-pointer"
          >
            Request Quote <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function EnquiryModal({
  brand,
  onClose,
}: {
  brand: Brand;
  onClose: () => void;
}) {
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
      city: data.city || "",
      service_or_product: `${brand.name} — ${data.requirement || "Product Enquiry"}`,
      source_url: typeof window !== "undefined" ? window.location.href : "/brands",
      message: [
        data.requirement ? `Requirement: ${data.requirement}` : "",
        data.message ? `Message: ${data.message}` : "",
        data.city ? `City: ${data.city}` : "",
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

    toast.success("Enquiry received. We'll respond within 1 business day.");
    setSubmitting(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${brand.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground transition hover:bg-slate-100 hover:text-navy-deep cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="border-b border-slate-200 bg-slate-50 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-electric">
            Brand Enquiry
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-navy-deep">
            {brand.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            Tell us the model or application you need.
          </p>
        </div>
        <form onSubmit={onSubmit} className="max-h-[70vh] overflow-y-auto p-5">
          <input type="hidden" name="brand" value={brand.name} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field name="name" label="Name" required />
            <Field name="company" label="Company" required />
            <Field name="email" label="Email" type="email" required />
            <Field name="phone" label="Phone" type="tel" required />
            <Field name="city" label="City" required />
            <Field name="requirement" label="Requirement" required />
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy-deep/70">
                Message
              </label>
              <textarea
                name="message"
                rows={3}
                maxLength={1000}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
              />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:text-navy-deep cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2 text-sm font-semibold text-white transition hover:bg-electric/90 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Submitting…" : "Send Enquiry"}{" "}
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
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
      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy-deep/70">
        {label}
        {required && " *"}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={255}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
      />
    </div>
  );
}

function BrandLogo({
  brand,
  className = "",
  invert = false,
}: {
  brand: Brand;
  className?: string;
  invert?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-label={brand.name}
      >
        <span
          className={`font-display text-base font-bold tracking-tight ${
            invert ? "text-white" : "text-navy-deep"
          }`}
        >
          {brand.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </span>
      </div>
    );
  }
  return (
    <img
      src={brand.logo}
      alt={`${brand.name} logo`}
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
      style={{ objectFit: "contain" }}
    />
  );
}
