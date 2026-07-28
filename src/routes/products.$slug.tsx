import { useMemo, useState } from"react";
import { createFileRoute, Link, notFound } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 Download,
 FileText,
 Mail,
 Phone,
 Send,
 Sparkles,
 Wrench,
 Factory,
 TrainFront,
 FlaskConical,
 Fuel,
 Cog,
 ShieldCheck,
 Zap,
 ChevronRight,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"../components/layout/SiteLayout";
import {
 getProductBySlug,
 getRelatedProducts,
 getFallbackApplications,
 getFallbackFeatures,
 getFallbackSpecs,
 getFallbackDownloads,
 type Product,
} from"../data/products";

export const Route = createFileRoute("/products/$slug")({
 loader: ({ params }) => {
 const product = getProductBySlug(params.slug);
 if (!product) throw notFound();
 return { product };
 },
 head: ({ loaderData, params }) => {
 if (!loaderData) {
 return {
 meta: [
 { title:"Product not found — Shylendra Electronics" },
 { name:"robots", content:"noindex" },
 ],
 };
 }
 const p = loaderData.product;
 const title = `${p.name} — ${p.brand} ${p.category} | Shylendra Electronics`;
 const description = `${p.description} Supplied by Shylendra Electronics for ${p.industries.join(",")} applications. Request quote, brochure and technical support.`;
 const url = `/products/${params.slug}`;
 const productSchema = {
"@context":"https://schema.org",
"@type":"Product",
 name: p.name,
 description: p.description,
 brand: {"@type":"Brand", name: p.brand },
 category: p.category,
 image: p.image,
 sku: p.id,
 };
 const breadcrumbSchema = {
"@context":"https://schema.org",
"@type":"BreadcrumbList",
 itemListElement: [
 {"@type":"ListItem", position: 1, name:"Home", item:"/" },
 {"@type":"ListItem", position: 2, name:"Products", item:"/products" },
 {"@type":"ListItem", position: 3, name: p.name, item: url },
 ],
 };
 return {
 meta: [
 { title },
 { name:"description", content: description },
 { property:"og:title", content: title },
 { property:"og:description", content: description },
 { property:"og:type", content:"product" },
 { property:"og:url", content: url },
 { property:"og:image", content: p.image },
 ],
 links: [{ rel:"canonical", href: url }],
 scripts: [
 { type:"application/ld+json", children: JSON.stringify(productSchema) },
 { type:"application/ld+json", children: JSON.stringify(breadcrumbSchema) },
 ],
 };
 },
 component: ProductDetailPage,
 notFoundComponent: ProductNotFound,
 errorComponent: ({ reset }) => (
 <SiteLayout>
 <div className="container-page py-24 text-center">
 <h1 className="font-display text-2xl font-bold text-navy-deep">Something went wrong</h1>
 <button onClick={reset} className="mt-4 text-electric hover:underline">Try again</button>
 </div>
 </SiteLayout>
 ),
});

const INDUSTRY_ICONS: Record<string, typeof Zap> = {
"Power Sector": Zap,
"Railways & Metro": TrainFront,
 Laboratory: FlaskConical,
"Petroleum & Refinery": Fuel,
"Plant Maintenance": Wrench,
 Manufacturing: Factory,
 Substations: Cog,
"Safety & Audits": ShieldCheck,
};

const INDUSTRY_ROUTES: Record<string, string> = {
"Power Sector":"/industries/power-sector",
"Railways & Metro":"/industries/railways-metro",
 Laboratory:"/industries/laboratory",
"Petroleum & Refinery":"/industries/petroleum-refinery",
"Plant Maintenance":"/industries/plant-maintenance",
 Manufacturing:"/industries/manufacturing",
 Substations:"/industries/substations",
"Safety & Audits":"/industries/safety-audits",
};

