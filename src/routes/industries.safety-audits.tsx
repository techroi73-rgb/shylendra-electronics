import { useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 ShieldCheck,
 Gauge,
 Activity,
 Send,
 Thermometer,
 AlertTriangle,
 Eye,
 ClipboardCheck,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"../components/layout/SiteLayout";
import { SectionHeading } from"../components/SectionHeading";

import heroImg from "../assets/hero-bg-banner.png";
import prodPqa from"../assets/product-pqa.jpg";
import prodClamp from"../assets/product-clamp.jpg";
import prodInsulation from"../assets/product-insulation.jpg";
import prodThermal from"../assets/product-thermal.jpg";

export const Route = createFileRoute("/industries/safety-audits")({
 head: () => ({
 meta: [
 { title:"Electrical Safety & Audit Solutions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Instruments for electrical safety audits, power quality audits, earthing checks, thermal inspections and insulation testing across industrial facilities.",
 },
 {
 name:"keywords",
 content:
"electrical safety audit, power quality audit, earthing audit, thermal inspection, insulation tester, leakage current clamp meter, voltage detector",
 },
 { property:"og:title", content:"Electrical Safety & Audit Solutions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Trusted test & measurement instruments for electrical safety and audit engagements.",
 },
 ],
 }),
 component: SafetyAuditsPage,
});

type Product = { name: string; use: string; img: string };

const products: Product[] = [
 { name:"Power Quality Analyser", use:"Harmonics, sag/swell and energy analysis for PQ audits.", img: prodPqa },
 { name:"Thermal Imaging Camera", use:"Hotspot detection on panels, connections and rotating equipment.", img: prodThermal },
 { name:"Earth Tester", use:"Earth electrode, loop and soil resistivity measurement.", img: prodClamp },
 { name:"Leakage Current Clamp Meter", use:"Detect insulation leakage without disconnecting the circuit.", img: prodClamp },
 { name:"Insulation Tester", use:"IR & PI testing on cables, motors and panels.", img: prodInsulation },
 { name:"Voltage Detector", use:"Contact and non-contact voltage presence indication.", img: prodClamp },
];

const applicationAreas = [
 { icon: ShieldCheck, title:"Electrical Safety Checks", desc:"Earthing, insulation, RCD and voltage-absence verification." },
 { icon: Gauge, title:"Power Quality Audits", desc:"Harmonics, unbalance, sag/swell and energy studies." },
 { icon: Activity, title:"Earthing Audits", desc:"Grid, electrode and step & touch measurements." },
 { icon: Thermometer, title:"Thermal Inspections", desc:"IR scans of panels, joints and rotating equipment." },
 { icon: Eye, title:"Insulation Testing", desc:"Diagnostic IR / PI testing across HV and LV assets." },
 { icon: AlertTriangle, title:"Leakage Current Checks", desc:"Locate insulation leakage before it becomes a hazard." },
];

const benefits = [
 { icon: ShieldCheck, title:"Better workplace safety", desc:"Data-driven audits protect people and equipment." },
 { icon: ClipboardCheck, title:"Compliance support", desc:"Reports aligned to IE Rules, IS/IEC and OISD standards." },
 { icon: AlertTriangle, title:"Reduced accident risk", desc:"Detect shock, arc-flash and fire hazards early." },
 { icon: CheckCircle2, title:"Preventive maintenance", desc:"Findings feed directly into your maintenance plan." },
];

function SafetyAuditsPage() {
 return (
 <SiteLayout>
 <section className="relative overflow-hidden bg-navy-deep text-white">
 <img src={heroImg} alt="Electrical safety audit" className="absolute inset-0 h-full w-full object-cover opacity-30" />
 <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/60" />
 <div className="container-page relative py-16 md:py-24">
 <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/70">
 <Link to="/" className="hover:text-accent">Home</Link>
 <span>/</span>
 <Link to="/industries" className="hover:text-accent">Industry Sectors</Link>
 <span>/</span>
 <span className="text-white">Safety & Audits</span>
 </nav>
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Industry Sector</p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Electrical Safety & Audit Solutions
 </h1>
 <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
 Trusted test & measurement instruments for electrical safety and audit
 engagements across industrial facilities.
 </p>
 <div className="mt-8 flex flex-wrap gap-3">
 <a href="#enquiry" className="btn-primary">Request Quote <ArrowRight className="ml-1 h-4 w-4" /></a>
 <Link to="/contact" className="btn-secondary">Contact Technical Team</Link>
 </div>
 </div>
 </section>

 <section className="py-16 md:py-20">
 <div className="container-page grid gap-10 md:grid-cols-3">
 <div><SectionHeading eyebrow="Overview" title="The right instruments for credible audits" /></div>
 <div className="space-y-4 text-muted-foreground md:col-span-2">
 <p>
 Electrical safety and energy audits demand accurate, calibrated instruments
 — thermal imagers, power quality analysers, earth testers and insulation
 testers — plus disciplined procedures that stand up to regulatory scrutiny.
 </p>
 <p>
 Shylendra Electronics supports audit firms, EHS teams and consultants with
 proven instruments, application training and NABL-traceable calibration.
 </p>
 </div>
 </div>
 </section>

 <section className="bg-slate-50 py-16 md:py-20">
 <div className="container-page">
 <SectionHeading align="center" eyebrow="Application Areas" title="Audits we equip you for" />
 <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {applicationAreas.map((a) => (
 <div key={a.title} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
 <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-electric/10 text-electric">
 <a.icon className="h-7 w-7" />
 </div>
 <h3 className="font-display text-xl font-semibold text-navy-deep">{a.title}</h3>
 <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 <section className="py-16 md:py-20">
 <div className="container-page">
 <SectionHeading eyebrow="Recommended Products" title="Instruments trusted by auditors" />
 <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {products.map((p) => (
 <article key={p.name} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
 <div className="aspect-[4/3] overflow-hidden bg-slate-100">
 <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
 </div>
 <div className="flex flex-1 flex-col p-6">
 <h3 className="font-display text-lg font-semibold text-navy-deep">{p.name}</h3>
 <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.use}</p>
 <div className="mt-5 flex gap-2">
 <Link to="/products" className="flex-1 rounded-lg border border-electric px-3 py-2 text-center text-xs font-semibold text-electric transition hover:bg-electric hover:text-white">View Product</Link>
 <a href="#enquiry" className="flex-1 rounded-lg bg-navy-deep px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-navy-deep/90">Request Quote</a>
 </div>
 </div>
 </article>
 ))}
 </div>
 </div>
 </section>

 <section className="bg-navy-deep py-16 text-white md:py-20">
 <div className="container-page">
 <div className="mx-auto max-w-2xl text-center">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Benefits</p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">Audits that drive real improvement</h2>
 </div>
 <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 {benefits.map((b) => (
 <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
 <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent">
 <b.icon className="h-6 w-6" />
 </div>
 <h3 className="font-display text-lg font-semibold">{b.title}</h3>
 <p className="mt-2 text-sm leading-relaxed text-white/75">{b.desc}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 <EnquirySection />
 </SiteLayout>
 );
}

function EnquirySection() {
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
      service_or_product: `Safety & Audits — ${data.auditType || "Electrical Safety Audit"}`,
      source_url: typeof window !== "undefined" ? window.location.href : "/industries/safety-audits",
      message: [
        data.auditType ? `Audit Type: ${data.auditType}` : "",
        data.notes ? `Notes: ${data.notes}` : "",
        data.message ? `Message: ${data.message}` : "",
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

    toast.success("Enquiry received. Our team will contact you shortly.");
    form.reset();
    setSubmitting(false);
  };
 return (
 <section id="enquiry" className="bg-[image:var(--gradient-hero)] py-16 text-white md:py-20">
 <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
 <div>
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Audit Enquiry</p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Equip Your Team for the Next Electrical Safety Audit
 </h2>
 <p className="mt-4 max-w-lg text-white/85">
 Tell us about your audit scope and our engineers will recommend the right
 instrument kit, arrange a demonstration and share a formal quotation.
 </p>
 <ul className="mt-6 space-y-2 text-sm text-white/85">
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Audit-grade instrumentation</li>
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> On-site demo & training</li>
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> NABL-traceable calibration</li>
 </ul>
 </div>
 <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/95 p-6 text-navy-deep shadow-2xl md:p-8">
 <div className="grid gap-4 sm:grid-cols-2">
 <Field name="name" label="Name" required />
 <Field name="company" label="Company" required />
 <Field name="email" label="Email" type="email" required />
 <Field name="phone" label="Phone" type="tel" required />
 <div>
 <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-deep/70">Audit Type *</label>
 <select name="auditType" required className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20">
 <option value="">Select…</option>
 <option>Electrical Safety Audit</option>
 <option>Power Quality Audit</option>
 <option>Earthing Audit</option>
 <option>Thermography Audit</option>
 <option>Energy Audit</option>
 <option>Other</option>
 </select>
 </div>
 <Field name="requirement" label="Requirement" required />
 <div className="sm:col-span-2">
 <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-deep/70">Message</label>
 <textarea name="message" rows={4} maxLength={1000} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20" />
 </div>
 </div>
 <button type="submit" disabled={submitting} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric px-6 py-3 text-sm font-semibold text-white transition hover:bg-electric/90 disabled:opacity-60 sm:w-auto">
 {submitting ?"Submitting…" :"Submit Enquiry"} <Send className="h-4 w-4" />
 </button>
 </form>
 </div>
 </section>
 );
}

function Field({ name, label, type ="text", required }: { name: string; label: string; type?: string; required?: boolean }) {
 return (
 <div>
 <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-deep/70">
 {label}{required &&" *"}
 </label>
 <input name={name} type={type} required={required} maxLength={255} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20" />
 </div>
 );
}

