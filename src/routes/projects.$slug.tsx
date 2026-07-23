import { createFileRoute, Link, notFound } from"@tanstack/react-router";
import { ArrowRight, CheckCircle2, Package, Wrench } from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { caseStudies } from"../data/caseStudies";

export const Route = createFileRoute("/projects/$slug")({
 loader: ({ params }) => {
 const study = caseStudies.find((c) => c.slug === params.slug);
 if (!study) throw notFound();
 return { study };
 },
 head: ({ loaderData }) => {
 if (!loaderData) {
 return {
 meta: [
 { title:"Case Study Not Found — Shylendra Electronics" },
 { name:"robots", content:"noindex" },
 ],
 };
 }
 const { study } = loaderData;
 return {
 meta: [
 { title: `${study.title} — Case Study | Shylendra Electronics` },
 { name:"description", content: study.challenge.slice(0, 155) },
 { property:"og:title", content: `${study.title} — Case Study` },
 { property:"og:description", content: study.solution.slice(0, 155) },
 { property:"og:image", content: study.image },
 ],
 links: [{ rel:"canonical", href: `/projects/${study.slug}` }],
 };
 },
 errorComponent: () => (
 <SiteLayout>
 <div className="container-page py-24 text-center">
 <h1 className="font-display text-2xl font-bold">Unable to load case study</h1>
 <Link to="/projects" className="mt-4 inline-block text-primary hover:underline">
 Back to Projects
 </Link>
 </div>
 </SiteLayout>
 ),
 notFoundComponent: () => (
 <SiteLayout>
 <div className="container-page py-24 text-center">
 <h1 className="font-display text-2xl font-bold">Case study not found</h1>
 <Link to="/projects" className="mt-4 inline-block text-primary hover:underline">
 Back to Projects
 </Link>
 </div>
 </SiteLayout>
 ),
 component: CaseStudyDetail,
});

function CaseStudyDetail() {
 const { study } = Route.useLoaderData();

 return (
 <SiteLayout>
 <PageHero
 eyebrow={study.industry}
 title={study.title}
 description={study.solution}
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Projects", to:"/projects" },
 { label: study.title },
 ]}
 >
 <div className="flex flex-wrap gap-2 text-xs">
 <Tag>Client: {study.clientType}</Tag>
 <Tag>Industry: {study.industry}</Tag>
 <Tag>Service: {study.serviceType}</Tag>
 </div>
 </PageHero>

 <section className="container-page py-14 md:py-20">
 <div className="grid gap-10 lg:grid-cols-3">
 <div className="lg:col-span-2 space-y-10">
 <div className="overflow-hidden rounded-2xl border">
 <img src={study.image} alt={study.title} className="w-full object-cover" />
 </div>

 <Block title="The Challenge">
 <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
 </Block>

 <Block title="Solution Provided">
 <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
 </Block>

 <Block title="Results Achieved">
 <ul className="grid gap-3 sm:grid-cols-2">
 {study.resultsAchieved.map((r: string) => (
 <li
 key={r}
 className="flex items-start gap-2 rounded-lg border bg-card p-4 text-sm"
 >
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
 <span>{r}</span>
 </li>
 ))}
 </ul>
 </Block>
 </div>

 <aside className="space-y-6">
 <SideCard title="Products Used" icon={Package}>
 <ul className="space-y-2 text-sm">
 {study.productsUsed.map((p: string) => (
 <li key={p} className="flex items-center gap-2">
 <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {p}
 </li>
 ))}
 </ul>
 </SideCard>

 <SideCard title="Services Provided" icon={Wrench}>
 <ul className="space-y-2 text-sm">
 {study.servicesProvided.map((s: string) => (
 <li key={s} className="flex items-center gap-2">
 <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {s}
 </li>
 ))}
 </ul>
 </SideCard>

 <div className="rounded-2xl border bg-[image:var(--gradient-hero)] p-6 text-white">
 <h3 className="font-display text-lg font-bold">Similar project in mind?</h3>
 <p className="mt-2 text-sm text-white/80">
 Let our engineers scope a solution for your facility.
 </p>
 <Link
 to="/contact"
 className="mt-4 inline-flex items-center gap-1 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground hover:opacity-90"
 >
 Contact Us <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </aside>
 </div>
 </section>

 <section className="border-t bg-muted/30">
 <div className="container-page py-14">
 <h2 className="font-display text-2xl font-bold">Explore More Case Studies</h2>
 <div className="mt-6 grid gap-6 md:grid-cols-3">
 {caseStudies
 .filter((c) => c.slug !== study.slug)
 .slice(0, 3)
 .map((c) => (
 <Link
 key={c.slug}
 to="/projects/$slug"
 params={{ slug: c.slug }}
 className="group overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
 >
 <div className="aspect-[16/10] overflow-hidden bg-muted">
 <img
 src={c.image}
 alt={c.title}
 className="h-full w-full object-cover transition group-hover:scale-105"
 />
 </div>
 <div className="p-4">
 <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
 {c.industry}
 </p>
 <h3 className="mt-1 font-semibold">{c.title}</h3>
 </div>
 </Link>
 ))}
 </div>
 </div>
 </section>
 </SiteLayout>
 );
}

function Tag({ children }: { children: React.ReactNode }) {
 return (
 <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white/90 backdrop-blur">
 {children}
 </span>
 );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
 return (
 <div>
 <h2 className="font-display text-2xl font-bold">{title}</h2>
 <div className="mt-4">{children}</div>
 </div>
 );
}

function SideCard({
 title,
 icon: Icon,
 children,
}: {
 title: string;
 icon: React.ComponentType<{ className?: string }>;
 children: React.ReactNode;
}) {
 return (
 <div className="rounded-2xl border bg-card p-6">
 <div className="mb-3 flex items-center gap-2">
 <Icon className="h-4 w-4 text-primary" />
 <h3 className="font-semibold">{title}</h3>
 </div>
 {children}
 </div>
 );
}
