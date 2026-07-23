import { createFileRoute } from"@tanstack/react-router";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { RailwaySectorSection } from"../components/RailwaySectorSection";

export const Route = createFileRoute("/industries/railways-metro")({
 head: () => ({
 meta: [
 { title:"Railways & Metro Testing Solutions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Test and measurement instruments for railway and metro applications — traction, signalling, OHE, rolling stock and depot maintenance.",
 },
 { property:"og:title", content:"Railways & Metro Testing Solutions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Instruments for railway and metro applications, including traction power, signalling and rolling-stock maintenance.",
 },
 ],
 }),
 component: RailwaysMetroPage,
});

function RailwaysMetroPage() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="Industry Sector"
 title="Railways & Metro Testing Solutions"
 description="Category-wise instruments for metro railways and mainline railway applications — traction, signalling, OHE and rolling stock."
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Industries", to:"/industries" },
 { label:"Railways & Metro" },
 ]}
 />
 <RailwaySectorSection />
 </SiteLayout>
 );
}
