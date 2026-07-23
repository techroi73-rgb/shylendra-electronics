import { createFileRoute, Link } from"@tanstack/react-router";

export const Route = createFileRoute("/terms")({
 head: () => ({
 meta: [
 { title:"Terms & Conditions — Shylendra Electronics" },
 {
 name:"description",
 content:
"Terms and conditions governing the use of the Shylendra Electronics website, product information, enquiries, and related services.",
 },
 { property:"og:title", content:"Terms & Conditions — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Read the terms governing website usage, content ownership, product information, enquiries, and liability at Shylendra Electronics.",
 },
 { property:"og:type", content:"article" },
 { property:"og:url", content:"/terms" },
 { name:"robots", content:"index, follow" },
 ],
 links: [{ rel:"canonical", href:"/terms" }],
 }),
 component: TermsPage,
});

const sections: { id: string; title: string; body: React.ReactNode }[] = [
 {
 id:"website-usage",
 title:"1. Website Usage",
 body: (
 <>
 <p>
 By accessing or using the Shylendra Electronics website, you agree to comply
 with these Terms & Conditions and all applicable laws and regulations. If you
 do not agree with any part of these terms, please discontinue use of the site.
 </p>
 <p>
 You agree to use the website only for lawful purposes and in a manner that does
 not infringe the rights of, restrict, or inhibit the use of the site by any
 other party.
 </p>
 </>
 ),
 },
 {
 id:"content-ownership",
 title:"2. Content Ownership",
 body: (
 <p>
 All content on this website — including text, graphics, logos, product images,
 brochures, technical descriptions, and layout — is the property of Shylendra
 Electronics or its licensors and is protected under applicable copyright and
 intellectual property laws. No content may be reproduced, distributed, or
 republished without prior written permission.
 </p>
 ),
 },
 {
 id:"product-information-disclaimer",
 title:"3. Product Information Disclaimer",
 body: (
 <>
 <p>
 Product specifications, images, technical data, and application notes shown on
 this website are provided for informational purposes only. Manufacturers may
 revise specifications without notice.
 </p>
 <p>
 We recommend confirming product details, models, and technical requirements with
 our team before placing an order or making a purchase decision. Shylendra
 Electronics is not liable for decisions made solely based on website content.
 </p>
 </>
 ),
 },
 {
 id:"enquiry-and-communication",
 title:"4. Enquiry and Communication",
 body: (
 <p>
 Enquiries submitted via our contact forms, email, or phone are used solely for
 responding to your request, providing quotations, and scheduling demonstrations or
 consultations. By submitting an enquiry, you consent to be contacted by our sales
 or technical team through the communication channels you have provided.
 </p>
 ),
 },
 {
 id:"third-party-links",
 title:"5. Third-Party Links",
 body: (
 <p>
 This website may contain links to third-party websites, including brand partners
 and manufacturers, for your convenience and reference. We do not endorse and are
 not responsible for the content, accuracy, or practices of any external site.
 Accessing third-party links is at your own risk.
 </p>
 ),
 },
 {
 id:"limitation-of-liability",
 title:"6. Limitation of Liability",
 body: (
 <p>
 Shylendra Electronics shall not be held liable for any direct, indirect,
 incidental, or consequential damages arising from the use of, or inability to use,
 this website or any information contained on it. This includes, but is not
 limited to, loss of data, business interruption, or damages resulting from
 reliance on published product information.
 </p>
 ),
 },
 {
 id:"intellectual-property",
 title:"7. Intellectual Property",
 body: (
 <p>
 All trademarks, brand names, logos, and product identifiers displayed on this
 website belong to their respective owners. Their use on this site is strictly for
 identification and reference in the context of authorized channel partnerships and
 product distribution. No ownership or endorsement is implied.
 </p>
 ),
 },
 {
 id:"governing-law",
 title:"8. Governing Law",
 body: (
 <p>
 These Terms & Conditions are governed by and interpreted in accordance with the
 laws of India. Any disputes arising in connection with the use of this website
 shall be subject to the exclusive jurisdiction of the courts of Bengaluru,
 Karnataka.
 </p>
 ),
 },
 {
 id:"updates-to-terms",
 title:"9. Updates to Terms",
 body: (
 <p>
 We reserve the right to modify or update these Terms & Conditions at any time
 without prior notice. Changes will be effective immediately upon posting on this
 page. Continued use of the website after such changes constitutes your acceptance
 of the revised terms.
 </p>
 ),
 },
 {
 id:"contact-information",
 title:"10. Contact Information",
 body: (
 <>
 <p>
 For questions or clarifications regarding these Terms & Conditions, please
 contact us:
 </p>
 <ul>
 <li>
 <strong>Email:</strong>{""}
 <a href="mailto:info@shylendraelectronics.in" className="text-primary hover:underline">
 info@shylendraelectronics.in
 </a>
 </li>
 <li>
 <strong>Phone:</strong>{""}
 <a href="tel:+919845186114" className="text-primary hover:underline">
 +91 98451 86114
 </a>
 </li>
 <li>
 <strong>Contact Page:</strong>{""}
 <Link to="/contact" className="text-primary hover:underline">
 Get in touch
 </Link>
 </li>
 </ul>
 </>
 ),
 },
];

function TermsPage() {
 const lastUpdated ="July 2026";

 return (
 <div className="min-h-screen bg-background">
 {/* Hero */}
 <section className="border-b border-border/60 bg-gradient-to-b from-muted/40 to-background">
 <div className="mx-auto container-text px-0 py-16 md:py-24">
 <nav className="mb-6 text-sm text-muted-foreground">
 <Link to="/" className="hover:text-foreground">Home</Link>
 <span className="mx-2">/</span>
 <span className="text-foreground">Terms & Conditions</span>
 </nav>
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
 Legal
 </p>
 <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
 Terms & Conditions
 </h1>
 <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
 Please read these terms carefully before using the Shylendra Electronics
 website, submitting enquiries, or relying on the product and technical
 information published here.
 </p>
 <p className="mt-4 text-sm text-muted-foreground">
 Last updated: <span className="font-medium text-foreground">{lastUpdated}</span>
 </p>
 </div>
 </section>

 {/* Content */}
 <section className="mx-auto container-text px-0 py-12 md:py-16">
 <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
 {/* TOC */}
 <aside className="hidden lg:block">
 <div className="sticky top-24">
 <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
 On this page
 </p>
 <ul className="space-y-2 text-sm">
 {sections.map((s) => (
 <li key={s.id}>
 <a
 href={`#${s.id}`}
 className="block text-muted-foreground transition-colors hover:text-primary"
 >
 {s.title}
 </a>
 </li>
 ))}
 </ul>
 </div>
 </aside>

 {/* Sections */}
 <article className="space-y-10">
 {sections.map((s) => (
 <section key={s.id} id={s.id} className="scroll-mt-24">
 <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
 {s.title}
 </h2>
 <div className="prose prose-neutral max-w-none space-y-4 text-[15px] leading-relaxed text-muted-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_strong]:text-foreground">
 {s.body}
 </div>
 </section>
 ))}

 <div className="rounded-xl border border-border/60 bg-muted/40 p-6">
 <h3 className="text-lg font-semibold">Need clarification?</h3>
 <p className="mt-2 text-sm text-muted-foreground">
 Our team is happy to answer questions about these terms or our services.
 </p>
 <Link
 to="/contact"
 className="mt-4 inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow hover:opacity-90"
 >
 Contact Us
 </Link>
 </div>
 </article>
 </div>
 </section>
 </div>
 );
}
