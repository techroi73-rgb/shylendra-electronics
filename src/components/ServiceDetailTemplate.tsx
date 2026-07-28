import { useState } from"react";
import { Link } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 Send,
 Factory,
 TrainFront,
 FlaskConical,
 Fuel,
 Wrench,
 Cog,
 ShieldCheck,
 Zap,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"./layout/SiteLayout";
import { PageHero } from"./PageHero";
import {
 getRelatedProductsForService,
 type Service,
} from"../data/services";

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

export function ServiceDetailTemplate({ service }: { service: Service }) {
 const Icon = service.icon;
 const products = getRelatedProductsForService(service);

 return (
 <SiteLayout>
 <PageHero
 eyebrow="Service"
 title={service.title}
 description={service.short}
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Services", to:"/services" },
 { label: service.title },
 ]}
 />

 {/* Overview */}
 <section className="bg-white py-14">
 <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.4fr]">
 <div>
 <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/10 text-electric">
 <Icon className="h-7 w-7" />
 </div>
 <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">Overview</p>
 <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep md:text-3xl">
 About this service
 </h2>
 </div>
 <div>
 <p className="text-base leading-relaxed text-muted-foreground">{service.overview}</p>
 </div>
 </div>
 </section>

 {/* What we provide */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">What We Provide</h2>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {service.provides.map((p) => (
 <div key={p} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
 <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-electric" />
 <p className="text-sm leading-relaxed text-navy-deep">{p}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Benefits */}
 <section className="bg-white py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Benefits</h2>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {service.benefits.map((b) => (
 <div key={b} className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
 <p className="text-sm font-medium text-navy-deep">{b}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Process */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-8 font-display text-2xl font-bold text-navy-deep">Our Process</h2>
 <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
 {service.process.map((step, i) => (
 <li key={step.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
 <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-electric font-bold text-white">
 {i + 1}
 </div>
 <p className="font-semibold text-navy-deep">{step.title}</p>
 <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.description}</p>
 </li>
 ))}
 </ol>
 </div>
 </section>

 {/* Related products */}
 {products.length > 0 && (
 <section className="bg-white py-14">
 <div className="container-page">
 <div className="mb-6 flex items-end justify-between gap-4">
 <h2 className="font-display text-2xl font-bold text-navy-deep">Related Products</h2>
 <Link to="/products" className="text-sm font-semibold text-electric hover:underline">
 View all products →
 </Link>
 </div>
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {products.map((p) => (
 <Link
 key={p.id}
 to="/products/$slug"
 params={{ slug: p.slug }}
 className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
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
 )}

 {/* Industries */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Industries Served</h2>
 <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
 {service.industries.map((i) => {
 const IIcon = INDUSTRY_ICONS[i] ?? Zap;
 const to = INDUSTRY_ROUTES[i] ??"/products";
 return (
 <Link
 key={i}
 to={to as"/products"}
 className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-electric hover:shadow-md"
 >
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-deep/5 text-navy-deep group-hover:bg-electric group-hover:text-white">
 <IIcon className="h-5 w-5" />
 </div>
 <span className="text-sm font-medium text-navy-deep">{i}</span>
 <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-electric" />
 </Link>
 );
 })}
 </div>
 </div>
 </section>

 {/* Enquiry */}
 <section id="enquiry" className="bg-[image:var(--gradient-hero)] py-16 text-white">
 <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">Enquiry</p>
 <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
 Talk to us about {service.title}
 </h2>
 <p className="mt-4 text-white/85">
 Share your requirement and our engineers will respond within 1 business day
 with recommendations, timelines and formal quotation.
 </p>
 </div>
 <ServiceEnquiryForm service={service} />
 </div>
 </section>
 </SiteLayout>
 );
}

function ServiceEnquiryForm({ service }: { service: Service }) {
 const [submitting, setSubmitting] = useState(false);

 const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
 e.preventDefault();
 setSubmitting(true);
 const form = e.currentTarget;
 const data = Object.fromEntries(new FormData(form).entries());
 try {
 const key ="contact_enquiries";
 const existing = JSON.parse(localStorage.getItem(key) ||"[]");
 existing.push({
 ...data,
 serviceSlug: service.slug,
 serviceName: service.title,
 source:"service-detail",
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
 <input type="hidden" name="service" value={service.title} />
 <div className="grid gap-3 sm:grid-cols-2">
 <TField name="name" label="Name" required />
 <TField name="company" label="Company" required />
 <TField name="email" label="Email" type="email" required />
 <TField name="phone" label="Phone" type="tel" required />
 <div className="sm:col-span-2">
 <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy-deep/70">
 Service Required *
 </label>
 <input
 name="serviceRequired"
 defaultValue={service.title}
 required
 maxLength={255}
 className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
 />
 </div>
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
 <button
 type="submit"
 disabled={submitting}
 className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-electric/90 disabled:opacity-60"
 >
 {submitting ?"Submitting…" :"Send Enquiry"} <Send className="h-4 w-4" />
 </button>
 </form>
 );
}

function TField({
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
