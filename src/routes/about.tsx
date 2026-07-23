import { createFileRoute, Link } from"@tanstack/react-router";
import {
 Activity,
 ArrowRight,
 Award,
 BadgeCheck,
 Calendar,
 CheckCircle2,
 ClipboardCheck,
 Cog,
 FileText,
 FlaskConical,
 Gauge,
 Globe2,
 Headphones,
 Layers,
 LifeBuoy,
 Package,
 Plane,
 Settings2,
 ShieldCheck,
 Sparkles,
 Target,
 TrainFront,
 Wrench,
 Zap,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { SectionHeading } from"../components/SectionHeading";

import aboutImg from"../assets/about-team.jpg";
import serviceImg from"../assets/industry-maintenance.jpg";

export const Route = createFileRoute("/about")({
 head: () => ({
 meta: [
 {
 title:
"About Shylendra Electronics | Electrical & Electronics Testing Equipment Since 1995",
 },
 {
 name:"description",
 content:
"Shylendra Electronics is an ISO 9001:2015 certified business house established in 1995, providing design, manufacturing, supply, installation, commissioning, preventive maintenance and electrical asset testing solutions.",
 },
 {
 name:"keywords",
 content:
"Electrical testing equipment, Electronics testing systems, Test and measurement solutions, Laboratory test benches, 3rd Rail testing for metros, Preventive maintenance solutions, Partial discharge testing, Electrical asset testing, ISO 9001:2015 certified company, Shylendra Electronics Bangalore",
 },
 {
 property:"og:title",
 content:
"About Shylendra Electronics | Electrical & Electronics Testing Equipment Since 1995",
 },
 {
 property:"og:description",
 content:
"ISO 9001:2015 certified provider of test & measurement, laboratory test benches, metro 3rd rail testing, partial discharge and electrical asset testing solutions since 1995.",
 },
 { property:"og:url", content:"/about" },
 ],
 links: [{ rel:"canonical", href:"/about" }],
 }),
 component: AboutPage,
});

/* -------------------------------- data -------------------------------- */

const introHighlights = [
 { icon: Calendar, text:"Established in 1995" },
 { icon: Award, text:"ISO 9001:2015 certified business house" },
 { icon: Layers, text:"Design, manufacturing, supply, installation & commissioning" },
 { icon: ShieldCheck, text:"Reliable testing solutions for critical industries" },
];

const growthItems = [
"Testing and measuring instruments",
"Product selection and specification support",
"Engineering design solutions",
"Application notes and technical guidance",
"Complete Testing and Measurement (T&M) packages",
"Testing solutions for power plants and substations",
"Design and setup of laboratory test benches",
];

const journey = [
 {
 icon: Package,
 title:"Handheld instrument supplier",
 desc:"Started as a supplier of handheld test instruments to industrial customers across India.",
 },
 {
 icon: Layers,
 title:"Complete T&M packages",
 desc:"Expanded into product specifications, application notes and complete Testing & Measurement packages.",
 },
 {
 icon: FlaskConical,
 title:"Laboratory test benches",
 desc:"Designed and set up laboratory test benches and advanced testing solutions for critical applications.",
 },
 {
 icon: TrainFront,
 title:"1st in India — Metro 3rd Rail Testing",
 desc:"Became the first company in India to introduce third-rail testing solutions for metro rail systems.",
 },
 {
 icon: Globe2,
 title:"HV substation export orders",
 desc:"Successfully executed challenging export orders for high-voltage substations to international customers.",
 },
 {
 icon: Plane,
 title:"Sydney Metro rake testing",
 desc:"Supplied a multifunction tester for rake testing to the Sydney Metro.",
 },
 {
 icon: Activity,
 title:"Preventive maintenance solutions",
 desc:"Graduated into integrated preventive maintenance systems with design, supply, integration and reporting.",
 },
 {
 icon: ClipboardCheck,
 title:"Annual Maintenance Contracts",
 desc:"Provides AMC support for installed testing systems, ensuring long-term operational reliability.",
 },
];

const achievements = [
 { icon: Calendar, title:"Established in 1995", desc:"Over three decades of engineering experience." },
 { icon: Award, title:"ISO 9001:2015 Certified", desc:"Recognized quality management systems." },
 {
 icon: TrainFront,
 title:"First in India — Metro 3rd Rail Testing",
 desc:"Pioneered third-rail testing for metro rail systems in India.",
 },
 {
 icon: Globe2,
 title:"HV Substation Exports",
 desc:"Successfully executed challenging export orders for high-voltage substations.",
 },
 {
 icon: Plane,
 title:"Sydney Metro Rake Testing",
 desc:"Supplied a multifunction tester for rake testing to the Sydney Metro.",
 },
 {
 icon: FlaskConical,
 title:"Laboratory Test Benches",
 desc:"Designed and implemented complete laboratory test benches.",
 },
 {
 icon: Activity,
 title:"Preventive Maintenance Systems",
 desc:"Delivered integrated preventive maintenance systems.",
 },
 {
 icon: ClipboardCheck,
 title:"Annual Maintenance Contracts",
 desc:"Provides ongoing AMC support for testing systems.",
 },
];

const maintenanceItems = [
 { icon: Settings2, text:"Preventive maintenance system design" },
 { icon: Package, text:"Supply of testing equipment" },
 { icon: Cog, text:"System installation and integration" },
 { icon: Gauge, text:"Testing and data collection" },
 { icon: FileText, text:"Technical report generation" },
 { icon: ShieldCheck, text:"Condition evaluation of electrical assets" },
 { icon: LifeBuoy, text:"Preventive & corrective maintenance decisions" },
 { icon: ClipboardCheck, text:"Annual Maintenance Contracts" },
];

const serviceCards = [
 { icon: Wrench, title:"Product installation support" },
 { icon: Cog, title:"Equipment commissioning" },
 { icon: LifeBuoy, title:"Troubleshooting & diagnostics" },
 { icon: Settings2, title:"Repair and maintenance" },
 { icon: Gauge, title:"Calibration coordination" },
 { icon: Headphones, title:"Technical consultation" },
 { icon: ShieldCheck, title:"After-sales support" },
 { icon: ClipboardCheck, title:"Annual Maintenance Contracts" },
 { icon: Activity, title:"System performance evaluation" },
];

const periodicalTests = [
 { icon: Zap, text:"Partial Discharge testing" },
 { icon: Activity, text:"Electrical asset testing" },
 { icon: Gauge, text:"Condition monitoring" },
 { icon: ShieldCheck, text:"Preventive maintenance inspection" },
 { icon: ClipboardCheck, text:"Electrical equipment health assessment" },
 { icon: FileText, text:"Testing report preparation" },
 { icon: Target, text:"Technical recommendations based on results" },
];

/* -------------------------------- page -------------------------------- */

function AboutPage() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="About Us"
 title="About Shylendra Electronics"
 description="An ISO 9001:2015 certified business house delivering reliable electrical & electronics testing solutions to industries, power plants, substations, laboratories, and metro rail projects since 1995."
 crumbs={[{ label:"Home", to:"/" }, { label:"About Us" }]}
 />

 <Introduction />
 <ExperienceGrowth />
 <ServiceProviderIntro />
 <Journey />
 <Achievements />
 
 
 <PeriodicalTesting />
 <Commitment />
 <Cta />
 </SiteLayout>
 );
}