function ProductDetailPage() {
 const { product } = Route.useLoaderData() as { product: Product };
 const [activeImage, setActiveImage] = useState(product.image);

 const gallery = useMemo(() => {
 const g = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
 return Array.from(new Set([product.image, ...g]));
 }, [product]);

 const features = getFallbackFeatures(product);
 const specs = getFallbackSpecs(product);
 const applications = getFallbackApplications(product);
 const downloads = getFallbackDownloads(product);
 const related = getRelatedProducts(product);

 return (
 <SiteLayout>
 {/* Breadcrumbs */}
 <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-slate-50">
 <div className="container-page flex flex-wrap items-center gap-1 py-3 text-xs text-muted-foreground">
 <Link to="/" className="hover:text-electric">Home</Link>
 <ChevronRight className="h-3 w-3" />
 <Link to="/products" className="hover:text-electric">Products</Link>
 <ChevronRight className="h-3 w-3" />
 <span className="font-medium text-navy-deep">{product.name}</span>
 </div>
 </nav>

 {/* Hero */}
 <section className="bg-white py-10 md:py-14">
 <div className="container-page grid gap-10 lg:grid-cols-2">
 <div>
 <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
 <img
 src={activeImage}
 alt={`${product.name} — ${product.brand} ${product.category}`}
 className="aspect-[4/3] w-full object-cover"
 />
 </div>
 {gallery.length > 1 && (
 <div className="mt-3 flex gap-2">
 {gallery.map((src, i) => (
 <button
 key={i}
 type="button"
 onClick={() => setActiveImage(src)}
 className={`h-16 w-20 overflow-hidden rounded-lg border-2 transition ${
 activeImage === src ?"border-electric" :"border-slate-200 hover:border-slate-300"
 }`}
 >
 <img src={src} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
 </button>
 ))}
 </div>
 )}
 </div>

 <div className="flex flex-col">
 <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">
 {product.brand} · {product.category}
 </p>
 <h1 className="mt-2 font-display text-3xl font-bold text-navy-deep md:text-4xl">
 {product.name}
 </h1>
 <p className="mt-4 text-base leading-relaxed text-muted-foreground">
 {product.description}
 </p>

 <div className="mt-5">
 <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-navy-deep/70">
 Suitable Industries
 </p>
 <div className="flex flex-wrap gap-2">
 {product.industries.map((i) => (
 <Link
 key={i}
 to={(INDUSTRY_ROUTES[i] ??"/products") as"/products"}
 className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-navy-deep transition hover:bg-electric hover:text-white"
 >
 {i}
 </Link>
 ))}
 </div>
 </div>

 <div className="mt-8 flex flex-wrap gap-3">
 <a href="#enquiry" className="btn-primary">
 Request Quote <ArrowRight className="ml-1 h-4 w-4" />
 </a>
 <a href="#downloads" className="btn-secondary">
 <Download className="mr-1 h-4 w-4" /> Download Brochure
 </a>
 <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-deep transition hover:border-electric hover:text-electric">
 <Phone className="h-4 w-4" /> Technical Expert
 </Link>
 </div>
 </div>
 </div>
 </section>

 {/* Overview */}
 <section className="bg-slate-50 py-14">
 <div className="container-page grid gap-8 lg:grid-cols-3">
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">Overview</p>
 <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep">
 About this {product.category.toLowerCase().replace(/s$/,"")}
 </h2>
 </div>
 <div className="lg:col-span-2">
 <p className="text-base leading-relaxed text-muted-foreground">
 {product.overview ??
 `${product.name} from ${product.brand} is engineered for ${product.industries.join(",").toLowerCase()} applications. Shylendra Electronics supplies, installs and supports the ${product.category.toLowerCase()} range across India with certified calibration, on-site demonstration and after-sales technical assistance.`}
 </p>
 </div>
 </div>
 </section>

 {/* Key Features */}
 <section className="bg-white py-14">
 <div className="container-page">
 <div className="mb-8 flex items-center gap-2">
 <Sparkles className="h-5 w-5 text-accent" />
 <h2 className="font-display text-2xl font-bold text-navy-deep">Key Features</h2>
 </div>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {features.map((f, i) => (
 <div key={i} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
 <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-electric" />
 <p className="text-sm leading-relaxed text-navy-deep">{f}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Specs */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Technical Specifications</h2>
 <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
 <table className="w-full text-sm">
 <tbody>
 {specs.map((s, i) => (
 <tr key={i} className={i % 2 === 0 ?"bg-white" :"bg-slate-50/60"}>
 <th scope="row" className="w-1/3 border-b border-slate-100 px-5 py-3 text-left font-semibold text-navy-deep">
 {s.label}
 </th>
 <td className="border-b border-slate-100 px-5 py-3 text-muted-foreground">{s.value}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 </section>

 {/* Applications */}
 <section className="bg-white py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Applications</h2>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {applications.map((a, i) => (
 <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
 <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10 text-electric">
 <Wrench className="h-5 w-5" />
 </div>
 <p className="text-sm font-medium text-navy-deep">{a}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Suitable Industries */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Suitable Industries</h2>
 <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
 {product.industries.map((i) => {
 const Icon = INDUSTRY_ICONS[i] ?? Zap;
 const to = INDUSTRY_ROUTES[i] ??"/products";
 return (
 <Link
 key={i}
 to={to as"/products"}
 className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-electric hover:shadow-md"
 >
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-deep/5 text-navy-deep group-hover:bg-electric group-hover:text-white">
 <Icon className="h-5 w-5" />
 </div>
 <span className="text-sm font-medium text-navy-deep">{i}</span>
 <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-electric" />
 </Link>
 );
 })}
 </div>
 </div>
 </section>

 {/* Downloads */}
 <section id="downloads" className="bg-white py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Downloads</h2>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {downloads.map((d, i) => (
 <a
 key={i}
 href={d.href}
 onClick={(e) => {
 if (d.href ==="#") {
 e.preventDefault();
 toast.info("Document will be available soon. Please request it via the enquiry form.");
 }
 }}
 className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-electric hover:shadow-md"
 >
 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-electric/10 text-electric">
 <FileText className="h-6 w-6" />
 </div>
 <div className="flex-1">
 <p className="font-medium text-navy-deep">{d.label}</p>
 <p className="text-xs uppercase tracking-wide text-muted-foreground">{d.type}</p>
 </div>
 <Download className="h-5 w-5 text-muted-foreground group-hover:text-electric" />
 </a>
 ))}
 </div>
 </div>
 </section>

 {/* Related Products */}
 {related.length > 0 && (
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Related Products</h2>
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {related.map((r) => (
 <Link
 key={r.id}
 to="/products/$slug"
 params={{ slug: r.slug }}
 className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <div className="aspect-[4/3] overflow-hidden bg-slate-100">
 <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
 </div>
 <div className="p-4">
 <p className="text-[11px] font-semibold uppercase tracking-wide text-electric">{r.brand}</p>
 <h3 className="mt-1 line-clamp-2 font-medium text-navy-deep">{r.name}</h3>
 </div>
 </Link>
 ))}
 </div>
 </div>
 </section>
 )}

 {/* Enquiry */}
 <section id="enquiry" className="bg-[image:var(--gradient-hero)] py-16 text-white">
 <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">Product Enquiry</p>
 <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
 Get a quote for {product.name}
 </h2>
 <p className="mt-4 text-white/85">
 Share your requirement and our engineers will respond with pricing,
 availability and technical guidance within 1 business day.
 </p>
 <ul className="mt-6 space-y-2 text-sm text-white/85">
 <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> Formal quotation via email</li>
 <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> Call-back from a product specialist</li>
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> On-site demonstration on request</li>
 </ul>
 </div>
 <EnquiryForm product={product} />
 </div>
 </section>
 </SiteLayout>
 );
}

function EnquiryForm({ product }: { product: Product }) {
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
 productSlug: product.slug,
 productName: product.name,
 ts: new Date().toISOString(),
 });
 localStorage.setItem(key, JSON.stringify(existing));
 toast.success("Enquiry received. We'll respond within 1 business day.");
 form.reset();
 } catch {
 toast.error("Something went wrong. Please try again.");
 } finally {
 setSubmitting(false);
 }
 };

 return (
 <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 text-navy-deep shadow-2xl">
 <input type="hidden" name="product" value={product.name} />
 <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
 <span className="font-semibold uppercase tracking-wide text-electric">Enquiring about:</span>{""}
 <span className="font-medium">{product.name}</span>
 </div>
 <div className="grid gap-3 sm:grid-cols-2">
 <Field name="name" label="Name" required />
 <Field name="company" label="Company" required />
 <Field name="email" label="Email" type="email" required />
 <Field name="phone" label="Phone" type="tel" required />
 <Field name="city" label="City" required />
 <Field name="quantity" label="Quantity / Requirement" required />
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
 <button
 type="submit"
 disabled={submitting}
 className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-electric/90 disabled:opacity-60"
 >
 {submitting ?"Submitting…" :"Submit Enquiry"} <Send className="h-4 w-4" />
 </button>
 </form>
 );
}

function Field({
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

function ProductNotFound() {
 return (
 <SiteLayout>
 <div className="container-page py-24 text-center">
 <h1 className="font-display text-3xl font-bold text-navy-deep">Product not found</h1>
 <p className="mt-3 text-muted-foreground">
 The product you're looking for isn't in our catalogue.
 </p>
 <Link to="/products" className="mt-6 inline-flex btn-primary">
 Browse all products <ArrowRight className="ml-1 h-4 w-4" />
 </Link>
 </div>
 </SiteLayout>
 );
}
