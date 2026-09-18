import React, { useEffect, useRef, useState, useMemo } from "react";
import { Users, Briefcase, Award, UserRound, Sparkles, TrendingUp, ShieldCheck, Zap } from "lucide-react";

function AnimatedCounter({ to, duration = 1800 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  const started = useRef(false);

  useEffect(() => {
    setValue(0);
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(to);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          io.disconnect();

          const startTime = performance.now();
          let raf: number;

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(to * eased));
            if (progress < 1) raf = requestAnimationFrame(tick);
          };

          raf = requestAnimationFrame(tick);
          return () => cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}

export function HighlightsSection() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data === "object") setSettings(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const stats = useMemo(() => [
    {
      value: parseInt(settings.stat_1_value || "500", 10),
      suffix: settings.stat_1_suffix ?? "+",
      label: settings.stat_1_label || "Satisfied Customers",
      tag: "Pan-India Trust",
      desc: "Top power utilities, railways & industrial enterprises",
      Icon: Users,
      accentColor: "#0050FF",
      accentBg: "from-blue-600 to-indigo-700",
      pillBg: "bg-blue-50 text-blue-700 border-blue-200/60",
      glowColor: "group-hover:shadow-[0_20px_40px_-15px_rgba(0,80,255,0.25)]",
    },
    {
      value: parseInt(settings.stat_2_value || "350", 10),
      suffix: settings.stat_2_suffix ?? "+",
      label: settings.stat_2_label || "Projects Completed",
      tag: "100% Verified",
      desc: "Turnkey testing labs, substations & diagnostic rigs",
      Icon: Briefcase,
      accentColor: "#F1A80A",
      accentBg: "from-amber-500 to-orange-600",
      pillBg: "bg-amber-50 text-amber-800 border-amber-200/60",
      glowColor: "group-hover:shadow-[0_20px_40px_-15px_rgba(241,168,10,0.25)]",
    },
    {
      value: parseInt(settings.stat_3_value || "25", 10),
      suffix: settings.stat_3_suffix ?? "+",
      label: settings.stat_3_label || "Years of Experience",
      tag: "Since 1995",
      desc: "ISO 9001:2015 certified industrial testing leader",
      Icon: Award,
      accentColor: "#E82027",
      accentBg: "from-red-600 to-rose-700",
      pillBg: "bg-red-50 text-red-700 border-red-200/60",
      glowColor: "group-hover:shadow-[0_20px_40px_-15px_rgba(232,32,39,0.25)]",
    },
    {
      value: parseInt(settings.stat_4_value || "200", 10),
      suffix: settings.stat_4_suffix ?? "+",
      label: settings.stat_4_label || "Support & Field Experts",
      tag: "24×7 Active",
      desc: "Dedicated engineers, calibration lab & field crew",
      Icon: UserRound,
      accentColor: "#059669",
      accentBg: "from-emerald-500 to-teal-600",
      pillBg: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
      glowColor: "group-hover:shadow-[0_20px_40px_-15px_rgba(5,150,105,0.25)]",
    },
  ], [settings]);

  if (settings.show_highlights_section === "false") return null;

  const title = "SE Success in Numbers";

  return (
    <section aria-label="Shylendra Electronics highlights" className="relative py-8 sm:py-16 lg:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white overflow-hidden">
      {/* Subtle Background Circuit Mesh */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0050FF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.035]" />

      <div className="container-page relative z-10">
        {/* Eyebrow Badge */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#061A30] shadow-xs backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E82027] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E82027]"></span>
            </span>
            <span>Proven Track Record</span>
          </span>
        </div>

        {/* Section Heading */}
        <div className="mt-2.5 sm:mt-4 text-center max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-[#061A30] leading-tight">
            {title.includes("Success") ? (
              <>
                <span className="text-[#E82027]">{title.split("Success")[0]}</span>
                <span className="bg-gradient-to-r from-[#061A30] via-[#0050FF] to-[#061A30] bg-clip-text text-transparent">Success</span>
                <span className="text-[#061A30]">{title.split("Success")[1]}</span>
              </>
            ) : (
              title
            )}
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-slate-600 font-medium max-w-2xl mx-auto">
            Delivering precision test, measurement &amp; calibration excellence to leading industrial and power sectors across India.
          </p>
        </div>

        {/* 2x2 Grid on Mobile & 4-Column on Desktop */}
        <div className="mt-6 sm:mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 max-w-7xl mx-auto">
          {stats.map((stat, i) => {
            const Icon = stat.Icon;
            return (
              <div
                key={`${stat.label}-${i}`}
                className={`group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-3.5 xs:p-4.5 sm:p-6 md:p-7 transition-all duration-300 hover:-translate-y-1.5 sm:hover:-translate-y-2.5 shadow-[0_4px_20px_rgba(6,26,48,0.05)] ${stat.glowColor} overflow-hidden`}
              >
                {/* Top Subtle Hover Accent Bar */}
                <div
                  className="absolute top-0 inset-x-0 h-1 sm:h-1.5 opacity-80 group-hover:h-1.5 sm:group-hover:h-2 transition-all duration-300"
                  style={{ backgroundColor: stat.accentColor }}
                />

                {/* Subtle Background Glow Bubble */}
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20"
                  style={{ backgroundColor: stat.accentColor }}
                />

                <div>
                  {/* Top Row: Icon + Mini Tag */}
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                    <div
                      className={`flex h-9 w-9 xs:h-10 xs:w-10 sm:h-12 sm:w-12 md:h-13 md:w-13 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br ${stat.accentBg} text-white shadow-xs sm:shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shrink-0`}
                    >
                      <Icon className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 stroke-[2]" />
                    </div>

                    <span className={`inline-flex items-center rounded-full border px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[8.5px] xs:text-[9.5px] sm:text-[10.5px] font-extrabold uppercase tracking-wide truncate max-w-[78px] xs:max-w-[95px] sm:max-w-none ${stat.pillBg}`}>
                      {stat.tag}
                    </span>
                  </div>

                  {/* Big Bold Animated Number */}
                  <div className="mt-3.5 sm:mt-5 md:mt-6 font-display text-[26px] xs:text-[30px] sm:text-[38px] md:text-[44px] lg:text-[46px] font-black text-[#061A30] leading-none tracking-tight flex items-baseline">
                    <AnimatedCounter to={stat.value} />
                    <span style={{ color: stat.accentColor }} className="ml-0.5">{stat.suffix}</span>
                  </div>

                  {/* Stat Title */}
                  <h3 className="mt-1.5 sm:mt-2 text-[12.5px] xs:text-[13.5px] sm:text-base font-extrabold text-[#061A30] tracking-tight leading-snug group-hover:text-[#0050FF] transition-colors line-clamp-2">
                    {stat.label}
                  </h3>

                  {/* Description */}
                  <p className="mt-1 sm:mt-2 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed text-slate-500 font-medium line-clamp-2">
                    {stat.desc}
                  </p>
                </div>

                {/* Bottom Decorative Indicator Bar */}
                <div className="mt-3 sm:mt-5 md:mt-6 pt-2.5 sm:pt-4 border-t border-slate-100/90 flex items-center justify-between text-[9px] xs:text-[10px] sm:text-[11px] font-bold text-slate-400">
                  <span>Milestone</span>
                  <span className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-slate-100 overflow-hidden">
                    <span
                      className="block h-full w-full rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: stat.accentColor }}
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