/* ----------------------------- 1. introduction ----------------------------- */

function Introduction() {
 return (
 <section className="py-20 md:py-24 animate-fade-in">
 <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
 <div className="relative">
 <div className="absolute -inset-4 rounded-3xl bg-[image:var(--gradient-hero)] opacity-10 blur-2xl" />
 <img
 src={aboutImg}
 alt="Shylendra Electronics engineers operating industrial test & measurement equipment"
 width={1200}
 height={900}
 loading="lazy"
 className="relative w-full rounded-2xl border border-border object-cover shadow-elegant"
 />
 <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-white p-4 shadow-elegant md:flex md:items-center md:gap-3">
 <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-navy-deep">
 <BadgeCheck className="h-6 w-6" />
 </div>
 <div>
 <p className="font-display text-sm font-bold text-navy-deep">ISO 9001:2015</p>
 <p className="text-xs text-muted-foreground">Certified quality systems</p>
 </div>
 </div>
 <div className="absolute -left-4 -top-4 hidden rounded-xl border border-border bg-navy-deep px-4 py-3 text-white shadow-elegant md:block">
 <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">Since</p>
 <p className="font-display text-2xl font-bold leading-none">1995</p>
 </div>
 </div>
 <div>
 <SectionHeading eyebrow="Company Introduction" title="About Shylendra Electronics" />
 <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
 <p>
 Shylendra Electronics was established in{""}
 <strong className="text-navy-deep">1995</strong> by professionals with extensive
 experience in manufacturing and project management.
 </p>
 <p>
 &nbsp;In 1995 as a business house providing comprehensive solutions for designing,
 manufacturing, supplying, installing, and commissioning of Electrical & Electronics
 testing equipment & systems
 </p>
 <p>
 Shylendra Electronics is an{""}
 <strong className="text-navy-deep">ISO 9001:2015 certified</strong> business house,
 committed to delivering reliable testing solutions, professional engineering
 support, and high-quality services to industries, power plants, substations,
 laboratories, and metro rail projects.
 </p>
 </div>
 <ul className="mt-7 grid gap-3 sm:grid-cols-2">
 {introHighlights.map(({ icon: Icon, text }) => (
 <li key={text} className="flex items-start gap-3 text-sm text-foreground">
 <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-electric/10 text-electric">
 <Icon className="h-4 w-4" />
 </span>
 <span>{text}</span>
 </li>
 ))}
 </ul>
 </div>
 </div>
 </section>
 );
}

