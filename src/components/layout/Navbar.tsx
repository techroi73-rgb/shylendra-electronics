import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Zap,
  TrainFront,
  FlaskConical,
  Fuel,
  Wrench,
  Layers,
  Sparkles,
  Phone,
} from "lucide-react";
import logoUrl from "../../assets/logo.png";
import { INDUSTRY_HIERARCHY } from "../../data/products";

const industryIcons: Record<string, typeof Zap> = {
  "power-sector": Zap,
  "railways": TrainFront,
  "laboratory": FlaskConical,
  "petroleum-industry": Fuel,
  "plant-maintenance": Wrench,
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [desktopIndustriesOpen, setDesktopIndustriesOpen] = useState(false);
  const industriesRef = useRef<HTMLLIElement>(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [logo, setLogo] = useState<string>(logoUrl);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (industriesRef.current && !industriesRef.current.contains(event.target as Node)) {
        setDesktopIndustriesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const loadLogo = () => {
      try {
        const local = JSON.parse(localStorage.getItem("admin_site_settings") || "{}");
        if (local && local.site_logo) setLogo(local.site_logo);
      } catch {}

      fetch("/api/settings")
        .then((r) => r.json())
        .then((data) => {
          if (data && data.site_logo) setLogo(data.site_logo);
        })
        .catch(() => {});
    };

    loadLogo();
    window.addEventListener("storage", loadLogo);
    window.addEventListener("shylendra_settings_changed", loadLogo);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("storage", loadLogo);
      window.removeEventListener("shylendra_settings_changed", loadLogo);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-0 sm:px-5 lg:px-6 pt-0 sm:pt-3 pb-0 sm:pb-1">
      <div
        className={`relative mx-auto max-w-[1440px] rounded-none sm:rounded-2xl md:rounded-[1.75rem] bg-white/95 backdrop-blur-md transition-all duration-300 border-b sm:border border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] motion-safe:animate-[navIn_0.6s_ease-out_0.05s_both] ${
          scrolled ? "shadow-[0_12px_36px_rgba(6,26,48,0.14)] border-slate-300/80" : ""
        }`}
      >
        {/* Dual Branded Red & Blue Corner Accents (Clipped to Border) */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl md:rounded-[1.75rem] overflow-hidden">
          {/* Top-Left Red Corner Line & Glow */}
          <div className="absolute top-0 left-0 h-[3.5px] w-28 sm:w-44 bg-gradient-to-r from-[#E82027] via-[#E82027]/80 to-transparent" />
          <div className="absolute top-0 left-0 w-[3.5px] h-10 sm:h-14 bg-gradient-to-b from-[#E82027] to-transparent" />
          <div className="absolute top-0 left-0 h-16 w-32 bg-gradient-to-br from-[#E82027]/12 via-transparent to-transparent rounded-tl-2xl" />

          {/* Top-Right Blue Corner Line & Glow */}
          <div className="absolute top-0 right-0 h-[3.5px] w-28 sm:w-44 bg-gradient-to-l from-[#0050FF] via-[#0050FF]/80 to-transparent" />
          <div className="absolute top-0 right-0 w-[3.5px] h-10 sm:h-14 bg-gradient-to-b from-[#0050FF] to-transparent" />
          <div className="absolute top-0 right-0 h-16 w-32 bg-gradient-to-bl from-[#0050FF]/12 via-transparent to-transparent rounded-tr-2xl" />

          {/* Bottom Corner Subtle Accents */}
          <div className="absolute bottom-0 left-0 h-[2px] w-20 bg-gradient-to-r from-[#0050FF]/60 to-transparent" />
          <div className="absolute bottom-0 right-0 h-[2px] w-20 bg-gradient-to-l from-[#E82027]/60 to-transparent" />
        </div>

        <div className="flex h-[70px] lg:h-[78px] items-center justify-between gap-2 xl:gap-4 px-3 sm:px-5 lg:px-6">
        {/* Logo Lockup */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 sm:gap-3 transition-opacity hover:opacity-95"
          aria-label="Shylendra Electronics — Home"
        >
          <img
            src={logo}
            alt="Shylendra Electronics Logo"
            onError={(e) => {
              (e.target as HTMLImageElement).src = logoUrl;
            }}
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-10 sm:h-11 md:h-[48px] lg:h-[52px]" : "h-11 sm:h-12 md:h-[54px] lg:h-[58px]"
            }`}
          />
          <div className="flex flex-col justify-center leading-none">
            <span className="font-display text-[18px] sm:text-[20px] md:text-[22px] lg:text-[23px] xl:text-[25px] font-black tracking-tight text-[#E82027] whitespace-nowrap leading-[0.94]">
              SHYLENDRA
            </span>
            <span className="font-display text-[18px] sm:text-[20px] md:text-[22px] lg:text-[23px] xl:text-[25px] font-black tracking-tight text-[#E82027] whitespace-nowrap leading-[0.94]">
              ELECTRONICS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-w-0 flex-1 lg:block">
          <ul className="flex flex-nowrap items-center justify-center gap-0.5 xl:gap-2 whitespace-nowrap">
            {/* HOME */}
            <li>
              <Link
                to="/"
                activeOptions={{ exact: true }}
                className="relative px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 whitespace-nowrap inline-block"
                activeProps={{ className: "text-[#061A30] font-black after:opacity-100 after:scale-x-100" }}
                inactiveProps={{ className: "text-[#061A30]/75 font-bold hover:text-[#061A30] after:opacity-0 after:scale-x-0" }}
              >
                HOME
              </Link>
            </li>

            {/* ABOUT US */}
            <li>
              <Link
                to="/about"
                className="relative px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 whitespace-nowrap inline-block"
                activeProps={{ className: "text-[#061A30] font-black after:opacity-100 after:scale-x-100" }}
                inactiveProps={{ className: "text-[#061A30]/75 font-bold hover:text-[#061A30] after:opacity-0 after:scale-x-0" }}
              >
                ABOUT US
              </Link>
            </li>

            {/* INDUSTRIES MEGA-DROPDOWN */}
            <li
              ref={industriesRef}
              className="group relative"
              onMouseEnter={() => setDesktopIndustriesOpen(true)}
              onMouseLeave={() => setDesktopIndustriesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopIndustriesOpen((prev) => !prev)}
                className={`relative flex items-center gap-1 px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 cursor-pointer whitespace-nowrap ${
                  desktopIndustriesOpen
                    ? "text-[#061A30] font-black after:opacity-100 after:scale-x-100"
                    : "text-[#061A30]/75 hover:text-[#061A30] after:opacity-0 after:scale-x-0"
                }`}
                aria-expanded={desktopIndustriesOpen}
                aria-haspopup="true"
              >
                <span>INDUSTRIES</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition duration-200 text-slate-400 group-hover:text-[#061A30] shrink-0 ${
                    desktopIndustriesOpen ? "rotate-180 text-[#0050FF]" : "group-hover:rotate-180"
                  }`}
                />
              </button>

              {/* Mega-Menu Dropdown Panel */}
              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 w-[780px] xl:w-[820px] max-w-[95vw] pt-2 transition-all duration-200 z-50 whitespace-normal ${
                  desktopIndustriesOpen
                    ? "pointer-events-auto translate-y-0 opacity-100 visible"
                    : "pointer-events-none translate-y-2 opacity-0 invisible group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Industrial Solutions &amp; Sectors
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Select an Industry below
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Left Column (1-3): Power Sector, Railways & Metro, Laboratory */}
                    <div className="space-y-1.5 border-r border-slate-100 pr-3">
                      {/* 1. Power Sector */}
                      <Link
                        to="/industries/power-sector"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0050FF] group-hover/item:bg-[#0050FF] group-hover/item:text-white transition">
                          <Zap className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-[#0050FF] transition truncate">
                            Power Sector
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            Generation, Transmission &amp; Distribution testing tools
                          </p>
                        </div>
                      </Link>

                      {/* 2. Railways & Metro (2nd Order) */}
                      <Link
                        to="/industries/railways-metro"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#E82027] group-hover/item:bg-[#E82027] group-hover/item:text-white transition">
                          <TrainFront className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-[#E82027] transition truncate">
                            Railways &amp; Metro
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            Traction power, third-rail voltage detection &amp; RDSO relay testing
                          </p>
                        </div>
                      </Link>

                      {/* 3. Laboratory */}
                      <Link
                        to="/industries/laboratory"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 group-hover/item:bg-emerald-600 group-hover/item:text-white transition">
                          <FlaskConical className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-emerald-600 transition truncate">
                            Laboratory
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            DSO, Calibrators, High Precision Multimeters, BDV &amp; DGA
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Right Column (4-5 + Callout): Petroleum Industry, Plant Maintenance */}
                    <div className="pl-1 flex flex-col justify-between space-y-1.5">
                      {/* 4. Petroleum Industry */}
                      <Link
                        to="/industries/petroleum-refinery"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 group-hover/item:bg-amber-600 group-hover/item:text-white transition">
                          <Fuel className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-amber-600 transition truncate">
                            Petroleum Industry
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            ATEX intrinsically safe multimeters &amp; hazardous area testing
                          </p>
                        </div>
                      </Link>

                      {/* 5. Plant Maintenance */}
                      <Link
                        to="/industries/plant-maintenance"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 group-hover/item:bg-purple-600 group-hover/item:text-white transition">
                          <Wrench className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-purple-600 transition truncate">
                            Plant Maintenance
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            VAT absence testers, leakage clamps &amp; thermal imaging
                          </p>
                        </div>
                      </Link>

                      {/* 6. Special Solutions */}
                      <Link
                        to="/industries/special-solutions"
                        onClick={() => setDesktopIndustriesOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover/item:bg-indigo-600 group-hover/item:text-white transition">
                          <Sparkles className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[#061A30] group-hover/item:text-indigo-600 transition truncate">
                            Special Solutions
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                            ATEX Ex multimeters, HV testers up to 36 kV &amp; machine diagnostics
                          </p>
                        </div>
                      </Link>

                      {/* Quick Advisory Callout */}
                      <div className="mt-2 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#061A30] to-[#0A2E5C] px-3.5 py-2.5 text-white">
                        <div className="min-w-0 pr-2">
                          <span className="block text-[11.5px] font-bold text-[#00D4FF] truncate">Need specialized advice?</span>
                          <span className="text-[10px] text-slate-300 truncate block">Talk to our application engineering team</span>
                        </div>
                        <Link
                          to="/contact"
                          onClick={() => setDesktopIndustriesOpen(false)}
                          className="shrink-0 rounded-full bg-[#00D4FF] px-3 py-1 text-[10.5px] font-extrabold uppercase text-[#061A30] transition hover:bg-white"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* BRANDS */}
            <li>
              <Link
                to="/brands"
                className="relative px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 whitespace-nowrap inline-block"
                activeProps={{ className: "text-[#061A30] font-black after:opacity-100 after:scale-x-100" }}
                inactiveProps={{ className: "text-[#061A30]/75 font-bold hover:text-[#061A30] after:opacity-0 after:scale-x-0" }}
              >
                BRANDS
              </Link>
            </li>

            {/* CAREERS */}
            <li>
              <Link
                to="/careers"
                className="relative px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 whitespace-nowrap inline-block"
                activeProps={{ className: "text-[#061A30] font-black after:opacity-100 after:scale-x-100" }}
                inactiveProps={{ className: "text-[#061A30]/75 font-bold hover:text-[#061A30] after:opacity-0 after:scale-x-0" }}
              >
                CAREERS
              </Link>
            </li>

            {/* CONTACT US */}
            <li>
              <Link
                to="/contact"
                className="relative px-2 xl:px-3 py-3 text-[13.5px] xl:text-[15px] font-bold tracking-wide transition duration-150 after:absolute after:bottom-0 after:left-1.5 after:right-1.5 after:h-[2.5px] after:rounded-full after:bg-[#0050FF] after:transition-all after:duration-200 whitespace-nowrap inline-block"
                activeProps={{ className: "text-[#061A30] font-black after:opacity-100 after:scale-x-100" }}
                inactiveProps={{ className: "text-[#061A30]/75 font-bold hover:text-[#061A30] after:opacity-0 after:scale-x-0" }}
              >
                CONTACT US
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex-1 lg:hidden" />

        {/* Phone CTA button */}
        <a
          href="tel:+919845186114"
          className="flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full bg-[#061A30] hover:bg-[#0A2E5C] px-2.5 sm:px-3.5 xl:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm transition-all hover:shadow-md whitespace-nowrap"
          aria-label="Call +91 98451 86114"
        >
          <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current shrink-0" />
          <span>+91 98451 86114</span>
        </a>

        {/* Mobile menu button */}
        <button
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-slate-200 text-[#061A30] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer with expandable Accordions */}
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden max-h-[80vh] overflow-y-auto">
          <ul className="divide-y divide-slate-100 px-4 py-2">
            <li>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-bold text-[#061A30]"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-bold text-[#061A30]"
              >
                About Us
              </Link>
            </li>

            {/* Expandable Industries Accordion */}
            <li className="py-1">
              <button
                onClick={() =>
                  setMobileExpandedSection((s) => (s === "industries" ? null : "industries"))
                }
                className="flex w-full items-center justify-between py-2 text-sm font-bold text-[#061A30]"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#0050FF]" />
                  Industries
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition duration-200 ${
                    mobileExpandedSection === "industries" ? "rotate-180 text-[#0050FF]" : ""
                  }`}
                />
              </button>

              {mobileExpandedSection === "industries" && (
                <ul className="my-1 space-y-1 rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                  <li>
                    <Link
                      to="/industries/power-sector"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <Zap className="h-3.5 w-3.5 text-[#0050FF]" />
                      Power Sector
                    </Link>
                  </li>

                  <li className="border-t border-slate-200/60 pt-1">
                    <Link
                      to="/industries/railways-metro"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <TrainFront className="h-3.5 w-3.5 text-[#0050FF]" />
                      Railways
                    </Link>
                  </li>

                  <li className="border-t border-slate-200/60 pt-1">
                    <Link
                      to="/industries/laboratory"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <FlaskConical className="h-3.5 w-3.5 text-emerald-600" />
                      Laboratory
                    </Link>
                  </li>

                  <li className="border-t border-slate-200/60 pt-1">
                    <Link
                      to="/industries/petroleum-refinery"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <Fuel className="h-3.5 w-3.5 text-amber-600" />
                      Petroleum Industry
                    </Link>
                  </li>

                  <li className="border-t border-slate-200/60 pt-1">
                    <Link
                      to="/industries/plant-maintenance"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <Wrench className="h-3.5 w-3.5 text-purple-600" />
                      Plant Maintenance
                    </Link>
                  </li>

                  <li className="border-t border-slate-200/60 pt-1">
                    <Link
                      to="/industries/special-solutions"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#0050FF]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                      Special Solutions
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/brands"
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-bold text-[#061A30]"
              >
                Brands
              </Link>
            </li>

            <li>
              <Link
                to="/careers"
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-bold text-[#061A30]"
              >
                Careers
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-bold text-[#061A30]"
              >
                Contact Us
              </Link>
            </li>

            <li className="pt-3 pb-2">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#E31E24] px-4 py-3 text-sm font-bold text-white shadow-md shadow-red-500/20"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      )}
      </div>
    </header>
  );
}
