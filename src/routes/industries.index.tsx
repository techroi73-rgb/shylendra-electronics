import { useState, useEffect, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
 ArrowRight,
 CheckCircle2,
 Cpu,
 Factory,
 FlaskConical,
 Radio,
 ShieldCheck,
 TrainFront,
 Wrench,
 Zap,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { SectionHeading } from"../components/SectionHeading";

import indPower from"../assets/industry-power.jpg";
import indRailway from"../assets/industry-railway.jpg";
import indLab from"../assets/industry-lab.jpg";
import indRefinery from"../assets/industry-refinery.jpg";
import indMaintenance from"../assets/industry-maintenance.jpg";
import indManufacturing from"../assets/industry-manufacturing.jpg";
import indSubstation from"../assets/industry-substation.jpg";
import indSafety from"../assets/industry-safety.jpg";

export const Route = createFileRoute("/industries/")({
 head: () => ({
 meta: [
 { title:"Industry Sectors — Shylendra Electronics" },
 {
 name:"description",
 content:
"Specialised testing, measurement, safety and maintenance solutions for power, railways, laboratories, petroleum, refineries, plant maintenance, manufacturing, substations and electrical safety audits.",
 },
 { property:"og:title", content:"Industry Sectors — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Industry-specific test & measurement solutions for critical electrical applications across India.",
 },
 ],
 }),
 component: IndustriesPage,
});

/* -------------------------------- data -------------------------------- */

type Industry = {
 icon: typeof Zap;
 title: string;
 to: string;
 img: string;
 desc: string;
 apps: string[];
 challenge: string;
 solutions: string;
 products: string;
};

const industries: Industry[] = [
 {
 icon: Zap,
 title:"Power Sector",
 to:"/industries/power-sector",
 img: indPower,
 desc:"Testing, protection and diagnostic solutions for generation, transmission and distribution utilities.",
 apps: ["Generator testing","Protection relay commissioning","Power quality audits","Cable & insulation testing"],
 challenge:"Uptime & compliance across HV assets",
 solutions:"Protection testing, PQ analysis, diagnostics",
 products:"Relay test kits, PQ analyzers, HV testers",
 },
 {
 icon: TrainFront,
 title:"Railways & Metro",
 to:"/industries/railways-metro",
 img: indRailway,
 desc:"Traction, signalling and rolling-stock instrumentation for railway and metro corridors.",
 apps: ["Traction earthing","OHE testing","Signalling verification","Rolling stock QA"],
 challenge:"Traction safety & signalling reliability",
 solutions:"Earth testing, IR testing, thermography",
 products:"Earth testers, IR testers, clamp meters",
 },
 {
 icon: FlaskConical,
 title:"Laboratory Equipment",
 to:"/industries/laboratory",
 img: indLab,
 desc:"Turnkey electrical, electronics and metrology labs for academic and R&D institutions.",
 apps: ["Undergraduate labs","R&D benches","Metrology cells","Training facilities"],
 challenge:"NBA / accreditation-ready lab setups",
 solutions:"Lab design, supply, install & training",
 products:"Work benches, DSOs, power supplies, DMMs",
 },
 {
 icon: Factory,
 title:"Petroleum & Refinery",
 to:"/industries/petroleum-refinery",
 img: indRefinery,
 desc:"Intrinsically-safe test and audit solutions for hazardous-area petroleum and refinery plants.",
 apps: ["Zone-1 area testing","Oil BDV testing","Thermography surveys","Earthing audits"],
 challenge:"Hazardous-area electrical safety",
 solutions:"Ex-rated instruments, oil & PD testing",
 products:"Oil BDV kits, IR cameras, IS multimeters",
 },
 {
 icon: Wrench,
 title:"Plant Maintenance",
 to:"/industries/plant-maintenance",
 img: indMaintenance,
 desc:"Predictive and preventive maintenance instrumentation for continuous-process industries.",
 apps: ["Motor testing","Vibration analysis","Thermography","Insulation health checks"],
 challenge:"Unplanned downtime reduction",
 solutions:"Predictive maintenance suite",
 products:"Motor analyzers, vibration meters, IR cameras",
 },
 {
 icon: Cpu,
 title:"Manufacturing Plants",
 to:"/industries/manufacturing",
 img: indManufacturing,
 desc:"QA benches, production test rigs and portable analyzers for manufacturing lines.",
 apps: ["Production QA","Line commissioning","Power monitoring","Energy audits"],
 challenge:"Consistent product quality at scale",
 solutions:"Custom test rigs, PQ monitoring",
 products:"Test benches, PQ analyzers, hipot testers",
 },
 {
 icon: Radio,
 title:"Substations",
 to:"/industries/substations",
 img: indSubstation,
 desc:"HV/LV testing, protection relay testing and diagnostics for utility and industrial substations.",
 apps: ["Transformer testing","Protection testing","PD diagnostics","Circuit breaker testing"],
 challenge:"HV asset commissioning & diagnostics",
 solutions:"Relay, transformer & PD test kits",
 products:"TTR, CB analyzers, PD detectors",
 },
 {
 icon: ShieldCheck,
 title:"Safety & Electrical Audits",
 to:"/industries/safety-audits",
 img: indSafety,
 desc:"Electrical safety audits, thermographic surveys and statutory compliance solutions.",
 apps: ["Electrical safety audits","Thermography","Earthing surveys","Compliance reporting"],
 challenge:"Statutory compliance & risk reduction",
 solutions:"Audit instruments & reporting",
 products:"IR cameras, earth testers, IR testers",
 },
];

/* -------------------------------- page -------------------------------- */

function IndustriesPage() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="Industry Sectors"
 title="Industry Sectors"
 description="Specialised testing, measurement, safety and maintenance solutions for critical industrial sectors."
 crumbs={[{ label:"Home", to:"/" }, { label:"Industry Sectors" }]}
 />

 <Intro />
 <IndustryGrid />
 <ComparisonMatrix />
 <Cta />
 </SiteLayout>
 );
}