/* ------------------------ 2. experience and growth ------------------------ */

function ExperienceGrowth() {
 return (
 <section className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Experience & Growth"
 title="Our Experience and Growth"
 description="From humble beginnings as a supplier of handheld instruments to industries, Shylendra Electronics progressively expanded its capabilities and services."
 />
 <div className="mx-auto mt-12 w-full">
 <div className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-10">
 <div className="space-y-6 text-sm leading-relaxed text-muted-foreground md:text-base">
 <p>
 From the humble beginning as a supplier of handheld instruments to industries, the
 company graduated to providing design, product specification, application notes for
 complete T&M package to power plants & substations.
 </p>
 <p>
 Further, scaled operation to setting up of Laboratory Test Benches. With experience
 gained, our company was the FIRST to introduce 3rd Rail testing for Metros in India.
 Our company executed challenging export orders in high voltage substations &
 providing multifunction tester for Rake testing to Sydney metro.
 </p>
 <p>
 Graduated to offering Preventive Maintenance solutions with system design, supply &
 integration, report generation for customer to evaluate & take preventive
 maintenance. Company has Annual Maintenance contract for such systems.
 </p>
 </div>
 </div>
 </div>
 </div>
 </section>
 );
}

/* ----------------------- 2b. service provider intro ----------------------- */

function ServiceProviderIntro() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Service Provider"
 title="Post-Sale Service & Periodical Testing"
 />
 <div className="mx-auto mt-10 grid w-full gap-6 md:grid-cols-2">
 <div className="group rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant md:p-8">
 <div className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-accent transition group-hover:bg-electric group-hover:text-white">
 <Wrench className="h-6 w-6" />
 </div>
 <h3 className="mt-5 font-display text-lg font-semibold text-navy-deep">
 Post-Sale Repair & Service
 </h3>
 <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
 Shylendra Electronics has capability & experience in providing post sale repair /
 service for the supplied products.
 </p>
 </div>
 <div className="group rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant md:p-8">
 <div className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-accent transition group-hover:bg-electric group-hover:text-white">
 <Activity className="h-6 w-6" />
 </div>
 <h3 className="mt-5 font-display text-lg font-semibold text-navy-deep">
 Periodical Testing Services
 </h3>
 <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
 Shylendra Electronics provides periodical testing services in Partial Discharge and
 Electrical Asset testing.
 </p>
 </div>
 </div>
 </div>
 </section>
 );
}

/* --------------------------- 3. journey timeline --------------------------- */

function Journey() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Company Journey"
 title="Our Journey Over the Years"
 description="A timeline of the milestones that shaped our engineering capability and industry reach."
 />
 <div className="relative mx-auto mt-14 w-full">
 <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-electric/60 via-electric/30 to-transparent md:left-1/2 md:-ml-px" />
 <ol className="space-y-10">
 {journey.map((t, i) => {
 const Icon = t.icon;
 const isLeft = i % 2 === 0;
 return (
 <li
 key={t.title}
 className={`relative grid gap-6 md:grid-cols-2 md:gap-10 ${
 isLeft ?"" :"md:[&>*:first-child]:col-start-2"
 }`}
 >
 <div className="absolute left-6 top-4 -translate-x-1/2 md:left-1/2">
 <span className="grid h-6 w-6 place-items-center rounded-full bg-electric text-white shadow-elegant ring-4 ring-background">
 <span className="text-[10px] font-bold">{i + 1}</span>
 </span>
 </div>
 <div
 className={`ml-14 md:ml-0 ${
 isLeft ?"md:pr-12 md:text-right" :"md:col-start-2 md:pl-12"
 }`}
 >
 <div className="group rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant">
 <div
 className={`flex items-center gap-3 ${
 isLeft ?"md:flex-row-reverse" :""
 }`}
 >
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-accent transition group-hover:bg-electric group-hover:text-white">
 <Icon className="h-5 w-5" />
 </span>
 <h3 className="font-display text-base font-semibold text-navy-deep">
 {t.title}
 </h3>
 </div>
 <p className="mt-3 text-sm text-muted-foreground">{t.desc}</p>
 </div>
 </div>
 </li>
 );
 })}
 </ol>
 </div>
 </div>
 </section>
 );
}

