import { createFileRoute, Link } from"@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
 head: () => ({
 meta: [
 { title:"Privacy Policy — Shylendra Electronics" },
 {
 name:"description",
 content:
"How Shylendra Electronics collects, uses, stores, and protects the information you share via our website, enquiries, downloads, and career applications.",
 },
 { property:"og:title", content:"Privacy Policy — Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Learn how Shylendra Electronics handles personal data collected through contact forms, brochure downloads, career applications, cookies, and analytics.",
 },
 { property:"og:type", content:"article" },
 { property:"og:url", content:"/privacy" },
 { name:"robots", content:"index, follow" },
 ],
 links: [{ rel:"canonical", href:"/privacy" }],
 }),
 component: PrivacyPage,
});

const sections: { id: string; title: string; body: React.ReactNode }[] = [
 {
 id:"introduction",
 title:"1. Introduction",
 body: (
 <>
 <p>
 Shylendra Electronics (“we”, “us”, or “our”) is committed to protecting the
 privacy of visitors, customers, partners, and applicants who interact with our
 website and services. This Privacy Policy explains what information we collect,
 how we use it, and the choices you have regarding your data.
 </p>
 <p>
 By using our website, submitting an enquiry, downloading a brochure, or applying
 for a role, you agree to the practices described in this policy.
 </p>
 </>
 ),
 },
 {
 id:"information-we-collect",
 title:"2. Information We Collect",
 body: (
 <>
 <p>We collect information that you voluntarily provide, including:</p>
 <ul>
 <li>Name, company, designation, email, and phone number</li>
 <li>Industry, product interest, or service requirement details</li>
 <li>Message content submitted through forms</li>
 <li>CV / résumé documents uploaded during job applications</li>
 <li>Basic technical data such as browser type, device, and pages visited</li>
 </ul>
 </>
 ),
 },
 {
 id:"how-we-use-information",
 title:"3. How We Use Information",
 body: (
 <>
 <p>Information you provide is used to:</p>
 <ul>
 <li>Respond to enquiries and provide quotations</li>
 <li>Schedule product demonstrations and technical consultations</li>
 <li>Deliver brochures, application notes, and requested resources</li>
 <li>Evaluate career applications</li>
 <li>Improve our website, services, and customer experience</li>
 </ul>
 <p>We do not sell or rent your personal information to third parties.</p>
 </>
 ),
 },
 {
 id:"contact-form-data",
 title:"4. Contact Form Data",
 body: (
 <p>
 Details submitted through our contact and enquiry forms are stored securely and
 used solely to respond to your request. Our sales and technical team may contact
 you via phone or email regarding your enquiry. This data is retained only as long
 as needed to serve your request and for internal record-keeping.
 </p>
 ),
 },
 {
 id:"career-application-data",
 title:"5. Career Application Data",
 body: (
 <p>
 When you apply for a position, we collect your personal details, contact
 information, and CV. This data is used exclusively for recruitment evaluation and
 is accessible only to authorized HR and hiring personnel. Applications may be
 retained for future openings unless you request deletion.
 </p>
 ),
 },
 {
 id:"brochure-download-data",
 title:"6. Brochure Download Data",
 body: (
 <p>
 If you provide your name, company, email, or phone number to download a brochure
 or resource, we use this information to send the requested material and to
 occasionally share relevant product updates, technical articles, or new offerings.
 You may opt out of such communications at any time.
 </p>
 ),
 },
 {
 id:"cookies-and-analytics",
 title:"7. Cookies and Analytics",
 body: (
 <>
 <p>
 Our website may use cookies and analytics tools (such as Google Analytics) to
 understand how visitors interact with our pages. These tools collect
 non-personally identifiable information such as pages visited, session duration,
 and referral source.
 </p>
 <p>
 You can control or disable cookies via your browser settings. Disabling cookies
 may affect certain website features.
 </p>
 </>
 ),
 },
 {
 id:"data-security",
 title:"8. Data Security",
 body: (
 <p>
 We use reasonable technical and organizational measures to protect the data you
 share with us against unauthorized access, disclosure, alteration, or destruction.
 However, no method of transmission over the internet is fully secure, and we
 cannot guarantee absolute security.
 </p>
 ),
 },
 {
 id:"third-party-links",
 title:"9. Third-Party Links",
 body: (
 <p>
 Our website may contain links to third-party websites such as brand partners,
 manufacturers, or resources. We are not responsible for the privacy practices or
 content of these external sites. We recommend reviewing their privacy policies
 before sharing any personal information.
 </p>
 ),
 },
 {
 id:"user-rights",
 title:"10. User Rights",
 body: (
 <>
 <p>You have the right to:</p>
 <ul>
 <li>Request access to the personal information we hold about you</li>
 <li>Request correction of inaccurate or incomplete data</li>
 <li>Request deletion of your personal data, subject to legal obligations</li>
 <li>Opt out of marketing communications at any time</li>
 </ul>
 <p>
 To exercise any of these rights, please contact us using the details below.
 </p>
 </>
 ),
 },
 {
 id:"contact-for-privacy",
 title:"11. Contact for Privacy Questions",
 body: (
 <>
 <p>
 For questions, concerns, or requests related to this Privacy Policy or your
 personal data, please reach out to us:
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

function PrivacyPage() {
 const lastUpdated ="July 2026";

 return (
 <div className="min-h-screen bg-background">
 {/* Hero */}
 <section className="border-b border-border/60 bg-gradient-to-b from-muted/40 to-background">
 <div className="mx-auto container-text px-0 py-16 md:py-24">
 <nav className="mb-6 text-sm text-muted-foreground">
 <Link to="/" className="hover:text-foreground">Home</Link>
 <span className="mx-2">/</span>
 <span className="text-foreground">Privacy Policy</span>
 </nav>
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
 Legal
 </p>
 <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
 Privacy Policy
 </h1>
 <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
 How Shylendra Electronics collects, uses, and safeguards the information you
 share with us across our website, enquiries, downloads, and career
 applications.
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
 <h3 className="text-lg font-semibold">Questions about your data?</h3>
 <p className="mt-2 text-sm text-muted-foreground">
 Our team is happy to help clarify how we handle your information.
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
