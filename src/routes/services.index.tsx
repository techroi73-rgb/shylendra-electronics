import { createFileRoute, Link } from"@tanstack/react-router";
import {
 ArrowRight,
 Factory,
 FlaskConical,
 Fuel,
 TrainFront,
 Wrench,
 Cog,
 Zap,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { services } from"../data/services";

export const Route = createFileRoute("/services/")({
 head: () => ({
 meta: [
 { title:"Engineering Services & Technical Support — Shylendra Electronics" },
 {
 name:"description",
 content:
"End-to-end engineering services — electrical testing, laboratory setup, work benches, installation, product demonstration, calibration and consultation.",
 },
 {
 property:"og:title",
 content:"Engineering Services & Technical Support — Shylendra Electronics",
 },
 {
 property:"og:description",
 content:
"Engineering, testing, product support, demonstration and consultation services for industrial and institutional customers.",
 },
 { property:"og:url", content:"/services" },
 ],
 links: [{ rel:"canonical", href:"/services" }],
 }),
 component: ServicesIndex,
});

const PROCESS = [
"Understand requirement",
"Recommend suitable solution",
"Demonstrate product / system",
"Supply and install",
"Provide technical support",
];

const INDUSTRIES = [
 { name:"Power", icon: Zap, to:"/industries/power-sector" },
 { name:"Railways", icon: TrainFront, to:"/industries/railways-metro" },
 { name:"Laboratory", icon: FlaskConical, to:"/industries/laboratory" },
 { name:"Petroleum", icon: Fuel, to:"/industries/petroleum-refinery" },
 { name:"Plant Maintenance", icon: Wrench, to:"/industries/plant-maintenance" },
 { name:"Manufacturing", icon: Factory, to:"/industries/manufacturing" },
 { name:"Substations", icon: Cog, to:"/industries/substations" },
] as const;

function ServicesIndex() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="Services"
 title="Engineering Services & Technical Support"
 description="End-to-end support for product selection, testing solutions, laboratory setup, installation, commissioning, demonstration, and consultation."
 crumbs={[{ label:"Home", to:"/" }, { label:"Services" }]}
 />

 {/* Services grid */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <div className="mb-8 max-w-3xl">
 <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">Our Services</p>
 <h2 className="mt-2 font-display text-3xl font-bold text-navy-deep md:text-4xl">
 Application-focused engineering support
 </h2>
 </div>
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {services.map((s) => {
 const Icon = s.icon;
 return (
 <article
 key={s.slug}
 className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
 >
 <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[image:var(--gradient-hero)] text-white">
 <Icon className="h-16 w-16 opacity-90 transition group-hover:scale-110" />
 </div>
 <div className="flex flex-1 flex-col p-6">
 <h3 className="font-display text-lg font-bold text-navy-deep">{s.title}</h3>
 <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
 <Link
 to={s.route as"/services/electrical-testing"}
 className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline"
 >
 Learn More <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </article>
 );
 })}
 </div>
 </div>
 </section>

 {/* Process */}
 <section className="bg-white py-14">
 <div className="container-page">
 <div className="mb-8 max-w-3xl">
 <p className="text-[11px] font-semibold uppercase tracking-widest text-electric">How we work</p>
 <h2 className="mt-2 font-display text-3xl font-bold text-navy-deep md:text-4xl">Our service process</h2>
 </div>
 <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
 {PROCESS.map((step, i) => (
 <li key={step} className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
 <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-electric font-bold text-white">
 {i + 1}
 </div>
 <p className="font-semibold text-navy-deep">{step}</p>
 </li>
 ))}
 </ol>
 </div>
 </section>

 {/* Industries */}
 <section className="bg-slate-50 py-14">
 <div className="container-page">
 <h2 className="mb-6 font-display text-2xl font-bold text-navy-deep">Industries Supported</h2>
 <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
 {INDUSTRIES.map(({ name, icon: Icon, to }) => (
 <Link
 key={name}
 to={to}
 className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-electric hover:shadow-md"
 >
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-deep/5 text-navy-deep group-hover:bg-electric group-hover:text-white">
 <Icon className="h-5 w-5" />
 </div>
 <span className="text-sm font-medium text-navy-deep">{name}</span>
 <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-electric" />
 </Link>
 ))}
 </div>
 </div>
 </section>

 {/* CTA */}
 <section className="bg-[image:var(--gradient-hero)] py-16 text-white">
 <div className="container-page text-center">
 <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold md:text-4xl">
 Need Technical Support for Your Testing Requirement?
 </h2>
 <p className="mx-auto mt-4 max-w-2xl text-white/85">
 Our engineers are ready to help with instrument selection, project planning and
 on-site support.
 </p>
 <div className="mt-8 flex flex-wrap justify-center gap-3">
 <Link to="/contact" className="btn-primary">
 Request Consultation <ArrowRight className="ml-1 h-4 w-4" />
 </Link>
 <Link to="/services/demonstration" className="btn-secondary">
 Book a Product Demo
 </Link>
 </div>
 </div>
 </section>
 </SiteLayout>
 );
}
