import { createFileRoute } from"@tanstack/react-router";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";
import { LaboratoryEquipmentSection } from"../components/LaboratoryEquipmentSection";

import heroLabEquipment from "../assets/hero-laboratory-equipment.png";

export const Route = createFileRoute("/industries/laboratory")({
  head: () => ({
    meta: [
      { title: "Laboratory Equipment & Testing Solutions — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Oil BDV kits, DGA analysers, oscilloscopes, high-precision meters and bench instrumentation for electrical & material testing laboratories.",
      },
      { property: "og:title", content: "Laboratory Equipment & Testing Solutions — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Laboratory-grade instruments for calibration, QA and R&D — oscilloscopes, oil test kits, DGA analysers and more.",
      },
    ],
  }),
  component: LaboratoryPage,
});

function LaboratoryPage() {
  return (
    <SiteLayout>
      <PageHero
        bgImage={heroLabEquipment}
        eyebrow="Industry Sector"
        title="Laboratory Equipment & Testing Solutions"
 description="Precision instruments for electrical, material and oil-testing laboratories — used by utilities, OEMs and research institutes."
 crumbs={[
 { label:"Home", to:"/" },
 { label:"Industries", to:"/industries" },
 { label:"Laboratory Equipment" },
 ]}
 />
 <LaboratoryEquipmentSection stackList />
 </SiteLayout>
 );
}
