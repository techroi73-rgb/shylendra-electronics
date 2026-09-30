import { createFileRoute } from"@tanstack/react-router";
import { useState, useEffect } from "react";
import {
 ArrowRight,
 Building2,
 CheckCircle2,
 Clock,
 FileText,
 Mail,
 MapPin,
 MessageCircle,
 MinusCircle,
 Phone,
 PhoneCall,
 PlusCircle,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";
import { PageHero } from"../components/PageHero";

export const Route = createFileRoute("/contact")({
 head: () => ({
 meta: [
 { title:"Contact Us — Shylendra Electronics" },
 {
 name:"description",
 content:
"Get expert assistance for test instruments, product demos, quotations, technical consultation and industrial testing solutions in Bengaluru.",
 },
 { property:"og:title", content:"Contact Shylendra Electronics" },
 {
 property:"og:description",
 content:
"Reach our Bengaluru office for enquiries, quotations, product demos and technical support.",
 },
 ],
 links: [{ rel:"canonical", href:"/contact" }],
 }),
 component: ContactPage,
});

const DEFAULT_MOBILE = "+91 98451 86114";
const DEFAULT_LANDLINE = "+91-80-26633195";
const DEFAULT_EMAIL = "info@shylendraelectronics.in";
const DEFAULT_ADDRESS = "3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India";

const PHONE_TEL = "+919845186114";
const EMAIL = "info@shylendraelectronics.in";

const INFO = [
  {
    icon: Building2,
    title: "Office Address",
    lines: ["Shylendra Electronics", DEFAULT_ADDRESS],
  },
  {
    icon: PhoneCall,
    title: "Landline Number",
    lines: ["Landline: +91-80-26633195"],
  },
  {
    icon: Phone,
    title: "Mobile & WhatsApp",
    lines: ["Mobile: " + DEFAULT_MOBILE, "WhatsApp: " + DEFAULT_MOBILE],
  },
  { icon: Mail, title: "Email", lines: [DEFAULT_EMAIL] },
  {
    icon: FileText,
    title: "Request Quote",
    lines: ["Share your requirement", "and receive a quote within 24 hrs."],
  },
];

const REQUIREMENT_TYPES = [
"Product Enquiry",
"Request Quote",
"Product Demo",
"Service Support",
"Career Related",
"General Enquiry",
];

const INDUSTRIES = [
  "Power Sector",
  "Railways & Metro",
  "Laboratory",
  "Petroleum & Refinery",
  "Plant Maintenance",
  "Manufacturing",
  "Substations",
  "Safety & Audits",
  "Special Solutions",
  "Other",
];

const FAQS = [
 {
 q:"How can I request a product quotation?",
 a:"Use the Request Quote button on any product page or fill out the contact form on this page. We typically respond within one working day.",
 },
 {
 q:"Do you provide product demonstrations?",
 a:"Yes — on-site and virtual demonstrations are available for shortlisted products. Please share your location and preferred date in the form.",
 },
 {
 q:"Do you support industrial applications?",
 a:"We support power, railways, refineries, laboratories, manufacturing plants and substations with dedicated application engineers.",
 },
  {
    q: "Can I request product brochures?",
    a: "Yes — contact our sales and application team or send an enquiry to receive technical datasheets and product brochures.",
  },
 {
 q:"How do I apply for a career opening?",
 a:"Head to the Careers page to view current openings and submit your application with your CV.",
 },
];

function ContactPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data === "object") setSettings(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const phone = settings.contact_phone || DEFAULT_MOBILE;
  const email =
    settings.contact_email && settings.contact_email.endsWith("@shylendraelectronics.in")
      ? settings.contact_email
      : DEFAULT_EMAIL;
  const address = settings.office_address || DEFAULT_ADDRESS;

  const infoCards = [
    { icon: Building2, title: "Office Address", lines: [settings.company_name || "Shylendra Electronics", address] },
    { icon: PhoneCall, title: "Landline Number", lines: ["Landline: +91-80-26633195"] },
    { icon: Phone, title: "Mobile & WhatsApp", lines: ["Mobile: " + phone, "WhatsApp: " + (settings.whatsapp_number || phone)] },
    { icon: Mail, title: "Email", lines: ["info@shylendraelectronics.in"] },
    { icon: FileText, title: "Request Quote", lines: ["Share your requirement", "and receive a quote within 24 hrs."] },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Get in Touch"
        title={settings.company_name ? `Contact ${settings.company_name}` : "Contact Shylendra Electronics"}
        description="Get expert assistance for test instruments, product demos, quotations, technical consultation and industrial testing solutions."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />

      {/* Info cards */}
      <section className="container-page py-8 sm:py-14 md:py-20">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {infoCards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl border bg-card p-4 sm:p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="inline-flex rounded-lg bg-primary/10 p-2.5 sm:p-3 text-primary">
                  <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </div>
                <h3 className="mt-3 sm:mt-4 font-semibold text-sm sm:text-base">{c.title}</h3>
                <div className="mt-1.5 sm:mt-2 space-y-0.5 text-xs sm:text-sm text-muted-foreground">
                  {c.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form + Map */}
      <section className="border-t bg-muted/30">
        <div className="container-page py-8 sm:py-14 md:py-20">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-2">
            <ContactForm />
            <div className="space-y-5 sm:space-y-6">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Visit Us
                </p>
                <h2 className="mt-1.5 sm:mt-2 font-display text-xl sm:text-2xl md:text-3xl font-bold">
                  Our Office in Bengaluru
                </h2>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                  Serving customers across India from our Bengaluru office.
                </p>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border shadow-sm">
                <iframe
                  title="Shylendra Electronics office location"
                  src="https://www.google.com/maps?q=3rd+Floor,+52,+9th+Main+Rd,+Jayanagar,+Bengaluru+560011&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href="https://wa.me/919845186114"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-4 py-2.5 text-xs sm:text-sm font-semibold transition"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="bg-[image:var(--gradient-hero)] text-white">
        <div className="container-page py-8 sm:py-12 text-center">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold">
            Ready to talk to an engineer?
          </h2>
          <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-accent-foreground hover:opacity-90"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href="https://wa.me/919845186114"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-600/30 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-600/50 transition"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" /> WhatsApp
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
            >
              <FileText className="h-4 w-4" /> Request Quote
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container-page py-8 sm:py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-accent">FAQs</p>
            <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-6 sm:mt-8 space-y-3">
            {FAQS.map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 shadow-lg backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-bold text-primary-foreground shadow-sm"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <a
            href="#contact-form"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent py-2.5 text-xs font-bold text-accent-foreground shadow-sm"
          >
            <FileText className="h-4 w-4" /> Request Quote
          </a>
        </div>
      </div>
      <div className="h-12 md:hidden" aria-hidden />
 </SiteLayout>
 );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState("");

  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlProduct = urlParams.get("product");
      const storedProduct = sessionStorage.getItem("enquiryProduct");
      const storedSubject = sessionStorage.getItem("enquirySubject");
      const initialProduct = urlProduct || storedProduct || storedSubject || "";
      if (initialProduct) {
        setProductName(initialProduct);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const record = {
      name: String(form.get("name") || "").trim(),
      company: String(form.get("company") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      city: String(form.get("city") || "").trim(),
      industry: String(form.get("industry") || "").trim(),
      requirementType: String(form.get("requirementType") || "").trim(),
      service_or_product: productName || String(form.get("service_or_product") || "").trim(),
      message: String(form.get("message") || "").trim(),
      source_url: typeof window !== "undefined" ? window.location.href : "",
    };

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error("Failed sending contact enquiry to server:", err);
    }

    try {
      const stored = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
      stored.unshift({
        id: Date.now(),
        ...record,
        status: "new",
        created_at: new Date().toISOString()
      });
      localStorage.setItem("client_inquiries", JSON.stringify(stored));
    } catch {}

    setSubmitted(true);
    setProductName("");
    setLoading(false);
    try {
      sessionStorage.removeItem("enquiryProduct");
      sessionStorage.removeItem("enquirySubject");
    } catch {
      /* ignore */
    }
    formElement.reset();
  };

  return (
    <div id="contact-form" className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm scroll-mt-24">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        Send us a message
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
        Tell us how we can help
      </h2>

      {submitted && (
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/10 p-4 text-sm">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="font-semibold">Thanks — we've received your enquiry.</p>
            <p className="text-muted-foreground">Our team will respond within one working day.</p>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            Selected Product / Service of Interest
          </label>
          <input
            type="text"
            name="service_or_product"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Type or select a product (e.g. Circuit Breaker Test Kit)"
            className="w-full p-2 bg-white border border-amber-300 rounded-lg text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label="Name" required maxLength={100} />
          <Field name="company" label="Company Name" required maxLength={100} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="email" label="Email" type="email" required maxLength={255} />
          <Field name="phone" label="Phone Number" type="tel" required maxLength={20} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="city" label="City" required maxLength={100} />
          <SelectField name="industry" label="Industry" required options={INDUSTRIES} />
        </div>
        <SelectField
          name="requirementType"
          label="Requirement Type"
          required
          options={REQUIREMENT_TYPES}
        />
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-muted-foreground">
            Message <span className="text-destructive">*</span>
          </span>
          <textarea
            name="message"
            required
            rows={4}
            maxLength={1000}
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="Share your requirement, application or question."
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 sm:w-auto disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Submitting Enquiry..." : (
            <>
              Submit Enquiry <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
 const [open, setOpen] = useState(false);
 return (
 <div className="rounded-xl border bg-card">
 <button
 onClick={() => setOpen((v) => !v)}
 className="flex w-full items-center justify-between gap-4 p-4 text-left"
 >
 <span className="font-semibold">{q}</span>
 {open ? (
 <MinusCircle className="h-5 w-5 shrink-0 text-primary" />
 ) : (
 <PlusCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
 )}
 </button>
 {open && (
 <div className="border-t px-4 pb-4 pt-3 text-sm text-muted-foreground">{a}</div>
 )}
 </div>
 );
}

function Field({
 name,
 label,
 type ="text",
 required,
 maxLength,
}: {
 name: string;
 label: string;
 type?: string;
 required?: boolean;
 maxLength?: number;
}) {
 return (
 <label className="block">
 <span className="mb-1 block text-xs font-semibold text-muted-foreground">
 {label} {required && <span className="text-destructive">*</span>}
 </span>
 <input
 name={name}
 type={type}
 required={required}
 maxLength={maxLength}
 className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
 />
 </label>
 );
}

function SelectField({
 name,
 label,
 required,
 options,
}: {
 name: string;
 label: string;
 required?: boolean;
 options: string[];
}) {
 return (
 <label className="block">
 <span className="mb-1 block text-xs font-semibold text-muted-foreground">
 {label} {required && <span className="text-destructive">*</span>}
 </span>
 <select
 name={name}
 required={required}
 defaultValue=""
 className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
 >
 <option value="" disabled>
 Select {label.toLowerCase()}…
 </option>
 {options.map((o) => (
 <option key={o} value={o}>
 {o}
 </option>
 ))}
 </select>
 </label>
 );
}
