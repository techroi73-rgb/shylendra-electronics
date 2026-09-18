import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export type IndustryType =
  | "generating-plant"
  | "transmission-segment"
  | "distribution"
  | "metro-railways"
  | "railway-application"
  | "petroleum-refinery"
  | "plant-maintenance"
  | "laboratory-equipment"
  | "default";

export type AnimatedIndustryBannerProps = {
  label: string;
  heading: string;
  description?: string;
  ctaText?: string;
  ctaTargetId?: string;
  bannerImage: string;
  industryType?: IndustryType;
  accentShape?: boolean;
  className?: string;
};

export function AnimatedIndustryBanner({
  label,
  heading,
  description,
  ctaText,
  ctaTargetId,
  bannerImage,
  industryType = "default",
  accentShape = true,
  className = "",
}: AnimatedIndustryBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax State (Desktop only)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = bannerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const moveX = ((e.clientX - centerX) / (rect.width / 2)) * 8; // max 8px
    const moveY = ((e.clientY - centerY) / (rect.height / 2)) * 6; // max 6px
    setMousePos({ x: moveX, y: moveY });
  };

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: 0, y: 0 });
  };

  // Background Motion Variants per Industry
  const getBackgroundMotionClass = () => {
    if (prefersReducedMotion) return "";
    switch (industryType) {
      case "generating-plant":
        return "animate-industrial-pan";
      case "transmission-segment":
        return "animate-transmission-diagonal";
      case "distribution":
        return "animate-horizontal-flow";
      case "metro-railways":
        return "animate-metro-forward";
      case "railway-application":
        return "animate-railway-track";
      case "petroleum-refinery":
        return "animate-refinery-zoom";
      case "plant-maintenance":
        return "animate-maintenance-parallax";
      case "laboratory-equipment":
        return "animate-refinery-zoom";
      default:
        return "animate-refinery-zoom";
    }
  };

  // Letter array for label stagger reveal
  const labelLetters = label.split("");

  return (
    <motion.div
      ref={bannerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={
        prefersReducedMotion
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 24, scale: 0.98 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative min-h-[300px] sm:min-h-[280px] md:min-h-[340px] lg:min-h-[380px] w-full overflow-hidden rounded-2xl md:rounded-3xl shadow-xl border border-slate-200/50 bg-[#061A30] ${className}`}
    >
      {/* LAYER 1: Background Image with Continuous Motion & Parallax */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          transform: isHovered
            ? `translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px, 0)`
            : "translate3d(0, 0, 0)",
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
      >
        <img
          src={bannerImage}
          alt={`${heading} banner background`}
          className={`h-full w-full object-cover object-center scale-105 ${getBackgroundMotionClass()}`}
          loading="eager"
          decoding="async"
        />

        {/* Light Sweep Effect */}
        {!prefersReducedMotion && (
          <div className="absolute inset-0 pointer-events-none animate-banner-light-sweep" />
        )}
      </div>

      {/* LAYER 2: Polygon Navy Overlay & Gradient */}
      <div
        className="absolute inset-y-0 left-0 w-[70%] sm:w-[60%] md:w-[52%] bg-[#061A30]/90 z-10 transition-transform duration-500 ease-out"
        style={{
          clipPath: "polygon(0 0, 100% 0, 84% 100%, 0 100%)",
          transform: isHovered
            ? `translate3d(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px, 0)`
            : "translate3d(0, 0, 0)",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061A30]/95 via-[#06265A]/80 to-transparent z-10 md:w-3/4" />

      {/* LAYER 3: Technical Grid & Circuit Overlay */}
      <div
        className="absolute inset-0 opacity-[0.09] pointer-events-none z-15 mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          transform: isHovered
            ? `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`
            : "translate3d(0, 0, 0)",
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
        aria-hidden="true"
      />

      {/* Energy Flow / Signal Line SVG Overlay */}
      {!prefersReducedMotion && (
        <svg
          className="absolute inset-0 h-full w-full pointer-events-none z-18 opacity-25"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M -50 180 Q 200 150, 450 220 T 950 180"
            fill="none"
            stroke="#E30620"
            strokeWidth="1.5"
            strokeDasharray="12 12"
            className="animate-energy-flow-dash"
          />
        </svg>
      )}

      {/* LAYER 4: Red Accent Geometric Shape */}
      {accentShape && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, rotate: -18, scale: 0.8 }}
          whileInView={{ opacity: 1, rotate: -14, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="absolute -bottom-7 -left-7 h-28 w-44 rotate-[-14deg] bg-[#E30620]/90 shadow-xl z-20 animate-red-shape-float pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Technical Data Nodes (6 small glowing nodes) */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none z-22 hidden sm:block">
          <span className="absolute top-[20%] left-[30%] h-1.5 w-1.5 rounded-full bg-white/70 animate-node-pulse" />
          <span className="absolute top-[65%] left-[45%] h-1.5 w-1.5 rounded-full bg-[#E30620]/80 animate-node-pulse-delay-1" />
          <span className="absolute top-[35%] left-[15%] h-1 w-1 rounded-full bg-white/60 animate-node-pulse-delay-2" />
        </div>
      )}

      {/* LAYER 5: Text Content & Controls */}
      <div
        className="relative z-30 flex h-full min-h-[300px] sm:min-h-[280px] md:min-h-[340px] lg:min-h-[380px] flex-col justify-center px-6 py-8 sm:px-10 md:px-14 lg:px-16 max-w-2xl text-white"
        style={{
          transform: isHovered
            ? `translate3d(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px, 0)`
            : "translate3d(0, 0, 0)",
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
      >
        {/* Small Label with Letter-Stagger Reveal & Spacing Breathing */}
        <div className="mb-2 flex items-center overflow-hidden">
          <motion.p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-white/90 animate-label-breathing">
            {labelLetters.map((char, index) => (
              <motion.span
                key={index}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: prefersReducedMotion ? 0 : 0.1 + index * 0.02,
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.p>
        </div>

        {/* Main Heading Reveal Upward */}
        <div className="overflow-hidden py-1">
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-[50px] drop-shadow-md"
          >
            {heading}
          </motion.h2>
        </div>

        {/* Red Underline Animation with Light Sweep */}
        <div className="relative mt-3 h-1 w-20 overflow-hidden rounded-full bg-[#E30620] md:w-24">
          {!prefersReducedMotion && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-underline-sweep" />
          )}
        </div>

        {/* Supporting Copy */}
        {description && (
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-4 text-xs leading-relaxed text-slate-200 sm:text-sm md:text-base max-w-xl"
          >
            {description}
          </motion.p>
        )}

        {/* Optional CTA Button */}
        {ctaText && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-6"
          >
            <button
              type="button"
              onClick={() => {
                if (ctaTargetId) {
                  const targetEl = document.getElementById(ctaTargetId);
                  if (targetEl) {
                    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E30620] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#b50016] hover:shadow-lg sm:text-sm cursor-pointer"
            >
              {ctaText}
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
