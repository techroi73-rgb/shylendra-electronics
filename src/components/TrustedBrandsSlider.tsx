const TRUSTED_BRANDS = [
  { name: "Tietzsch", src: "/assets/brands/tietzsch-logo.png", alt: "Tietzsch logo" },
  { name: "Motwane", src: "/assets/brands/motwane-logo.png", alt: "Motwane logo" },
  { name: "Chauvin Arnoux", src: "/assets/brands/chauvin-arnoux-new.png", alt: "Chauvin Arnoux logo" },
  { name: "Doble", src: "/assets/brands/doble.png", alt: "Doble logo" },
];

export function TrustedBrandsSlider() {
  const renderGroup = (keyPrefix: string) => (
    <div className="flex flex-nowrap shrink-0 items-center gap-5 pr-5 md:gap-6 md:pr-6" aria-hidden={keyPrefix === "b" || keyPrefix === "d"}>
      {TRUSTED_BRANDS.map((b, i) => (
        <div
          key={`${keyPrefix}-${b.name}-${i}`}
          className="group flex h-[120px] w-[180px] shrink-0 items-center justify-center rounded-[18px] border border-[#E7EBF1] bg-white p-4 shadow-[0_6px_18px_rgba(7,29,73,0.06)] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(7,29,73,0.12)] md:h-[160px] md:w-[260px]"
        >
          <img
            src={b.src}
            alt={b.alt}
            loading="eager"
            decoding="async"
            className="max-h-[68%] max-w-[78%] object-contain"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden border-y border-[#EEF1F6] bg-white py-11 md:py-[65px]">
      <div className="container-page text-center">
        <div className="inline-flex flex-col items-center">
          <span className="text-[13px] font-bold uppercase tracking-[0.32em] text-[#E51B23] md:text-[14px]">
            Our Authorized Global Partners
          </span>
          <span className="mt-2 h-[3px] w-12 rounded-full bg-[#E51B23]" />
        </div>
        <h2 className="mx-auto mt-4 max-w-4xl font-display text-[26px] font-bold leading-[1.2] text-[#071D49] md:text-[36px] lg:text-[40px]">
          Trusted brands & technology leaders we partner with.
        </h2>
      </div>

      <div className="relative mt-9 w-full overflow-hidden">
        <div className="animate-brand-marquee flex flex-nowrap items-center w-max">
          {renderGroup("a")}
          {renderGroup("b")}
          {renderGroup("c")}
          {renderGroup("d")}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28" />
      </div>
    </section>
  );
}
