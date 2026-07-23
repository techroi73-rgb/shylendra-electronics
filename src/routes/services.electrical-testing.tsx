import { createFileRoute } from"@tanstack/react-router";
import { ServiceDetailTemplate } from"../components/ServiceDetailTemplate";
import { getServiceBySlug } from"../data/services";

const service = getServiceBySlug("electrical-testing")!;

export const Route = createFileRoute("/services/electrical-testing")({
 head: () => ({
 meta: [
 { title: `${service.title} — Shylendra Electronics` },
 { name:"description", content: service.short },
 { property:"og:title", content: `${service.title} — Shylendra Electronics` },
 { property:"og:description", content: service.short },
 { property:"og:url", content: service.route },
 ],
 links: [{ rel:"canonical", href: service.route }],
 }),
 component: () => <ServiceDetailTemplate service={service} />,
});
