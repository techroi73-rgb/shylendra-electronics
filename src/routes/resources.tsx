import { createFileRoute, Link } from"@tanstack/react-router";
import { useState } from"react";
import {
 ArrowRight,
 Download,
 FileText,
 HelpCircle,
 Lightbulb,
 Play,
 PlusCircle,
 MinusCircle,
 Video,
 X,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";

export const Route = createFileRoute("/resources")({
 head: () => ({
 meta: [
 { title:"Resources — Shylendra Electronics" },
 {
 name:"description",
 content:
"Brochures, product videos, technical articles, application notes and FAQs for industrial testing and measurement solutions.",
 },
 { property:"og:title", content:"Resources — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Access brochures, product videos, technical articles, application notes and FAQs.",
 },
 ],
 links: [{ rel:"canonical", href:"/resources" }],
 }),
 component: ResourcesPage,
});

type TabId ="brochures" |"videos" |"articles" |"notes" |"faqs";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
 { id:"brochures", label:"Brochures", icon: FileText },
 { id:"videos", label:"Product Videos", icon: Video },
 { id:"articles", label:"Technical Articles", icon: Lightbulb },
 { id:"notes", label:"Application Notes", icon: FileText },
 { id:"faqs", label:"FAQs", icon: HelpCircle },
];

const BROCHURES = [
 {
 title:"Power Quality Analyser CA 8345",
 category:"Power Quality",
 description:"Complete specifications, features and application guide for the CA 8345 three-phase analyser.",
 },
 {
 title:"Relay Test Kit Series",
 category:"Protection Testing",
 description:"Overview of relay testing capabilities, output ratings and software features.",
 },
 {
 title:"Thermal Imaging Camera Range",
 category:"Predictive Maintenance",
 description:"Product line brochure covering resolution, temperature range and accessories.",
 },
 {
 title:"CT/PT Analyser",
 category:"HV Testing",
 description:"Automated instrument transformer testing for accuracy class verification.",
 },
 {
 title:"Insulation & Earth Testing Kits",
 category:"Safety Testing",
 description:"Portable testers for insulation resistance and earth continuity measurements.",
 },
 {
 title:"Company Corporate Brochure",
 category:"About",
 description:"Overview of Shylendra Electronics — products, services and industries served.",
 },
];

const VIDEOS = [
 {
 title:"CA 8345 Power Quality Analyser Overview",
 industry:"Power / Industrial",
 thumb:"https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80",
 },
 {
 title:"Relay Test Kit — Automated Testing Demo",
 industry:"Substations",
 thumb:"https://images.unsplash.com/photo-1509390144018-eeaf60e4ff88?auto=format&fit=crop&w=800&q=80",
 },
 {
 title:"Thermal Imaging in Refineries",
 industry:"Petroleum",
 thumb:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
 },
 {
 title:"Laboratory Setup Walkthrough",
 industry:"Laboratory",
 thumb:"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
 },
];

const ARTICLES = [
 {
 title:"Understanding Harmonics in Industrial Power Systems",
 category:"Power Quality",
 excerpt:"How harmonics affect equipment life and what standards (IEEE 519, IEC 61000) prescribe for compliance.",
 },
 {
 title:"Best Practices for Transformer Tan Delta Testing",
 category:"HV Testing",
 excerpt:"Interpreting dissipation factor trends and correlating them with insulation health.",
 },
 {
 title:"Choosing the Right Earth Testing Method",
 category:"Safety",
 excerpt:"Fall-of-potential, clamp-on and stakeless methods — where each is appropriate.",
 },
 {
 title:"Thermal Imaging as a Predictive Tool",
 category:"Maintenance",
 excerpt:"Building a thermographic inspection programme with clear pass/fail criteria.",
 },
];

const NOTES = [
 {
 title:"Testing 220 kV CTs in Live Substations",
 industry:"Substations",
 product:"CT/PT Analyser",
 },
 {
 title:"Power Quality Survey in a Steel Plant",
 industry:"Manufacturing",
 product:"Power Quality Analyser",
 },
 {
 title:"Insulation Testing on Metro Rolling Stock",
 industry:"Railways & Metro",
 product:"Insulation Resistance Tester",
 },
 {
 title:"Hotspot Detection in Refinery Switchgear",
 industry:"Petroleum",
 product:"Thermal Imaging Camera",
 },
];

