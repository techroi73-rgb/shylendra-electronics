import { createFileRoute } from"@tanstack/react-router";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { PetroleumRefinerySection } from"../components/PetroleumRefinerySection";

export const Route = createFileRoute("/industries/petroleum-refinery")({
 head: () => ({
 meta: [
 { title:"Petroleum & Refinery Testing Solutions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Intrinsically-safe multimeters, explosion-proof clamp meters, insulation testers and thermal imagers for petroleum, oil & gas and refinery hazardous areas.",
 },
 { property:"og:title", content:"Petroleum & Refinery Testing Solutions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Ex-rated test instruments and safety inspection tools for petroleum, refinery and hazardous-area applications.",
 },
 ],
 }),
 component: PetroleumRefineryPage,
});

function PetroleumRefineryPage() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="Industry Sector"
 title="Petroleum & Refinery Testing Solutions"
 description="Intrinsically-safe and Ex-rated test instruments for petroleum, oil & gas and refinery hazardous-area maintenance."
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Industries", to:"/industries" },
 { label:"Petroleum & Refinery" },
 ]}
 />
 <PetroleumRefinerySection />
 </SiteLayout>
 );
}
