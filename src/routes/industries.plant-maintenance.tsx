import { createFileRoute } from"@tanstack/react-router";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { PlantMaintenanceSection } from"../components/PlantMaintenanceSection";

export const Route = createFileRoute("/industries/plant-maintenance")({
 head: () => ({
 meta: [
 { title:"Plant Maintenance Testing Solutions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Clamp meters, insulation testers, motor testers, vibration analysers and thermal imagers for preventive and predictive plant maintenance.",
 },
 { property:"og:title", content:"Plant Maintenance Testing Solutions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Preventive and predictive maintenance instruments for motors, panels, cables and rotating equipment.",
 },
 ],
 }),
 component: PlantMaintenancePage,
});

function PlantMaintenancePage() {
 return (
 <SiteLayout>
 <PageHero
 eyebrow="Industry Sector"
 title="Plant Maintenance Testing Solutions"
 description="Reliable instruments for preventive and predictive maintenance of motors, panels, cables and rotating equipment."
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Industries", to:"/industries" },
 { label:"Plant Maintenance" },
 ]}
 />
 <PlantMaintenanceSection />
 </SiteLayout>
 );
}