/* ---------------------------- 4. achievements ---------------------------- */

function Achievements() {
 return (
 <section className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Major Achievements"
 title="Milestones That Define Us"
 description="Defining moments that reflect our engineering depth, quality commitment and industry firsts."
 />
 <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
 {achievements.map(({ icon: Icon, title, desc }) => (
 <div
 key={title}
 className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant"
 >
 <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric/5 blur-2xl transition group-hover:bg-electric/15" />
 <div className="relative">
 <div className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-accent transition group-hover:bg-electric group-hover:text-white">
 <Icon className="h-6 w-6" />
 </div>
 <h3 className="mt-5 font-display text-base font-semibold text-navy-deep">
 {title}
 </h3>
 <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}

/* ---------------------- 5. preventive maintenance ---------------------- */

function PreventiveMaintenance() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Preventive Maintenance"
 title="Preventive Maintenance Solutions"
 description="Shylendra Electronics has expanded its services to offer complete preventive maintenance solutions — from system design to condition evaluation and long-term support."
 />
 <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 {maintenanceItems.map(({ icon: Icon, text }) => (
 <div
 key={text}
 className="group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant"
 >
 <span className="grid h-10 w-10 place-items-center rounded-lg bg-electric/10 text-electric transition group-hover:bg-electric group-hover:text-white">
 <Icon className="h-5 w-5" />
 </span>
 <p className="mt-4 text-sm font-semibold text-navy-deep">{text}</p>
 </div>
 ))}
 </div>
 <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground md:text-base">
 The generated reports enable customers to evaluate the condition of their equipment and
 take timely preventive maintenance actions.
 </p>
 </div>
 </section>
 );
}


/* ----------------------- 7. periodical testing services ----------------------- */

function PeriodicalTesting() {
 return (
 <section className="py-20 md:py-24">
 <div className="container-page">
 <SectionHeading
 align="center"
 eyebrow="Periodical Testing"
 title="Periodical Testing Services"
 description="Shylendra Electronics provides periodic electrical testing and asset-condition assessment services to help customers monitor asset health and improve reliability."
 />
 <div className="mx-auto mt-12 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
 {periodicalTests.map(({ icon: Icon, text }) => (
 <div
 key={text}
 className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-electric/40 hover:shadow-elegant"
 >
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-electric/10 text-electric">
 <Icon className="h-5 w-5" />
 </span>
 <p className="text-sm font-semibold text-navy-deep">{text}</p>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}

/* ---------------------------- 8. commitment ---------------------------- */

function Commitment() {
 return (
 <section className="bg-secondary/60 py-20 md:py-24">
 <div className="container-page">
 <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-10 text-center shadow-card md:p-14">
 <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-electric/10 text-electric">
 <Sparkles className="h-7 w-7" />
 </div>
 <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-electric">
 Our Commitment
 </p>
 <h2 className="mt-3 font-display text-3xl font-bold text-navy-deep md:text-4xl">
 Reliable, Accurate & Technically Advanced Solutions
 </h2>
 <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
 <p>
 At Shylendra Electronics, we are committed to providing reliable, accurate, and
 technically advanced testing solutions.
 </p>
 <p>
 Our objective is to help customers improve the safety, performance, reliability, and
 operational life of their electrical and electronic systems through quality
 equipment, professional engineering, timely service, and preventive maintenance
 support.
 </p>
 </div>
 </div>
 </div>
 </section>
 );
}

/* -------------------------------- 9. cta -------------------------------- */

function Cta() {
 return (
 <section className="py-20">
 <div className="container-page">
 <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-white shadow-elegant md:p-14">
 <div className="absolute inset-0 bg-grid-pattern opacity-30" />
 <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
 <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
 <div className="max-w-2xl">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
 Partner with us
 </p>
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Looking for Reliable Electrical & Electronics Testing Solutions?
 </h2>
 <p className="mt-3 text-white/80">
 Connect with Shylendra Electronics for test and measurement equipment, laboratory
 test benches, metro testing solutions, preventive maintenance systems, and
 electrical asset testing services.
 </p>
 </div>
 <div className="flex flex-wrap gap-3">
 <Link
 to="/products"
 className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
 >
 Explore Products <ArrowRight className="h-4 w-4" />
 </Link>
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy-deep hover:brightness-105"
 >
 Contact Us
 </Link>
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
 >
 Request Consultation
 </Link>
 </div>
 </div>
 </div>
 </div>
 </section>
 );
}