/* -------------------------------- intro -------------------------------- */

function Intro() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page max-w-4xl">
 <SectionHeading
 align="center"
 eyebrow="What we serve"
 title="Solutions Designed for Critical Electrical Applications"
 description="Shylendra Electronics provides industry-specific test and measurement solutions for power, railways, metro, laboratories, petroleum, refineries, plant maintenance, manufacturing, substations and electrical safety applications."
 />
 </div>
 </section>
 );
}

/* --------------------------- industry cards grid --------------------------- */

function IndustryGrid() {
  const [liveIndustries, setLiveIndustries] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/industries")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setLiveIndustries(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const displayList = useMemo(() => {
    if (liveIndustries.length > 0) {
      return liveIndustries.map((ind) => ({
        icon: Zap,
        title: ind.name,
        to: `/industries/${ind.slug}`,
        img: ind.banner_image || indPower,
        desc: ind.description || ind.tagline,
        apps: Array.isArray(ind.applications) ? ind.applications : [],
      }));
    }
    return industries;
  }, [liveIndustries]);

  return (
    <section className="bg-muted/30 py-20 md:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Coverage"
          title="Explore Industry Solutions"
          description="Click any sector to view specific products, applications, standards and capability overview."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayList.map(({ icon: Icon, title, to, img, desc, apps }) => (
 <article
 key={title}
 className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-elegant"
 >
 <div className="relative aspect-[16/10] overflow-hidden">
 <img
 src={img}
 alt={title}
 width={1000}
 height={700}
 loading="lazy"
 className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
 <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-accent text-navy-deep shadow-elegant">
 <Icon className="h-5 w-5" />
 </div>
 <h3 className="absolute bottom-4 left-4 right-4 font-display text-xl font-bold text-white">
 {title}
 </h3>
 </div>
 <div className="flex flex-1 flex-col p-6">
 <p className="text-sm text-muted-foreground">{desc}</p>
 <div className="mt-5">
 <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-electric">
 Key Applications
 </p>
 <ul className="grid gap-2 sm:grid-cols-2">
 {apps.map((a: string) => (
 <li key={a} className="flex items-start gap-2 text-sm text-foreground">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
 <span>{a}</span>
 </li>
 ))}
 </ul>
 </div>
 <Link
 to={to}
 className="mt-6 inline-flex items-center gap-2 self-start rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-deep"
 >
 View Solutions <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </article>
 ))}
 </div>
 </div>
 </section>
 );
}

