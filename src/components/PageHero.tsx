import type { ReactNode } from"react";
import { Link } from"@tanstack/react-router";
import { ChevronRight } from"lucide-react";

type Crumb = { label: string; to?: string };

export function PageHero({
 eyebrow,
 title,
 description,
 crumbs,
 children,
}: {
 eyebrow?: string;
 title: string;
 description?: string;
 crumbs?: Crumb[];
 children?: ReactNode;
}) {
 return (
 <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] text-white">
 <div className="absolute inset-0 bg-grid-pattern opacity-40" />
 <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-electric/20 blur-3xl" />
 <div className="container-page relative py-16 md:py-24">
 {crumbs && crumbs.length > 0 && (
 <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-xs text-white/70">
 {crumbs.map((c, i) => (
 <span key={i} className="flex items-center gap-1">
 {c.to ? (
 <Link to={c.to} className="hover:text-accent">{c.label}</Link>
 ) : (
 <span className="text-white">{c.label}</span>
 )}
 {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3" />}
 </span>
 ))}
 </nav>
 )}
 {eyebrow && (
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
 {eyebrow}
 </p>
 )}
 <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
 {title}
 </h1>
 {description && (
 <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
 {description}
 </p>
 )}
 {children && <div className="mt-8">{children}</div>}
 </div>
 </section>
 );
}
