import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Filter } from "lucide-react";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { useProjects } from "../lib/use-catalog";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Case Studies — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Case studies across power, railways, laboratories, refineries and industrial maintenance sectors delivered by Shylendra Electronics.",
      },
      { property: "og:title", content: "Projects & Case Studies — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Solutions delivered across power, railways, laboratories, refineries and industrial maintenance sectors.",
      },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const ALL = "All";

function ProjectsPage() {
  const { projects: caseStudies, industries, serviceTypes, productCategories } = useProjects();
  const [industry, setIndustry] = useState<string>(ALL);
  const [service, setService] = useState<string>(ALL);
  const [category, setCategory] = useState<string>(ALL);

  const filtered = useMemo(() => {
    return caseStudies.filter(
      (c) =>
        (industry === ALL || c.industry === industry) &&
        (service === ALL || c.serviceType === service) &&
        (category === ALL || c.productCategory === category),
    );
  }, [caseStudies, industry, service, category]);

 return (
 <SiteLayout>
 <PageHero
 eyebrow="Our Work"
 title="Projects & Case Studies"
 description="Solutions delivered across power, railways, laboratories, refineries, and industrial maintenance sectors."
 crumbs={[{ label:"Home", to:"/" }, { label:"Projects" }]}
 />

 {/* Filters */}
 <section className="border-b bg-muted/30">
 <div className="container-page py-6">
 <div className="flex flex-wrap items-center gap-3">
 <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
 <Filter className="h-4 w-4" /> Filter by
 </div>
 <FilterSelect
 label="Industry"
 value={industry}
 onChange={setIndustry}
 options={industries}
 />
 <FilterSelect
 label="Service"
 value={service}
 onChange={setService}
 options={serviceTypes}
 />
 <FilterSelect
 label="Product Category"
 value={category}
 onChange={setCategory}
 options={productCategories}
 />
 {(industry !== ALL || service !== ALL || category !== ALL) && (
 <button
 onClick={() => {
 setIndustry(ALL);
 setService(ALL);
 setCategory(ALL);
 }}
 className="text-xs font-semibold text-primary hover:underline"
 >
 Clear filters
 </button>
 )}
 <span className="ml-auto text-xs text-muted-foreground">
 Showing {filtered.length} of {caseStudies.length}
 </span>
 </div>
 </div>
 </section>

 {/* Grid */}
 <section className="container-page py-14 md:py-20">
 {filtered.length === 0 ? (
 <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
 No case studies match the selected filters.
 </div>
 ) : (
 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 {filtered.map((c) => (
 <article
 key={c.slug}
 className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
 >
 <div className="relative aspect-[16/10] overflow-hidden bg-muted">
 <img
 src={c.image}
 alt={c.title}
 loading="lazy"
 className="h-full w-full object-cover transition group-hover:scale-105"
 />
 <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
 {c.industry}
 </span>
 </div>
 <div className="flex flex-1 flex-col gap-3 p-5">
 <h3 className="font-display text-lg font-semibold leading-tight">
 {c.title}
 </h3>
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
 Challenge
 </p>
 <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
 {c.challenge}
 </p>
 </div>
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
 Solution
 </p>
 <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
 {c.solution}
 </p>
 </div>
 <div className="rounded-lg bg-accent/10 p-3">
 <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
 Result
 </p>
 <p className="mt-1 text-sm font-medium">{c.result}</p>
 </div>
 <Link
 to="/projects/$slug"
 params={{ slug: c.slug }}
 className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2"
 >
 View Case Study <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </article>
 ))}
 </div>
 )}
 </section>

 {/* CTA */}
 <section className="bg-[image:var(--gradient-hero)] text-white">
 <div className="container-page py-16 text-center">
 <h2 className="font-display text-3xl font-bold md:text-4xl">
 Want Similar Solutions for Your Facility?
 </h2>
 <p className="mx-auto mt-3 max-w-2xl text-white/80">
 Talk to our engineers about testing, calibration and safety
 solutions tailored to your plant or laboratory.
 </p>
 <Link
 to="/contact"
 className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition hover:opacity-90"
 >
 Contact Us <ArrowRight className="h-4 w-4" />
 </Link>
 </div>
 </section>
 </SiteLayout>
 );
}

function FilterSelect({
 label,
 value,
 onChange,
 options,
}: {
 label: string;
 value: string;
 onChange: (v: string) => void;
 options: string[];
}) {
 return (
 <label className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm">
 <span className="text-xs text-muted-foreground">{label}:</span>
 <select
 value={value}
 onChange={(e) => onChange(e.target.value)}
 className="bg-transparent text-sm font-medium outline-none"
 >
 <option value={ALL}>All</option>
 {options.map((o) => (
 <option key={o} value={o}>
 {o}
 </option>
 ))}
 </select>
 </label>
 );
}
