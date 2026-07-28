import { Award } from "lucide-react";

const ABOUT_SLIDES = [
  { src: "/assets/about-slider/about-image-1.png", alt: "Shylendra Electronics engineers with testing equipment" },
  { src: "/assets/about-slider/about-image-2.png", alt: "Precision testing instruments in operation" },
  { src: "/assets/about-slider/about-image-3.png", alt: "Industrial calibration and inspection workflow" },
  { src: "/assets/about-slider/about-image-4.png", alt: "On-site electrical testing and measurement" },
];

export function AboutImageSlider() {
  const loop = [...ABOUT_SLIDES, ...ABOUT_SLIDES];
  return (
    <div className="relative w-full">
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-white shadow-elegant md:aspect-[5/4]">
        <style>{`
          @keyframes aboutMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .about-marquee-track {
            animation: aboutMarquee 20s linear infinite;
            will-change: transform;
          }
          .group:hover .about-marquee-track { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) {
            .about-marquee-track { animation: none; }
          }
        `}</style>
        <div className="about-marquee-track flex h-full w-[800%]">
          {loop.map((s, i) => (
            <img
              key={i}
              src={s.src}
              alt={s.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-full w-[12.5%] flex-shrink-0 object-contain object-center p-4"
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 z-20 hidden rounded-2xl border border-border bg-white p-4 shadow-elegant md:flex md:items-center md:gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-navy-deep">
          <Award className="h-6 w-6" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-navy-deep">ISO 9001:2015</p>
          <p className="text-xs text-muted-foreground">Certified quality systems</p>
        </div>
      </div>
    </div>
  );
}
