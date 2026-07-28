import { useMemo, useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 Search,
 Send,
 Star,
 X,
 Filter,
 Package,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import {
 products,
 CATEGORIES,
 BRANDS,
 INDUSTRIES,
 canonicalBrand,
 type Product,
} from"../data/products";

export const Route = createFileRoute("/products")({
 head: () => ({
 meta: [
 { title:"Test & Measurement Products — Shylendra Electronics" },
 {
 name:"description",
 content:
"Browse power quality analysers, thermal imagers, relay test kits, insulation testers, earth testers, clamp meters and more for industrial applications.",
 },
 { property:"og:title", content:"Test & Measurement Products — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Professional B2B catalogue of electrical and electronic testing instruments.",
 },
 { property:"og:url", content:"/products" },
 ],
 links: [{ rel:"canonical", href:"/products" }],
 }),
 component: ProductsPage,
});

/* data lives in ../data/products */



type SortKey ="featured" |"latest" |"name";

/* ------------------------------ page ------------------------------ */

function ProductsPage() {
 const [query, setQuery] = useState("");
 const [category, setCategory] = useState<string | null>(null);
 const [industry, setIndustry] = useState<string>("");
 const [brand, setBrand] = useState<string>("");
 const [sort, setSort] = useState<SortKey>("featured");
 const [quoteFor, setQuoteFor] = useState<Product | null>(null);
 const [sidebarOpen, setSidebarOpen] = useState(false);

 const filtered = useMemo(() => {
 const q = query.trim().toLowerCase();
 const list = products.filter((p) => {
 if (category && p.category !== category) return false;
 if (industry && !p.industries.includes(industry)) return false;
 if (brand && canonicalBrand(p.brand) !== brand) return false;
 if (q && !(`${p.name} ${p.description} ${p.category} ${p.brand}`.toLowerCase().includes(q))) return false;
 return true;
 });
 return [...list].sort((a, b) => {
 if (sort ==="featured") return Number(!!b.featured) - Number(!!a.featured);
 if (sort ==="latest") return b.createdAt.localeCompare(a.createdAt);
 return a.name.localeCompare(b.name);
 });
 }, [query, category, industry, brand, sort]);

 const featured = useMemo(() => products.filter((p) => p.featured).slice(0, 4), []);

 const clearFilters = () => {
 setQuery("");
 setCategory(null);
 setIndustry("");
 setBrand("");
 setSort("featured");
 };

 const activeFilters = [category, industry, brand, query].filter(Boolean).length;

 return (
 <SiteLayout>
 <PageHero
 eyebrow="Product Catalogue"
 title="Test & Measurement Products"
 description="Explore reliable electrical and electronic testing instruments for power, railways, laboratories, refineries, plant maintenance and industrial safety."
 crumbs={[{ label:"Home", to:"/" }, { label:"Products" }]}
 />

 {/* Featured strip */}
 <section className="bg-slate-50 py-12">
 <div className="container-page">
 <div className="mb-6 flex items-center gap-2">
 <Star className="h-5 w-5 text-accent" />
 <h2 className="font-display text-xl font-semibold text-navy-deep">Featured Products</h2>
 </div>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {featured.map((p) => (
 <Link
 key={p.id}
 to="/products/$slug"
 params={{ slug: p.slug }}
 className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <div className="aspect-[4/3] overflow-hidden bg-slate-100">
 <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
 </div>
 <div className="p-4">
 <p className="text-[11px] font-semibold uppercase tracking-wide text-electric">{p.brand}</p>
 <h3 className="mt-1 line-clamp-2 font-medium text-navy-deep">{p.name}</h3>
 </div>
 </Link>
 ))}
 </div>
 </div>
 </section>

 {/* Search + Filters */}
 <section className="border-b border-slate-200 bg-white py-6">
 <div className="container-page">
 <div className="flex flex-wrap items-center gap-3">
 <div className="relative flex-1 min-w-[220px]">
 <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
 <input
 value={query}
 onChange={(e) => setQuery(e.target.value.slice(0, 100))}
 placeholder="Search products…"
 className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 />
 </div>
 <select
 value={industry}
 onChange={(e) => setIndustry(e.target.value)}
 className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 >
 <option value="">All industries</option>
 {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
 </select>
 <select
 value={brand}
 onChange={(e) => setBrand(e.target.value)}
 className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 >
 <option value="">All brands</option>
 {BRANDS.map((b) => <option key={b}>{b}</option>)}
 </select>
 <select
 value={sort}
 onChange={(e) => setSort(e.target.value as SortKey)}
 className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 >
 <option value="featured">Sort: Featured</option>
 <option value="latest">Sort: Latest</option>
 <option value="name">Sort: Name (A–Z)</option>
 </select>
 {activeFilters > 0 && (
 <button
 onClick={clearFilters}
 className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-muted-foreground transition hover:border-electric hover:text-electric"
 >
 <X className="h-4 w-4" /> Clear filters
 </button>
 )}
 <button
 onClick={() => setSidebarOpen((v) => !v)}
 className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy-deep transition hover:border-electric hover:text-electric lg:hidden"
 >
 <Filter className="h-4 w-4" /> Categories
 </button>
 </div>
 </div>
 </section>

 {/* Sidebar + grid */}
 <section className="py-10">
 <div className="container-page grid gap-8 lg:grid-cols-[240px_1fr]">
 {/* Sidebar */}
 <aside className={`${sidebarOpen ?"block" :"hidden"} lg:block`}>
 <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
 <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-navy-deep">
 Categories
 </h3>
 <ul className="space-y-1">
 <li>
 <button
 onClick={() => setCategory(null)}
 className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
 category === null ?"bg-electric text-white" :"text-muted-foreground hover:bg-slate-100"
 }`}
 >
 All products
 </button>
 </li>
 {CATEGORIES.map((c) => {
 const count = products.filter((p) => p.category === c).length;
 return (
 <li key={c}>
 <button
 onClick={() => setCategory(c)}
 className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
 category === c ?"bg-electric text-white" :"text-muted-foreground hover:bg-slate-100"
 }`}
 >
 <span>{c}</span>
 <span className={`text-[11px] ${category === c ?"text-white/80" :"text-muted-foreground/70"}`}>
 {count}
 </span>
 </button>
 </li>
 );
 })}
 </ul>
 </div>
 </aside>

 {/* Grid */}
 <div>
 <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
 <p>Showing <span className="font-semibold text-navy-deep">{filtered.length}</span> of {products.length} products</p>
 {category && (
 <p>Category: <span className="font-semibold text-navy-deep">{category}</span></p>
 )}
 </div>

 {filtered.length === 0 ? (
 <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center">
 <Package className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
 <p className="font-medium text-navy-deep">No products match your filters</p>
 <button onClick={clearFilters} className="mt-4 text-sm font-semibold text-electric hover:underline">
 Clear filters
 </button>
 </div>
 ) : (
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {filtered.map((p) => (
 <article
 key={p.id}
 className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
 >
 <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
 <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
 {p.featured && (
 <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-deep">
 <Star className="h-3 w-3" /> Featured
 </span>
 )}
 </div>
 <div className="flex flex-1 flex-col p-5">
 <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide">
 <span className="text-electric">{p.category}</span>
 <span className="text-muted-foreground">{p.brand}</span>
 </div>
 <h3 className="mt-2 font-display text-base font-semibold text-navy-deep">{p.name}</h3>
 <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
 <div className="mt-3 flex flex-wrap gap-1">
 {p.industries.slice(0, 3).map((i) => (
 <span key={i} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-navy-deep">
 {i}
 </span>
 ))}
 {p.industries.length > 3 && (
 <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
 +{p.industries.length - 3}
 </span>
 )}
 </div>
 <div className="mt-auto flex gap-2 pt-5">
 <button
 type="button"
 onClick={() => setQuoteFor(p)}
 className="flex-1 rounded-lg bg-navy-deep px-3 py-2 text-xs font-semibold text-white transition hover:bg-navy-deep/90"
 >
 Request Quote
 </button>
 </div>
 </div>
 </article>
 ))}
 </div>
 )}
 </div>
 </div>
 </section>

 {/* CTA */}
 <section className="bg-[image:var(--gradient-hero)] py-16 text-white md:py-20">
 <div className="container-page text-center">
 <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold md:text-4xl">
 Need Help Selecting the Right Product?
 </h2>
 <p className="mx-auto mt-4 max-w-2xl text-white/85">
 Our engineers can help you match instruments to your application, arrange
 demonstrations and share formal quotations.
 </p>
 <div className="mt-8 flex flex-wrap justify-center gap-3">
 <Link to="/contact" className="btn-primary">Contact Technical Expert <ArrowRight className="ml-1 h-4 w-4" /></Link>
 <Link to="/services/demonstration" className="btn-secondary">Request Product Demo</Link>
 </div>
 </div>
 </section>

 {quoteFor && <QuoteModal product={quoteFor} onClose={() => setQuoteFor(null)} />}
 </SiteLayout>
 );
}

