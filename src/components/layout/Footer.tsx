import { Link } from"@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter, Youtube, Zap } from"lucide-react";

export function Footer() {
 return (
 <footer className="mt-24 bg-navy-deep text-white/80">
 <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
 <div className="lg:col-span-2">
 <Link to="/" className="flex items-center gap-2 text-white">
 <span className="grid h-10 w-10 place-items-center rounded-md bg-white/10">
 <Zap className="h-5 w-5 text-accent" />
 </span>
 <span className="font-display text-lg font-bold">Shylendra Electronics</span>
 </Link>
 <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
 Trusted supplier of electrical testing, measurement, calibration and industrial safety
 solutions for power, railways, refineries, laboratories and manufacturing plants across India.
 </p>
 <div className="mt-6 flex gap-3">
 {[Linkedin, Twitter, Facebook, Youtube].map((Icon, i) => (
 <a
 key={i}
 href="#"
 className="grid h-9 w-9 place-items-center rounded-md bg-white/10 transition hover:bg-accent hover:text-navy-deep"
 aria-label="Social link"
 >
 <Icon className="h-4 w-4" />
 </a>
 ))}
 </div>
 </div>

 <FooterCol
 title="Company"
 links={[
 { label:"About Us", to:"/about" },
 { label:"Brands", to:"/brands" },
 { label:"Projects", to:"/projects" },
 { label:"Careers", to:"/careers" },
 { label:"Contact", to:"/contact" },
 ]}
 />

 <FooterCol
 title="Industries"
      links={[
        { label: "Power Sector", to: "/industries/power-sector" },
        { label: "Railways & Metro", to: "/industries/railways-metro" },
        { label: "Laboratory", to: "/industries/laboratory" },
        { label: "Petroleum & Refinery", to: "/industries/petroleum-refinery" },
        { label: "Plant Maintenance", to: "/industries/plant-maintenance" },
      ]}
 />

 <FooterCol
 title="Services"
 links={[
 { label:"Electrical Testing", to:"/services/electrical-testing" },
 { label:"Test Lab Setup", to:"/services/test-lab-setup" },
 { label:"Installation", to:"/services/installation" },
 { label:"Calibration", to:"/services/calibration" },
 { label:"Consultation", to:"/services/consultation" },
 ]}
 />
 </div>

 <div className="border-t border-white/10">
 <div className="container-page grid gap-4 py-6 text-sm text-white/70 md:grid-cols-3">
 <div className="flex items-center gap-2">
 <MapPin className="h-4 w-4 text-accent" /> # 52, 3rd Fl, GCV Heights, 9th Main Road, 3rd Block, Bangalore-560011, Karnataka, India — Landline: 080-26633195
 </div>
 <a href="tel:+919845186114" className="flex items-center gap-2 hover:text-white">
 <Phone className="h-4 w-4 text-accent" /> +91 98451 86114
 </a>
 <a href="https://wa.me/919845186114" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
 <MessageCircle className="h-4 w-4 text-accent" /> WhatsApp +91 98451 86114
 </a>
 <a href="mailto:info@shylendraelectronics.in" className="flex items-center gap-2 hover:text-white">
 <Mail className="h-4 w-4 text-accent" /> info@shylendraelectronics.in
 </a>
 </div>
 </div>

 <div className="border-t border-white/10">
 <div className="container-page flex flex-col items-start justify-between gap-3 py-5 text-xs text-white/60 md:flex-row md:items-center">
 <p>© {new Date().getFullYear()} Shylendra Electronics. All rights reserved.</p>
 <div className="flex gap-5">
 <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
 <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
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