/* ---------------------------- comparison matrix ---------------------------- */

function ComparisonMatrix() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Industry Mapping"
 title="Industry challenges, mapped to solutions"
 description="A quick reference matrix to help you shortlist the right product family for your sector."
 />

 {/* Desktop table */}
 <div className="mt-12 hidden overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:block">
 <table className="w-full text-left text-sm">
 <thead className="bg-navy-deep text-white">
 <tr>
 <th className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider">Industry</th>
 <th className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider">Main Challenge</th>
 <th className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider">Recommended Solutions</th>
 <th className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider">Key Products</th>
 <th className="px-5 py-4" />
 </tr>
 </thead>
 <tbody>
 {industries.map(({ icon: Icon, title, to, challenge, solutions, products }, i) => (
 <tr key={title} className={i % 2 ?"bg-secondary/40" :"bg-card"}>
 <td className="px-5 py-4">
 <div className="flex items-center gap-3">
 <span className="grid h-9 w-9 place-items-center rounded-md bg-electric/10 text-electric">
 <Icon className="h-4 w-4" />
 </span>
 <span className="font-display font-semibold text-navy-deep">{title}</span>
 </div>
 </td>
 <td className="px-5 py-4 text-muted-foreground">{challenge}</td>
 <td className="px-5 py-4 text-muted-foreground">{solutions}</td>
 <td className="px-5 py-4 text-muted-foreground">{products}</td>
 <td className="px-5 py-4 text-right">
 <Link
 to={to}
 className="inline-flex items-center gap-1 text-sm font-semibold text-electric hover:text-navy-deep"
 >
 View <ArrowRight className="h-4 w-4" />
 </Link>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 {/* Mobile / tablet stacked cards */}
 <div className="mt-12 grid gap-4 lg:hidden">
 {industries.map(({ icon: Icon, title, to, challenge, solutions, products }) => (
 <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
 <div className="flex items-center gap-3">
 <span className="grid h-10 w-10 place-items-center rounded-md bg-electric/10 text-electric">
 <Icon className="h-5 w-5" />
 </span>
 <h3 className="font-display text-base font-semibold text-navy-deep">{title}</h3>
 </div>
 <dl className="mt-4 space-y-2 text-sm">
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Main challenge</dt>
 <dd className="text-muted-foreground">{challenge}</dd>
 </div>
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Recommended solutions</dt>
 <dd className="text-muted-foreground">{solutions}</dd>
 </div>
 <div>
 <dt className="text-xs font-semibold uppercase tracking-wider text-electric">Key products</dt>
 <dd className="text-muted-foreground">{products}</dd>
 </div>
 </dl>
 <Link
 to={to}
 className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric hover:text-navy-deep"
 >
 View solutions <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- cta -------------------------------- */

function Cta() {
 return (
 <section className="pb-20">
 <div className="container-page">
 <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-white shadow-elegant md:p-14">
 <div className="absolute inset-0 bg-grid-pattern opacity-30" />
 <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
 <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
 <div className="max-w-2xl">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
 Expert help
 </p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Not Sure Which Testing Solution Fits Your Industry?
 </h2>
 <p className="mt-3 text-white/80">
 Our technical team can help you select the right test and measurement instruments
 based on your application, environment and compliance requirements.
 </p>
 </div>
 <div className="flex flex-wrap gap-3">
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
 >
 Request Consultation <ArrowRight className="h-4 w-4" />
 </Link>
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
 >
 Contact Technical Team
 </Link>
 </div>
 </div>
 </div>
 </div>
 </section>
 );
}
