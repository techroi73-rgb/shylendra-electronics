import { useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 ShieldCheck,
 Zap,
 Gauge,
 Activity,
 Thermometer,
 Send,
 Factory,
 Cog,
 AlertTriangle,
 ClipboardCheck,
 BarChart3,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"../components/layout/SiteLayout";
import { SectionHeading } from"../components/SectionHeading";

import heroManufacturing from "../assets/hero-manufacturing-plants.png";
import prodClamp from "../assets/product-clamp.jpg";
import prodInsulation from "../assets/product-insulation.jpg";
import prodThermal from "../assets/product-thermal.jpg";
import prodPqa from "../assets/product-pqa.jpg";

export const Route = createFileRoute("/industries/manufacturing")({
  head: () => ({
    meta: [
      { title: "Manufacturing Plant Testing & Safety Solutions — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Clamp meters, insulation testers, thermal imagers, PQ analysers, multimeters and installation testers for manufacturing plant safety and reliability.",
      },
      {
        name: "keywords",
        content:
          "manufacturing plant testing, electrical safety, insulation tester, thermal imaging camera, power quality analyser, installation tester, clamp meter",
      },
      { property: "og:title", content: "Manufacturing Plant Testing & Safety Solutions — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Electrical testing, safety inspection, quality control and maintenance solutions for manufacturing industries.",
      },
    ],
  }),
  component: ManufacturingPage,
});

type Product = { name: string; use: string; img: string };

const products: Product[] = [
  { name: "Clamp Meters", use: "AC/DC current, voltage and leakage measurement on live circuits.", img: prodClamp },
  { name: "Insulation Testers", use: "IR testing of motors, cables and panel wiring.", img: prodInsulation },
  { name: "Thermal Imaging Cameras", use: "Hotspot detection on panels, motors and connections.", img: prodThermal },
  { name: "Power Quality Analysers", use: "Harmonics, sag/swell, energy and load audits.", img: prodPqa },
  { name: "Multimeters", use: "Everyday V/I/R and continuity checks for electricians.", img: prodClamp },
  { name: "Installation Testers", use: "Loop, RCD, earth and continuity testing for panels & feeders.", img: prodInsulation },
  { name: "IR Thermometers", use: "Non-contact temperature checks for bearings and joints.", img: prodThermal },
];

const applicationAreas = [
  { icon: Factory, title: "Electrical Panels", desc: "LT/HT panel inspection and safety verification." },
  { icon: Cog, title: "Motors", desc: "IR, winding resistance and thermal diagnostics for motors." },
  { icon: BarChart3, title: "Production Lines", desc: "PQ and load monitoring on critical production feeders." },
  { icon: Zap, title: "Power Systems", desc: "Distribution, capacitor banks and transformer checks." },
  { icon: ShieldCheck, title: "Safety Checks", desc: "Earthing, RCD, insulation and voltage-absence verification." },
  { icon: ClipboardCheck, title: "Quality Control Labs", desc: "Bench instrumentation for QC and product testing." },
];

const challenges = [
  { icon: AlertTriangle, title: "Unplanned breakdowns", desc: "Motor and panel failures halt production lines." },
  { icon: Thermometer, title: "Overheating equipment", desc: "Hotspots and thermal stress reduce asset life." },
  { icon: Gauge, title: "Power quality issues", desc: "Harmonics and unbalance impact sensitive equipment." },
  { icon: ShieldCheck, title: "Safety incidents", desc: "Shock and arc-flash risks in busy production floors." },
];

const benefits = [
  { icon: Activity, title: "Reduce breakdowns", desc: "Early detection prevents unplanned downtime." },
  { icon: ShieldCheck, title: "Improve electrical safety", desc: "Standardised testing protects operators and assets." },
  { icon: Cog, title: "Improve production reliability", desc: "Stable power keeps lines running." },
  { icon: CheckCircle2, title: "Detect faults early", desc: "Thermal, PQ and IR trends surface issues before failure." },
];

function ManufacturingPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-[#041938] py-16 text-white md:py-24">
        <img src={heroManufacturing} alt="Manufacturing plant" className="absolute inset-0 h-full w-full object-cover object-center opacity-85" loading="eager" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041938]/70 via-[#062653]/50 to-[#041938]/80" />
        <div className="absolute inset-0 bg-black/20" />
 <div className="container-page relative py-16 md:py-24">
 <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/70">
 <Link to="/" className="hover:text-accent">Home</Link>
 <span>/</span>
 <Link to="/industries" className="hover:text-accent">Industry Sectors</Link>
 <span>/</span>
 <span className="text-white">Manufacturing</span>
 </nav>
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Industry Sector</p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Manufacturing Plant Testing & Safety Solutions
 </h1>
 <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
 Electrical testing, safety inspection, quality control and maintenance
 solutions engineered for manufacturing industries.
 </p>
 <div className="mt-8 flex flex-wrap gap-3">
 <a href="#enquiry" className="btn-primary">Request Quote <ArrowRight className="ml-1 h-4 w-4" /></a>
 <Link to="/contact" className="btn-secondary">Contact Technical Team</Link>
 </div>
 </div>
 </section>

 <section className="py-16 md:py-20">
 <div className="container-page grid gap-10 md:grid-cols-3">
 <div><SectionHeading eyebrow="Overview" title="Testing that keeps production moving" /></div>
 <div className="space-y-4 text-muted-foreground md:col-span-2">
 <p>
 Manufacturing plants operate under tight throughput, quality and safety
 targets. Reliable electrical testing and inspection support preventive
 maintenance, energy management and worker safety across auto, engineering,
 FMCG, textile and general manufacturing units.
 </p>
 <p>
 Shylendra Electronics equips maintenance and QC teams with proven
 instruments, on-site demonstrations and long-term calibration support.
 </p>
 </div>
 </div>
 </section>

 <section className="bg-slate-50 py-16 md:py-20">
 <div className="container-page">
 <SectionHeading align="center" eyebrow="Manufacturing Challenges" title="Common pain points we solve" />
 <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {challenges.map((c) => (
 <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
 <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
 <c.icon className="h-6 w-6" />
 </div>
 <h3 className="font-display text-base font-semibold text-navy-deep">{c.title}</h3>
 <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{c.desc}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 <section className="py-16 md:py-20">
 <div className="container-page">
 <SectionHeading align="center" eyebrow="Application Areas" title="Where our instruments are used" />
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

 <section className="bg-slate-50 py-16 md:py-20">
 <div className="container-page">
 <SectionHeading eyebrow="Recommended Products" title="Instruments for manufacturing teams" />
 <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {products.map((p) => (
 <article key={p.name} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
 <div className="aspect-[4/3] overflow-hidden bg-slate-100">
 <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
 </div>
 <div className="flex flex-1 flex-col p-5">
 <h3 className="font-display text-base font-semibold text-navy-deep">{p.name}</h3>
 <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">{p.use}</p>
 <div className="mt-4 flex gap-2">
 <Link to="/products" className="flex-1 rounded-lg border border-electric px-2 py-2 text-center text-[11px] font-semibold text-electric transition hover:bg-electric hover:text-white">View Product</Link>
 <a href="#enquiry" className="flex-1 rounded-lg bg-navy-deep px-2 py-2 text-center text-[11px] font-semibold text-white transition hover:bg-navy-deep/90">Request Quote</a>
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
 <h2 className="font-display text-3xl font-bold md:text-4xl">Reliable manufacturing starts with reliable testing</h2>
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

 <EnquirySection sector="Manufacturing" headline="Get the Right Instruments for Your Manufacturing Plant" />
 </SiteLayout>
 );
}

function EnquirySection({ sector, headline }: { sector: string; headline: string }) {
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
      service_or_product: `Manufacturing / ${sector} — ${data.plantType || data.requirement || "Plant Enquiry"}`,
      source_url: typeof window !== "undefined" ? window.location.href : "/industries/manufacturing",
      message: [
        data.plantType ? `Plant Type: ${data.plantType}` : "",
        data.requirement ? `Requirement: ${data.requirement}` : "",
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
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Product Enquiry</p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">{headline}</h2>
 <p className="mt-4 max-w-lg text-white/85">
 Share your requirement and our engineers will recommend the right instrument,
 arrange a demonstration and share a formal quotation.
 </p>
 <ul className="mt-6 space-y-2 text-sm text-white/85">
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Application-based product selection</li>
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
 <div className="sm:col-span-2"><Field name="product" label="Product / Requirement" required /></div>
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