const FAQS: { section: string; items: { q: string; a: string }[] }[] = [
 {
 section:"Product Selection",
 items: [
 {
 q:"How do I choose the right testing instrument for my application?",
 a:"Share your application, standards to comply with, voltage/current ranges and environment. Our engineers will recommend the most suitable model from our authorised brand portfolio.",
 },
 {
 q:"Do you supply instruments for hazardous-area use?",
 a:"Yes — we offer intrinsically safe and Ex-rated instruments where required. Please specify the area classification with your enquiry.",
 },
 ],
 },
 {
 section:"Quote Requests",
 items: [
 {
 q:"How do I request a quotation?",
 a:"Use the Request Quote button on any product page or the Contact page. Typical response time is within one working day.",
 },
 {
 q:"Do quotes include calibration and warranty?",
 a:"Yes — all instruments ship with a manufacturer warranty and factory or NABL-traceable calibration certificate as specified in the quote.",
 },
 ],
 },
 {
 section:"Demonstrations",
 items: [
 {
 q:"Can I get an on-site demonstration?",
 a:"We offer on-site and virtual demonstrations for shortlisted models. Contact us with your location and preferred date.",
 },
 ],
 },
 {
 section:"Delivery & Support",
 items: [
 {
 q:"What is the typical delivery lead time?",
 a:"Standard instruments ship in 1–3 weeks; custom-configured or imported models may take 4–8 weeks. Confirmed timelines are shared with the quote.",
 },
 {
 q:"Do you provide installation and commissioning?",
 a:"Yes — installation, commissioning and on-site training are available as part of our services portfolio.",
 },
 ],
 },
 {
 section:"Service & Calibration",
 items: [
 {
 q:"Do you provide calibration for instruments not purchased from you?",
 a:"Yes — we offer calibration and repair services for a wide range of instruments, subject to spares availability.",
 },
 {
 q:"How often should instruments be calibrated?",
 a:"Most manufacturers recommend annual calibration; safety-critical instruments used in field conditions may require more frequent intervals.",
 },
 ],
 },
];

