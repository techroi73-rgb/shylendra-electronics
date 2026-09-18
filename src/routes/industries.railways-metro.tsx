import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageHero } from "../components/PageHero";
import { RailwaySectorSection } from "../components/RailwaySectorSection";

import heroRailwaysMetro from "../assets/hero-railways-metro.png";

export const Route = createFileRoute("/industries/railways-metro")({
  head: () => ({
    meta: [
      { title: "Railways & Metro Testing Solutions — Shylendra Electronics" },
      {
        name: "description",
        content:
          "Specialized test and measurement instruments for metro railways and railway applications — third-rail, OHE, signalling, insulation and earthing.",
      },
      {
        property: "og:title",
        content: "Railways & Metro Testing Solutions — Shylendra Electronics",
      },
      {
        property: "og:description",
        content:
          "Category-wise instruments for metro railways and mainline railway applications — traction, signalling, OHE and rolling stock.",
      },
    ],
  }),
  component: RailwaysMetroPage,
});

function RailwaysMetroPage() {
  return (
    <SiteLayout>
      <PageHero
        bgImage={heroRailwaysMetro}
        eyebrow="Industry Sector"
        title="Railways & Metro Testing Solutions"
        description="Specialized test and measurement instruments for metro railways and railway applications — third-rail, OHE, signalling, insulation and earthing."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: "Railways & Metro" },
        ]}
      />
      <RailwaySectorSection />
    </SiteLayout>
  );
}
