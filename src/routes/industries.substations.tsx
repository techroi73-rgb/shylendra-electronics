import { useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 ShieldCheck,
 Zap,
 Gauge,
 Activity,
 Send,
 Radio,
 Cpu,
 Cable,
 Wrench,
} from"lucide-react";
import { toast } from"sonner";
import { SiteLayout } from"../components/layout/SiteLayout";
import { SectionHeading } from"../components/SectionHeading";

import heroImg from "../assets/hero-bg-banner.png";
import prodPqa from"../assets/product-pqa.jpg";
import prodClamp from"../assets/product-clamp.jpg";
import prodInsulation from"../assets/product-insulation.jpg";
import prodOilBdv from"../assets/product-oilbdv.jpg";
import prodRelay from"../assets/product-relay.jpg";

export const Route = createFileRoute("/industries/substations")({
 head: () => ({
 meta: [
 { title:"Substation Testing & Maintenance Solutions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Relay kits, CT/PT analysers, circuit breaker test kits, winding resistance sets, tan delta kits, earth testers and primary injection kits for HV substations.",
 },
 {
 name:"keywords",
 content:
"substation testing, relay test kit, CT PT analyser, circuit breaker test kit, tan delta test kit, winding resistance test set, primary injection kit, earth tester",
 },
 { property:"og:title", content:"Substation Testing & Maintenance Solutions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Comprehensive testing and maintenance instruments for HV, EHV and distribution substations.",
 },
 ],
 }),
 component: SubstationsPage,
});

type Product = { name: string; use: string; img: string };

const products: Product[] = [
 { name:"Relay Test Kit", use:"Pickup, drop-off and timing tests for protection relays.", img: prodRelay },
 { name:"CT / PT Analyser", use:"Automated ratio, polarity, saturation and burden testing.", img: prodRelay },
 { name:"Circuit Breaker Test Kit", use:"Timing, travel and coil analysis on HV/EHV breakers.", img: prodRelay },
 { name:"Winding Resistance Test Set", use:"Accurate DC resistance measurement of transformer windings.", img: prodInsulation },
 { name:"Tan Delta Test Kit", use:"Insulation power-factor testing for transformers and bushings.", img: prodInsulation },
 { name:"Earth Tester", use:"Substation earth grid and electrode resistance measurement.", img: prodClamp },
 { name:"Insulation Resistance Tester", use:"IR and PI testing up to 15 kV for HV assets.", img: prodInsulation },
 { name:"Primary Injection Test Kit", use:"Full-current commissioning tests on protection schemes.", img: prodOilBdv },
];

const applicationAreas = [
 { icon: Zap, title:"Transformer Testing", desc:"Winding resistance, tan delta, ratio and oil tests." },
 { icon: Radio, title:"Circuit Breaker Testing", desc:"Timing, contact resistance and coil analysis." },
 { icon: Cpu, title:"Relay Testing", desc:"Numerical and electromechanical relay verification." },
 { icon: Gauge, title:"CT / PT Testing", desc:"Ratio, polarity, burden and saturation curves." },
 { icon: Cable, title:"Earthing Testing", desc:"Grid, electrode and step & touch measurements." },
 { icon: ShieldCheck, title:"Insulation Testing", desc:"IR, PI and tan delta diagnostics on HV assets." },
];

const benefits = [
 { icon: Activity, title:"Reliable grid operation", desc:"Verified assets and protection schemes keep the grid stable." },
 { icon: ShieldCheck, title:"Fault prevention", desc:"Diagnostics catch defects before they trip the substation." },
 { icon: Wrench, title:"Improved asset life", desc:"Condition-based testing extends transformer and switchgear life." },
 { icon: CheckCircle2, title:"Safety compliance", desc:"Documented tests aligned to IEC, IEEE and utility standards." },
];

function SubstationsPage() {
 return (
 <SiteLayout>
 <section className="relative overflow-hidden bg-navy-deep text-white">
 <img src={heroImg} alt="High voltage substation" className="absolute inset-0 h-full w-full object-cover opacity-30" />
 <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/60" />
 <div className="container-page relative py-16 md:py-24">
 <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/70">
 <Link to="/" className="hover:text-accent">Home</Link>
 <span>/</span>
 <Link to="/industries" className="hover:text-accent">Industry Sectors</Link>
 <span>/</span>
 <span className="text-white">Substations</span>
 </nav>
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Industry Sector</p>
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 Substation Testing & Maintenance Solutions
 </h1>
 <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
 Comprehensive testing and maintenance instruments for HV, EHV and
 distribution substations.
 </p>
 <div className="mt-8 flex flex-wrap gap-3">
 <a href="#enquiry" className="btn-primary">Request Quote <ArrowRight className="ml-1 h-4 w-4" /></a>
 <Link to="/contact" className="btn-secondary">Contact Technical Team</Link>
 </div>
 </div>
 </section>

 <section className="py-16 md:py-20">
 <div className="container-page grid gap-10 md:grid-cols-3">
 <div><SectionHeading eyebrow="Overview" title="Testing every asset in the substation" /></div>
 <div className="space-y-4 text-muted-foreground md:col-span-2">
 <p>
 Substations are the backbone of the power grid. Reliable operation depends
 on rigorous commissioning, periodic maintenance and diagnostic testing of
 transformers, breakers, protection relays, CTs/PTs and earthing systems.
 </p>
 <p>
 Shylendra Electronics supplies complete substation test suites used by
 utilities, EPCs and industrial substation teams — with commissioning
 support, calibration and technical training.
 </p>
 </div>
 </div>
 </section>

 <section className="bg-slate-50 py-16 md:py-20">
 <div className="container-page">
 <SectionHeading align="center" eyebrow="Application Areas" title="Assets we help you test" />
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
 <SectionHeading eyebrow="Recommended Products" title="Complete substation test suite" />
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
 <Link to="/brands" className="flex-1 rounded-lg border border-electric px-2 py-2 text-center text-[11px] font-semibold text-electric transition hover:bg-electric hover:text-white">View Brands</Link>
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
 <h2 className="font-display text-3xl font-bold md:text-4xl">Testing that protects the grid</h2>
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
      service_or_product: `Substations — ${data.voltageClass || "Substation Testing"}`,
      source_url: typeof window !== "undefined" ? window.location.href : "/industries/substations",
      message: [
        data.voltageClass ? `Voltage Class: ${data.voltageClass}` : "",
        data.equipment ? `Equipment: ${data.equipment}` : "",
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
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Substation Enquiry</p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Need Test Kits for Substation Commissioning or Maintenance?
 </h2>
 <p className="mt-4 max-w-lg text-white/85">
 Share your requirement and our engineers will recommend the right kit,
 arrange a demonstration and share a formal quotation.
 </p>
 <ul className="mt-6 space-y-2 text-sm text-white/85">
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Utility & EPC grade instruments</li>
 <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Commissioning & on-site demo</li>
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
