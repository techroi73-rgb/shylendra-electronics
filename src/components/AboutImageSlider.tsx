import { Award } from "lucide-react";
import dspImage from "../assets/product-dsp-volt-tester.png";

const ABOUT_SLIDES = [
  {
    src: "/assets/about-slider/about-image-1.png",
    alt: "ISA DRTS 64 Relay Test Set",
    name: "ISA DRTS 64",
  },
  {
    src: "/assets/about-slider/about-image-2.png",
    alt: "ISA TDX 5000 Tan Delta Test Set",
    name: "ISA TDX 5000",
  },
  {
    src: "/assets/about-slider/about-image-3.png",
    alt: "Chauvin Arnoux C.A 6133 Multifunction Installation Tester",
    name: "Chauvin Arnoux C.A 6133",
  },
  {
    src: "/assets/about-slider/about-image-4.png",
    alt: "Chauvin Arnoux C.A 6549 Megohmmeter",
    name: "Chauvin Arnoux C.A 6549",
  },
  {
    src: dspImage,
    alt: "Tietzsch DSP-4 High-Voltage Tester",
    name: "Tietzsch DSP-4",
  },
];

export function AboutImageSlider() {
  const loop = [...ABOUT_SLIDES, ...ABOUT_SLIDES];

  return (
    <div className="relative w-full min-w-0 max-w-full overflow-hidden">
      {/* Outer Card Container */}
      <div className="group relative h-[180px] xs:h-[210px] sm:h-[260px] md:h-[320px] w-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/50 shadow-lg sm:shadow-xl transition-all duration-300 hover:shadow-2xl flex items-center">
        
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#0050FF]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-[#E82027]/10 blur-3xl" />

        {/* Left & Right Soft Fade Gradient for seamless edge blend */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-12 bg-gradient-to-r from-white via-white/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-12 bg-gradient-to-l from-white via-white/80 to-transparent" />

        <style>{`
          @keyframes aboutContinuousSlide {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
          .about-continuous-track {
            animation: aboutContinuousSlide 20s linear infinite;
            will-change: transform;
          }
          .group:hover .about-continuous-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .about-continuous-track {
              animation: none;
            }
          }
        `}</style>

        {/* Continuous sliding track */}
        <div className="about-continuous-track flex h-full items-center w-max">
          {loop.map((slide, i) => (
            <div
              key={i}
              className="relative flex h-full w-[170px] xs:w-[200px] sm:w-[260px] md:w-[320px] lg:w-[360px] shrink-0 items-center justify-center p-3.5 xs:p-4 sm:p-6 md:p-8"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={i < 2 ? "eager" : "lazy"}
                className="max-h-[85%] max-w-[88%] object-contain drop-shadow-[0_8px_16px_rgba(6,26,48,0.12)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ISO 9001:2015 Badge */}
      <div className="absolute -bottom-6 -left-6 z-20 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:flex md:items-center md:gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#061A30] text-[#F1A80A] shadow-sm">
          <Award className="h-6 w-6" />
        </div>
        <div>
          <p className="font-display text-sm font-extrabold text-[#061A30]">ISO 9001:2015</p>
          <p className="text-xs text-slate-500 font-medium">Certified quality systems</p>
        </div>
      </div>
    </div>
  );
}