function ResourcesPage() {
 const [tab, setTab] = useState<TabId>("brochures");
 const [leadFor, setLeadFor] = useState<string | null>(null);

 return (
 <SiteLayout>
 <PageHero
 eyebrow="Knowledge & Downloads"
 title="Resources"
 description="Access brochures, product videos, technical articles, application notes and FAQs for industrial testing and measurement solutions."
 crumbs={[{ label:"Home", to:"/" }, { label:"Resources" }]}
 />

 {/* Tabs */}
 <section className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
 <div className="container-page">
 <div className="flex gap-1 overflow-x-auto py-3">
 {TABS.map((t) => {
 const Icon = t.icon;
 const active = tab === t.id;
 return (
 <button
 key={t.id}
 onClick={() => setTab(t.id)}
 className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
 active
 ?"bg-primary text-primary-foreground shadow"
 :"bg-muted text-muted-foreground hover:bg-muted/80"
 }`}
 >
 <Icon className="h-4 w-4" />
 {t.label}
 </button>
 );
 })}
 </div>
 </div>
 </section>

 <section className="container-page py-14 md:py-20">
 {tab ==="brochures" && (
 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 {BROCHURES.map((b) => (
 <article
 key={b.title}
 className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <div className="flex items-start gap-3">
 <div className="rounded-lg bg-primary/10 p-3 text-primary">
 <FileText className="h-5 w-5" />
 </div>
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
 {b.category}
 </p>
 <h3 className="mt-1 font-semibold leading-tight">{b.title}</h3>
 </div>
 </div>
 <p className="mt-4 flex-1 text-sm text-muted-foreground">{b.description}</p>
 <button
 onClick={() => setLeadFor(b.title)}
 className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
 >
 <Download className="h-4 w-4" /> Download PDF
 </button>
 </article>
 ))}
 </div>
 )}

 {tab ==="videos" && (
 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 {VIDEOS.map((v) => (
 <article
 key={v.title}
 className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <div className="relative aspect-video overflow-hidden bg-muted">
 <img
 src={v.thumb}
 alt={v.title}
 loading="lazy"
 className="h-full w-full object-cover transition group-hover:scale-105"
 />
 <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/40">
 <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg">
 <Play className="h-6 w-6 fill-current" />
 </div>
 </div>
 </div>
 <div className="p-5">
 <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
 {v.industry}
 </p>
 <h3 className="mt-1 font-semibold">{v.title}</h3>
 </div>
 </article>
 ))}
 </div>
 )}

 {tab ==="articles" && (
 <div className="grid gap-6 md:grid-cols-2">
 {ARTICLES.map((a) => (
 <article
 key={a.title}
 className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
 {a.category}
 </p>
 <h3 className="mt-2 font-display text-lg font-semibold">{a.title}</h3>
 <p className="mt-3 flex-1 text-sm text-muted-foreground">{a.excerpt}</p>
 <button className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2">
 Read More <ArrowRight className="h-4 w-4" />
 </button>
 </article>
 ))}
 </div>
 )}

 {tab ==="notes" && (
 <div className="grid gap-6 md:grid-cols-2">
 {NOTES.map((n) => (
 <article
 key={n.title}
 className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
 >
 <h3 className="font-display text-lg font-semibold">{n.title}</h3>
 <div className="mt-3 flex flex-wrap gap-2 text-xs">
 <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
 {n.industry}
 </span>
 <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">
 {n.product}
 </span>
 </div>
 <div className="mt-5 flex gap-3">
 <button
 onClick={() => setLeadFor(n.title)}
 className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
 >
 <Download className="h-4 w-4" /> Download
 </button>
 <button className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2">
 Read More <ArrowRight className="h-4 w-4" />
 </button>
 </div>
 </article>
 ))}
 </div>
 )}

 {tab ==="faqs" && (
 <div className="mx-auto max-w-3xl space-y-10">
 {FAQS.map((group) => (
 <div key={group.section}>
 <h2 className="mb-4 font-display text-xl font-bold">{group.section}</h2>
 <div className="space-y-3">
 {group.items.map((item) => (
 <FaqItem key={item.q} q={item.q} a={item.a} />
 ))}
 </div>
 </div>
 ))}
 </div>
 )}
 </section>

 <section className="bg-[image:var(--gradient-hero)] text-white">
 <div className="container-page py-14 text-center">
 <h2 className="font-display text-2xl font-bold md:text-3xl">
 Need something you can't find here?
 </h2>
 <p className="mx-auto mt-3 max-w-2xl text-white/80">
 Our engineers can share specific brochures, application notes or datasheets on request.
 </p>
 <Link
 to="/contact"
 className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:opacity-90"
 >
 Contact Us <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </section>

 {leadFor && <LeadModal resource={leadFor} onClose={() => setLeadFor(null)} />}
 </SiteLayout>
 );
}

function FaqItem({ q, a }: { q: string; a: string }) {
 const [open, setOpen] = useState(false);
 return (
 <div className="rounded-xl border bg-card">
 <button
 onClick={() => setOpen((v) => !v)}
 className="flex w-full items-center justify-between gap-4 p-4 text-left"
 >
 <span className="font-semibold">{q}</span>
 {open ? (
 <MinusCircle className="h-5 w-5 shrink-0 text-primary" />
 ) : (
 <PlusCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
 )}
 </button>
 {open && (
 <div className="border-t px-4 pb-4 pt-3 text-sm text-muted-foreground">{a}</div>
 )}
 </div>
 );
}

function LeadModal({ resource, onClose }: { resource: string; onClose: () => void }) {
 const [submitted, setSubmitted] = useState(false);

 const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
 e.preventDefault();
 const form = new FormData(e.currentTarget);
 const data = {
 ts: new Date().toISOString(),
 resource,
 name: String(form.get("name") ||"").trim().slice(0, 100),
 company: String(form.get("company") ||"").trim().slice(0, 100),
 email: String(form.get("email") ||"").trim().slice(0, 255),
 phone: String(form.get("phone") ||"").trim().slice(0, 20),
 };
 try {
 const prev = JSON.parse(localStorage.getItem("resource_leads") ||"[]");
 prev.push(data);
 localStorage.setItem("resource_leads", JSON.stringify(prev));
 } catch {
 /* ignore */
 }
 setSubmitted(true);
 };

 return (
 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
 <div className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl">
 <button
 onClick={onClose}
 aria-label="Close"
 className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground hover:bg-muted"
 >
 <X className="h-5 w-5" />
 </button>
 {submitted ? (
 <div className="py-6 text-center">
 <h3 className="font-display text-xl font-bold">Thank you!</h3>
 <p className="mt-2 text-sm text-muted-foreground">
 Your download for <strong>{resource}</strong> will be emailed shortly.
 </p>
 <button
 onClick={onClose}
 className="mt-5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
 >
 Close
 </button>
 </div>
 ) : (
 <>
 <h3 className="font-display text-lg font-bold">Download Resource</h3>
 <p className="mt-1 text-sm text-muted-foreground">
 {resource} — share your details to receive the PDF.
 </p>
 <form onSubmit={onSubmit} className="mt-4 space-y-3">
 <Field name="name" label="Name" required maxLength={100} />
 <Field name="company" label="Company" required maxLength={100} />
 <Field name="email" label="Email" type="email" required maxLength={255} />
 <Field name="phone" label="Phone" type="tel" maxLength={20} />
 <button
 type="submit"
 className="w-full rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
 >
 Send me the PDF
 </button>
 </form>
 </>
 )}
 </div>
 </div>
 );
}

function Field({
 name,
 label,
 type ="text",
 required,
 maxLength,
}: {
 name: string;
 label: string;
 type?: string;
 required?: boolean;
 maxLength?: number;
}) {
 return (
 <label className="block">
 <span className="mb-1 block text-xs font-semibold text-muted-foreground">
 {label} {required && <span className="text-destructive">*</span>}
 </span>
 <input
 name={name}
 type={type}
 required={required}
 maxLength={maxLength}
 className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
 />
 </label>
 );
}
