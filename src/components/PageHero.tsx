import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import heroBannerImg from "../assets/hero-banner.png";

type Crumb = { label: string; to?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  bgImage = heroBannerImg,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  bgImage?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#041938] py-16 text-white md:py-24">
      {/* Background Industrial Image */}
      <img
        src={bgImage}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        loading="eager"
        decoding="async"
      />
      {/* Translucent Dark Blue Overlay for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#041938]/70 via-[#062653]/50 to-[#041938]/80" />
      <div className="absolute inset-0 bg-black/20" />

      <div className="container-page relative z-10 text-center">
        {eyebrow && (
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.3em] text-[#E82027] drop-shadow-md md:text-[13px]">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto max-w-4xl font-display text-3xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] md:text-5xl lg:text-6xl">
          {title}
        </h1>

        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mt-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] md:text-sm">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.to ? (
                  <Link to={c.to} className="transition hover:text-[#E82027]">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-[#E82027]">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span className="text-white/70 font-normal">&gt;</span>}
              </span>
            ))}
          </nav>
        )}

        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] md:text-base">
            {description}
          </p>
        )}
        {children && <div className="mt-6 flex justify-center">{children}</div>}
      </div>
    </section>
  );
}
