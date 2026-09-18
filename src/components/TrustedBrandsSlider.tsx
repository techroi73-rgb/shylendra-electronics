import { useEffect, useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { Globe2 } from "lucide-react";

const DEFAULT_BRANDS = [
  {
    name: "Tietzsch",
    origin: "GLOBAL",
    tag: "Authorized Partner",
    src: "/assets/brands/tietzsch-logo.png",
    alt: "Tietzsch logo",
  },
  {
    name: "Chauvin Arnoux",
    origin: "GLOBAL",
    tag: "Authorized Partner",
    src: "/assets/brands/chauvin-arnoux-new.png",
    alt: "Chauvin Arnoux logo",
  },
  {
    name: "Doble",
    origin: "GLOBAL",
    tag: "Authorized Partner",
    src: "/assets/brands/doble.svg",
    alt: "Doble logo",
  },
];

export function TrustedBrandsSlider() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [liveBrands, setLiveBrands] = useState<any[]>(DEFAULT_BRANDS);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data === "object") setSettings(data);
      })
      .catch((err) => console.error(err));

    fetch("/api/brands")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          // Normalize to preserve exact consistent structure
          const normalized = data.map((b) => {
            let logoSrc = b.logo || "/assets/brands/chauvin-arnoux-new.png";
            if (b.name?.toLowerCase().includes("doble")) {
              logoSrc = "/assets/brands/doble.svg";
            }
            return {
              name: b.name,
              origin: (b.origin || "GLOBAL").toUpperCase(),
              tag: b.tag || "Authorized Partner",
              src: logoSrc,
              alt: `${b.name} logo`,
            };
          });
          setLiveBrands(normalized);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const displayBrands = useMemo(() => {
    if (liveBrands.length > 0) {
      return liveBrands;
    }
    return DEFAULT_BRANDS;
  }, [liveBrands]);

  if (settings.show_brands_section === "false") {
    return null;
  }

  const eyebrow = settings.brands_section_eyebrow || "OUR TRUSTED BRANDS";
  const title = settings.brands_section_title || "Authorized global partners and technology leaders.";

  const renderGroup = (keyPrefix: string) => (
    <div className="flex flex-nowrap shrink-0 items-center gap-5 pr-5 md:gap-6 md:pr-6" aria-hidden={keyPrefix !== "a"}>
      {displayBrands.map((b, i) => (
        <Link
          key={`${keyPrefix}-${b.name}-${i}`}
          to="/brands"
          className="group relative flex h-[155px] w-[210px] shrink-0 flex-col items-center justify-between rounded-2xl md:rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(6,29,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0050FF]/40 hover:shadow-[0_16px_36px_rgba(0,80,255,0.14)] md:h-[185px] md:w-[260px] md:p-5 overflow-hidden"
        >
          {/* Top Subtle Corner Accent Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E82027] to-[#0050FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Pill with Origin & Status */}
          <div className="flex w-full items-center justify-between">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9.5px] font-black uppercase tracking-wider text-slate-600">
              {b.origin}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0050FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0050FF]" />
              {b.tag}
            </span>
          </div>

          {/* Brand Logo Container */}
          <div className="flex flex-1 items-center justify-center py-2 w-full">
            <img
              src={b.src}
              alt={b.alt}
              loading="eager"
              decoding="async"
              className="max-h-[60px] md:max-h-[75px] max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-xs"
            />
          </div>

          {/* Bottom Brand Name */}
          <div className="w-full text-center border-t border-slate-100 pt-2">
            <span className="text-[12px] md:text-[13px] font-black text-[#061A30] tracking-tight group-hover:text-[#0050FF] transition-colors line-clamp-1">
              {b.name}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden border-y border-blue-100/80 bg-gradient-to-b from-[#EBF3FF] via-[#F3F8FF] to-white py-8 sm:py-14 md:py-20">
      {/* Blue and White Ambient Tech Mesh & Glowing Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Blue Radial Top Glow */}
        <div className="absolute left-1/2 -top-24 -translate-x-1/2 h-96 w-[600px] rounded-full bg-gradient-to-b from-[#0050FF]/15 via-[#00D4FF]/10 to-transparent blur-3xl" />
        <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[#0050FF]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#00D4FF]/12 blur-3xl" />
        {/* Subtle Blue Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(#0050FF 1.5px, transparent 1.5px)`,
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="container-page relative z-10 text-center">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0050FF] shadow-xs backdrop-blur-sm">
          <Globe2 className="h-3.5 w-3.5 text-[#0050FF]" />
          <span>{eyebrow}</span>
        </div>

        {/* Section Heading */}
        <h2 className="mx-auto mt-2.5 sm:mt-4 max-w-3xl font-display text-xl xs:text-2xl sm:text-3xl lg:text-[38px] font-black leading-tight text-[#061A30] tracking-tight">
          {title}
        </h2>
      </div>

      {/* Marquee Slider Track */}
      <div className="relative z-10 mt-6 sm:mt-10 w-full overflow-hidden">
        <div className="animate-brand-marquee flex flex-nowrap items-center w-max hover:[animation-play-state:paused]">
          {renderGroup("a")}
          {renderGroup("b")}
          {renderGroup("c")}
          {renderGroup("d")}
        </div>
        {/* Gradient Fade Edges matching the blue-and-white background */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#EBF3FF] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#EBF3FF] to-transparent" />
      </div>
    </section>
  );
}