/* ------------------------------ quote modal ------------------------------ */

function QuoteModal({ product, onClose }: { product: Product; onClose: () => void }) {
 const [submitting, setSubmitting] = useState(false);

 const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
 e.preventDefault();
 setSubmitting(true);
 const form = e.currentTarget;
 const data = Object.fromEntries(new FormData(form).entries());
 try {
 const key ="product_enquiries";
 const existing = JSON.parse(localStorage.getItem(key) ||"[]");
 existing.push({
 ...data,
 productId: product.id,
 productName: product.name,
 ts: new Date().toISOString(),
 });
 localStorage.setItem(key, JSON.stringify(existing));
 toast.success("Quote request received. We'll respond within 1 business day.");
 onClose();
 } catch {
 toast.error("Something went wrong. Please try again.");
 } finally {
 setSubmitting(false);
 }
 };

 return (
 <div
 role="dialog"
 aria-modal="true"
 aria-label={`Request quote for ${product.name}`}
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
 className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground transition hover:bg-slate-100 hover:text-navy-deep"
 >
 <X className="h-5 w-5" />
 </button>
 <div className="border-b border-slate-200 bg-slate-50 p-5">
 <p className="text-[11px] font-semibold uppercase tracking-wide text-electric">Request a Quote</p>
 <h3 className="mt-1 font-display text-lg font-semibold text-navy-deep">{product.name}</h3>
 <p className="text-xs text-muted-foreground">{product.brand} · {product.category}</p>
 </div>
 <form onSubmit={onSubmit} className="max-h-[70vh] overflow-y-auto p-5">
 <input type="hidden" name="product" value={product.name} />
 <div className="grid gap-3 sm:grid-cols-2">
 <MField name="name" label="Name" required />
 <MField name="company" label="Company" required />
 <MField name="email" label="Email" type="email" required />
 <MField name="phone" label="Phone" type="tel" required />
 <MField name="city" label="City" required />
 <MField name="requirement" label="Requirement" required />
 <div className="sm:col-span-2">
 <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy-deep/70">Message</label>
 <textarea
 name="message"
 rows={3}
 maxLength={1000}
 className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 />
 </div>
 </div>
 <div className="mt-5 flex items-center justify-end gap-3">
 <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:text-navy-deep">
 Cancel
 </button>
 <button
 type="submit"
 disabled={submitting}
 className="inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2 text-sm font-semibold text-white transition hover:bg-electric/90 disabled:opacity-60"
 >
 {submitting ?"Submitting…" :"Submit"} <Send className="h-4 w-4" />
 </button>
 </div>
 <p className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
 <CheckCircle2 className="h-3 w-3 text-electric" /> Your details are used only for this enquiry.
 </p>
 </form>
 </div>
 </div>
 );
}

function MField({
 name,
 label,
 type ="text",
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
 {label}{required &&" *"}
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
