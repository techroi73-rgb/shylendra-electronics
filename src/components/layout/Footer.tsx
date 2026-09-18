import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone, PhoneCall, Twitter, Youtube } from "lucide-react";
import logoUrl from "../../assets/logo.png";

import { useEffect, useState } from "react";

export function Footer() {
  const [logo, setLogo] = useState<string>(logoUrl);
  const [settings, setSettings] = useState<any>({
    office_address: "3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India",
    whatsapp_number: "+91 98451 86114",
    landline_phone: "+91-80-26633195",
    contact_phone: "+91 98451 86114",
    contact_email: "info@shylendraelectronics.in",
  });

  const loadSettings = () => {
    try {
      const local = JSON.parse(localStorage.getItem("admin_site_settings") || "{}");
      if (local && typeof local === "object") {
        setSettings((prev: any) => ({ ...prev, ...local }));
        if (local.site_logo) setLogo(local.site_logo);
      }
    } catch {}

    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data === "object") {
          setSettings((prev: any) => ({ ...prev, ...data }));
          if (data.site_logo) setLogo(data.site_logo);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadSettings();
    window.addEventListener("storage", loadSettings);
    window.addEventListener("shylendra_settings_changed", loadSettings);
    return () => {
      window.removeEventListener("storage", loadSettings);
      window.removeEventListener("shylendra_settings_changed", loadSettings);
    };
  }, []);

  return (
    <footer className="mt-16 sm:mt-24 bg-[#061A30] text-white/80">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 items-start">
          
          {/* Left Column: Brand, Logo & Description + Social */}
          <div className="lg:col-span-5 max-w-md">
            <Link to="/" className="flex items-center gap-3 sm:gap-4 text-white transition-opacity hover:opacity-90" aria-label="Shylendra Electronics — Home">
              <img
                src={logo}
                alt="Shylendra Electronics Logo"
                onError={(e) => { (e.target as HTMLImageElement).src = logoUrl; }}
                className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
              />
              <div className="flex flex-col justify-center leading-none">
                <span className="font-display text-[22px] sm:text-[26px] md:text-[28px] font-black tracking-tight text-white whitespace-nowrap leading-[0.95]">
                  SHYLENDRA
                </span>
                <span className="font-display text-[22px] sm:text-[26px] md:text-[28px] font-black tracking-tight text-white whitespace-nowrap leading-[0.95]">
                  ELECTRONICS
                </span>
              </div>
            </Link>
            <p className="mt-4 text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
              Leading Indian supplier of precision electrical &amp; electronic test, measurement, calibration and diagnostic solutions since 1995.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex gap-2.5">
              {[Linkedin, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white/80 transition hover:bg-[#E82027] hover:text-white"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Company and Industries side-by-side (2 columns on mobile, tablet, and desktop) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-6 sm:gap-10 sm:justify-end">
            <FooterCol
              title="Company"
              links={[
                { label: "About Us", to: "/about" },
                { label: "Brands", to: "/brands" },
                { label: "Careers", to: "/careers" },
                { label: "Contact", to: "/contact" },
              ]}
            />

            <FooterCol
              title="Industries"
              links={[
                { label: "Power Sector", to: "/industries/power-sector" },
                { label: "Railways & Metro", to: "/industries/railways-metro" },
                { label: "Laboratory", to: "/industries/laboratory" },
                { label: "Petroleum Industry", to: "/industries/petroleum-refinery" },
                { label: "Plant Maintenance", to: "/industries/plant-maintenance" },
                { label: "Special Solutions", to: "/industries/special-solutions" },
              ]}
            />
          </div>

        </div>
      </div>

      {/* Contact Details Strip */}
      <div className="border-t border-white/10 bg-black/15">
        <div className="container-page flex flex-col md:flex-row items-start md:items-center justify-between gap-y-4 gap-x-8 py-6 text-xs sm:text-sm text-white/70">
          {/* Left: Address + WhatsApp */}
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-2 max-w-xl">
              <MapPin className="h-4 w-4 shrink-0 text-[#F1A80A] mt-0.5" />
              <span>{settings.office_address || "3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India"}</span>
            </div>
            {settings.whatsapp_number && (
              <a href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>WhatsApp: {settings.whatsapp_number}</span>
              </a>
            )}
          </div>

          {/* Right: Landline, Mobile, Email */}
          <div className="flex flex-col gap-2 text-left md:text-right items-start md:items-end">
            {settings.landline_phone && (
              <a href={`tel:${settings.landline_phone.replace(/[^0-9+]/g, "")}`} className="flex items-center gap-2 hover:text-white transition">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#F1A80A]" />
                <span>Landline: {settings.landline_phone}</span>
              </a>
            )}
            {settings.contact_phone && (
              <a href={`tel:${settings.contact_phone.replace(/[^0-9+]/g, "")}`} className="flex items-center gap-2 hover:text-white transition">
                <Phone className="h-4 w-4 shrink-0 text-[#F1A80A]" />
                <span>Mobile: {settings.contact_phone}</span>
              </a>
            )}
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2 hover:text-white transition">
                <Mail className="h-4 w-4 shrink-0 text-[#F1A80A]" />
                <span>{settings.contact_email}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-4 sm:py-5 text-xs text-white/80 sm:flex-row sm:items-center">
          <p className="font-medium">© {new Date().getFullYear()} Shylendra Electronics. All rights reserved.</p>
          <div className="flex gap-5 font-medium">
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
 return (
 <div>
 <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-white">
 {title}
 </h4>
 <ul className="space-y-2 text-sm">
 {links.map((l) => (
 <li key={l.to}>
 <Link to={l.to} className="text-white/70 hover:text-accent transition">
 {l.label}
 </Link>
 </li>
 ))}
 </ul>
 </div>
 );
}
