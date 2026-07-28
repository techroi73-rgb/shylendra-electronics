import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { PowerSectorPageContent } from "../components/PowerSectorPageContent";

import heroPowerSector from "../assets/hero-power-sector.png";

export const Route = createFileRoute("/industries/power-sector")({
  head: () => ({
    meta: [
      { title: "Power Sector Testing & Measurement Solutions — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Relay test kits, insulation testers, power quality analysers and electrical test equipment for power generation, transmission and distribution.",
      },
      { property: "og:title", content: "Power Sector Testing & Measurement Solutions — Shylendra Electronics" },
      {
        property: "og:description",
        content:
          "Reliable test instruments and electrical safety solutions for power generation, transmission and distribution applications.",
      },
    ],
  }),
  component: PowerSectorPage,
});

function PowerSectorPage() {
  return (
    <SiteLayout>
      <PageHero
        bgImage={heroPowerSector}
        eyebrow="Industry Sector"
        title="Power Sector Testing & Measurement Solutions"
        description="Relay test kits, insulation testers, power quality analysers and electrical test equipment for generation, transmission and distribution."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: "Power Sector" },
        ]}
      />
      <PowerSectorPageContent />
    </SiteLayout>
  );
}
