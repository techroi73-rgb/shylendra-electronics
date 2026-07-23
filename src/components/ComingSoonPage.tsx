import { Link } from"@tanstack/react-router";
import { ArrowRight, Construction } from"lucide-react";
import { SiteLayout } from"./layout/SiteLayout";
import { PageHero } from"./PageHero";

export function ComingSoonPage({
 title,
 eyebrow,
 description,
 crumbs,
}: {
 title: string;
 eyebrow?: string;
 description?: string;
 crumbs?: { label: string; to?: string }[];
}) {
 return (
 <SiteLayout>
 <PageHero
 eyebrow={eyebrow}
 title={title}
 description={description}
 crumbs={crumbs}
 />
 <section className="py-20">
 <div className="container-page">
 <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-10 text-center shadow-card">
 <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-xl bg-electric/10 text-electric">
 <Construction className="h-7 w-7" />
 </div>
 <h2 className="font-display text-2xl font-bold text-navy-deep">Content coming soon</h2>
 <p className="mt-3 text-muted-foreground">
 This section is being prepared with detailed information, product listings, technical
 specifications and downloadable resources. Meanwhile, please get in touch for enquiries.
 </p>
 <div className="mt-8 flex flex-wrap justify-center gap-3">
 <Link
 to="/contact"
 className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
 >
 Contact Sales <ArrowRight className="h-4 w-4" />
 </Link>
 <Link
 to="/"
 className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary"
 >
 Back to Home
 </Link>
 </div>
 </div>
 </div>
 </section>
 </SiteLayout>
 );
}
