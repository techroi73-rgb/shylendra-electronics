import { Link } from"@tanstack/react-router";
import { useEffect, useState } from"react";
import { Menu, X, ChevronDown, ArrowRight } from"lucide-react";
import logoUrl from"../../assets/logo.png";

const industries = [
 { label:"Power Sector", to:"/industries/power-sector" },
 { label:"Railways & Metro", to:"/industries/railways-metro" },
 { label:"Laboratory Equipment", to:"/industries/laboratory" },
 { label:"Petroleum & Refinery", to:"/industries/petroleum-refinery" },
 { label:"Plant Maintenance", to:"/industries/plant-maintenance" },
 { label:"Manufacturing Plants", to:"/industries/manufacturing" },
];

type NavLink = { label: string; to: string };
type NavItem = { label: string; to?: string; children?: NavLink[] };

const nav: NavItem[] = [
 { label:"Home", to:"/" },
 { label:"About Us", to:"/about" },
 { label:"Industries", children: industries },
 { label:"Products", to:"/products" },
 { label:"Brands", to:"/brands" },
 { label:"Resources", to:"/resources" },
 { label:"Careers", to:"/careers" },
 { label:"Contact", to:"/contact" },
];

export function Navbar() {
 const [open, setOpen] = useState(false);
 const [mobileSub, setMobileSub] = useState<string | null>(null);
 const [scrolled, setScrolled] = useState(false);

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 12);
 onScroll();
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, []);

 return (
 <header
 className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 motion-safe:animate-[navIn_0.6s_ease-out_0.05s_both] ${
 scrolled
 ?"shadow-[0_8px_24px_-12px_rgba(7,21,43,0.28)]"
 :"shadow-[0_2px_0_0_rgba(7,21,43,0.06)]"
 }`}
 >
 <div className="container-page flex h-[84px] items-center gap-6 md:h-[92px]">
 {/* Logo */}
 <Link to="/" className="flex shrink-0 items-center" aria-label="Shylendra Electronics — Home">
 <img
 src={logoUrl}
 alt="Shylendra Electronics"
 className={`w-auto max-w-none object-contain transition-all duration-300 ${
 scrolled ?"h-16 md:h-20" :"h-[72px] md:h-[104px]"
 }`}

 />
 </Link>

 {/* Center nav */}
 <nav className="hidden min-w-0 flex-1 lg:block">
 <ul className="flex items-center justify-center gap-1">
 {nav.map((item) =>
 item.children ? (
 <li key={item.label} className="group relative">
 <button className="flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-semibold text-[#0B1B33] transition hover:text-[#E31E24]">
 {item.label}
 <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
 </button>
 <div className="pointer-events-none absolute left-1/2 top-full min-w-[240px] -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
 <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
 <ul className="grid gap-0.5 p-1.5">
 {item.children.map((c) => (
 <li key={c.to}>
 <Link
 to={c.to}
 className="block rounded-md px-3 py-2 text-sm text-[#0B1B33] transition hover:bg-[#F5F7FA] hover:text-[#E31E24]"
 >
 {c.label}
 </Link>
 </li>
 ))}
 </ul>
 </div>
 </div>
 </li>
 ) : (
 <li key={item.label}>
 <Link
 to={item.to!}
 activeOptions={{ exact: item.to ==="/" }}
 className="rounded-md px-3 py-2 text-[14px] font-semibold text-[#0B1B33] transition hover:text-[#E31E24]"
 activeProps={{ className:"text-[#E31E24]" }}
 >
 {item.label}
 </Link>
 </li>
 ),
 )}
 </ul>
 </nav>

 <div className="flex-1 lg:hidden" />

 {/* Request Quote CTA */}
 <Link
 to="/contact"
 className="group hidden shrink-0 items-center gap-2 rounded-md bg-gradient-to-b from-[#E71920] to-[#B01218] px-6 py-3 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(231,25,32,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(231,25,32,0.9)] md:inline-flex"
 >
 Request Quote
 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
 </Link>

 {/* Mobile menu button */}
 <button
 className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-slate-300 text-[#0B1B33] lg:hidden"
 onClick={() => setOpen((v) => !v)}
 aria-label="Toggle menu"
 >
 {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
 </button>
 </div>

 {/* Mobile drawer */}
 {open && (
 <div className="border-t border-slate-200 bg-white lg:hidden">
 <ul className="divide-y divide-slate-100 px-4 py-2">
 {nav.map((item) => (
 <li key={item.label} className="py-1">
 {item.children ? (
 <>
 <button
 onClick={() =>
 setMobileSub((s) => (s === item.label ? null : item.label))
 }
 className="flex w-full items-center justify-between py-2 text-sm font-semibold text-[#0B1B33]"
 >
 {item.label}
 <ChevronDown
 className={`h-4 w-4 transition ${
 mobileSub === item.label ?"rotate-180" :""
 }`}
 />
 </button>
 {mobileSub === item.label && (
 <ul className="mb-2 space-y-1 border-l border-slate-200 pl-3">
 {item.children.map((c) => (
 <li key={c.to}>
 <Link
 to={c.to}
 onClick={() => setOpen(false)}
 className="block py-1.5 text-sm text-slate-600 hover:text-[#E31E24]"
 >
 {c.label}
 </Link>
 </li>
 ))}
 </ul>
 )}
 </>
 ) : (
 <Link
 to={item.to!}
 onClick={() => setOpen(false)}
 className="block py-2 text-sm font-semibold text-[#0B1B33]"
 >
 {item.label}
 </Link>
 )}
 </li>
 ))}
 <li className="pt-2">
 <Link
 to="/contact"
 onClick={() => setOpen(false)}
 className="flex items-center justify-center gap-2 rounded-md bg-[#E31E24] px-4 py-3 text-sm font-bold text-white"
 >
 Request Quote
 <ArrowRight className="h-4 w-4" />
 </Link>
 </li>
 </ul>
 </div>
 )}
 <style>{`@keyframes navIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}`}</style>
 </header>
 );
}
