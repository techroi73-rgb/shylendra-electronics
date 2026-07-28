import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedIndustryBanner } from "./AnimatedIndustryBanner";
import { products } from "../data/products";

import bannerAsset from "../assets/railway-sector-banner.jpg";
import metroRailwaysBanner from "../assets/hero-railways-metro.png";

/* ─────────────────────────────────────────────
   Constants
───────────────────────────────────────────── */
const NAVBAR_OFFSET = 88; // px — matches fixed navbar height

/* ─────────────────────────────────────────────
   Filtered product sets
───────────────────────────────────────────── */
const normalise = (v?: string) =>
  (v ?? "").toLowerCase().replace(/[\s_]+/g, "-");

const metroProducts = products.filter(
  (p) => normalise(p.railwayCategory) === "metro-railways",
);
const railwayAppProducts = products.filter(
  (p) => normalise(p.railwayCategory) === "railway-application",
);

/* ─────────────────────────────────────────────
   Helper — smooth-scroll with navbar offset
───────────────────────────────────────────── */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
  window.scrollTo({ top: y, behavior: "smooth" });
}

/* ─────────────────────────────────────────────
   Main export
───────────────────────────────────────────── */
export function RailwaySectorSection({ isHomePage = false }: { isHomePage?: boolean }) {
  const [activeNav, setActiveNav] = useState<"metro-railways" | "railway-application">(
    "metro-railways",
  );

  /* IntersectionObserver — update active nav while scrolling */
  useEffect(() => {
    const sections = [
      document.getElementById("metro-railways"),
      document.getElementById("railway-application"),
    ].filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id as "metro-railways" | "railway-application");
          }
        });
      },
      { rootMargin: `-${NAVBAR_OFFSET}px 0px -55% 0px`, threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="rss-root" style={{ background: "#fff" }}>

      {/* ══ MAIN RAILWAYS BANNER (preserved exactly) ══ */}
      <section style={{ background: "#F7F9FC", padding: "2rem 0 0" }}>
        <div className="container-page">
          <div
            style={{
              position: "relative",
              height: "clamp(220px, 30vw, 370px)",
              width: "100%",
              overflow: "hidden",
              borderRadius: "1.5rem",
              boxShadow: "0 20px 50px -20px rgba(6,26,48,0.35)",
            }}
          >
            <img
              src={bannerAsset}
              alt="Railway Sector — modern metro train on electrified railway tracks"
              style={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
                objectPosition: "right center",
              }}
              loading="eager"
            />
            {/* Navy diagonal overlay */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0 auto 0 0",
                width: "62%",
                background: "rgba(7,29,73,0.85)",
                clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)",
              }}
            />
            {/* Text */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  paddingLeft: "clamp(24px, 4vw, 64px)",
                  maxWidth: "55%",
                }}
              >
                <p
                  style={{
                    fontSize: "clamp(9px, 1vw, 12px)",
                    fontWeight: 700,
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.85)",
                    margin: 0,
                  }}
                >
                  RAILWAY SECTOR
                </p>
                <h2
                  style={{
                    marginTop: "0.5rem",
                    fontFamily: "var(--font-display, Manrope, sans-serif)",
                    fontSize: "clamp(2rem, 6vw, 5rem)",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    color: "#fff",
                    margin: "0.5rem 0 0",
                  }}
                >
                  Railways
                </h2>
                <div
                  style={{
                    marginTop: "0.75rem",
                    height: 4,
                    width: "clamp(48px, 5vw, 80px)",
                    borderRadius: 9999,
                    background: "#E82027",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CATEGORY NAVIGATION ══ */}
      <section style={{ background: "#F7F9FC", padding: "1.5rem 0 0" }}>
        <div className="container-page">
          <div
            role="tablist"
            aria-label="Railway sector categories"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.75rem",
            }}
            className="rss-nav-grid"
          >
            {(
              [
                { id: "metro-railways", label: "Metro Railways" },
                { id: "railway-application", label: "Railway Application" },
              ] as const
            ).map((cat) => {
              const isActive = activeNav === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveNav(cat.id);
                    scrollToSection(cat.id);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    height: 64,
                    padding: "0 22px",
                    borderRadius: 14,
                    border: `1.5px solid ${isActive ? "#E82027" : "#DCE4EE"}`,
                    background: isActive ? "#FDEBEC" : "#fff",
                    boxShadow: isActive
                      ? "0 4px 16px -4px rgba(232,32,39,0.18)"
                      : "0 1px 4px rgba(6,26,48,0.06)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.25s ease",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = "2px solid #E82027";
                    e.currentTarget.style.outlineOffset = "2px";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.outline = "none";
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = "#E82027";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }
                    const arrow = e.currentTarget.querySelector<HTMLElement>(".rss-nav-arrow");
                    if (arrow) arrow.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = "#DCE4EE";
                      e.currentTarget.style.transform = "none";
                    }
                    const arrow = e.currentTarget.querySelector<HTMLElement>(".rss-nav-arrow");
                    if (arrow) arrow.style.transform = "none";
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        flexShrink: 0,
                        background: isActive ? "#E82027" : "#DCE4EE",
                        transition: "background 0.25s",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-display, Manrope, sans-serif)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: isActive ? "#E82027" : "#062653",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {cat.label}
                    </span>
                  </span>
                  <ArrowRight
                    className="rss-nav-arrow"
                    style={{
                      width: 16,
                      height: 16,
                      flexShrink: 0,
                      color: isActive ? "#E82027" : "#94a3b8",
                      transition: "transform 0.25s, color 0.25s",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ SECTION 1 — METRO RAILWAYS ══ */}
      <section
        id="metro-railways"
        style={{
          background: "#ffffff",
          padding: "2.5rem 0 3rem",
          scrollMarginTop: `${NAVBAR_OFFSET}px`,
        }}
      >
        <div className="container-page">
          {/* Banner */}
          <AnimatedIndustryBanner
            label="RAILWAY SECTOR"
            heading="Metro Railways"
            description="Specialized testing, measurement and safety solutions for metro, urban rail and third-rail applications."
            ctaText="Explore Metro Railway Products"
            ctaTargetId="metro-railways-products"
            bannerImage={metroRailwaysBanner}
            industryType="metro-railways"
          />

          {/* Intro text below Metro Railways banner */}
          <p style={{ marginTop: "1.5rem", fontSize: 15, lineHeight: 1.75, color: "#374151", maxWidth: "80rem" }}>
            Metro Railways, the electrical system design should be made in such a way that it should provide a safe, reliable &amp; stable power and efficient performance of the electrical system. For metro railways, we provide enhanced voltage detection tools to detect electrical potential (voltage) between the third rail and ground on high voltage electrified transit systems.
          </p>

          {/* Product heading */}
          <div
            id="metro-railways-products"
            style={{
              marginTop: "2.5rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "0.75rem",
              scrollMarginTop: `${NAVBAR_OFFSET}px`,
            }}
          >
            <div style={{ maxWidth: "42rem" }}>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#E82027",
                  margin: 0,
                }}
              >
                METRO RAILWAYS
              </p>
              <h3
                style={{
                  marginTop: "0.375rem",
                  fontFamily: "var(--font-display, Manrope, sans-serif)",
                  fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)",
                  fontWeight: 700,
                  color: "#071D49",
                  margin: "0.375rem 0 0",
                }}
              >
                Metro Railways Products
              </h3>
              <p style={{ marginTop: "0.5rem", fontSize: 14, lineHeight: 1.6, color: "#4b5563" }}>
                Explore specialized testing equipment and safety solutions for metro and third-rail
                applications.
              </p>
            </div>
            <ProductCount count={metroProducts.length} loading={false} />
          </div>

          {/* Product display: Carousel for homepage, Grid for other pages */}
          {isHomePage ? (
            <RailwayProductCarousel products={metroProducts} categoryLabel="Metro Railways" />
          ) : (
            <RailwayProductGrid products={metroProducts} categoryLabel="Metro Railways" />
          )}
        </div>
      </section>

      {/* ══ SECTION DIVIDER ══ */}
      <div
        aria-hidden="true"
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, #DCE4EE 20%, #DCE4EE 80%, transparent)",
          margin: "0 auto",
          maxWidth: "90%",
        }}
      />

      {/* ══ SECTION 2 — RAILWAY APPLICATION ══ */}
      <section
        id="railway-application"
        style={{
          background: "#EFF3F8",
          padding: "2.5rem 0 3rem",
          scrollMarginTop: `${NAVBAR_OFFSET}px`,
        }}
      >
        <div className="container-page">
          {/* Banner */}
          <AnimatedIndustryBanner
            label="RAILWAY SECTOR"
            heading="Railway Application"
            description="Advanced electrical testing, diagnostic and maintenance solutions for railway networks, electrification and rolling stock."
            ctaText="Explore Railway Application Products"
            ctaTargetId="railway-application-products"
            bannerImage={bannerAsset}
            industryType="railway-application"
          />

          {/* Intro text below Railway Application banner */}
          <p style={{ marginTop: "1.5rem", fontSize: 15, lineHeight: 1.75, color: "#374151", maxWidth: "80rem" }}>
            Railway applications such as illumination of passenger carriages, ventilation, fans, air conditioning, heating, electric pump, machines in the workshop, air compression, etc. For voltage detection, resistance testing, and measuring current flow, we offer our best equipment and services as listed below.
          </p>

          {/* Product heading */}
          <div
            id="railway-application-products"
            style={{
              marginTop: "2.5rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "0.75rem",
              scrollMarginTop: `${NAVBAR_OFFSET}px`,
            }}
          >
            <div style={{ maxWidth: "42rem" }}>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#E82027",
                  margin: 0,
                }}
              >
                RAILWAY APPLICATION
              </p>
              <h3
                style={{
                  marginTop: "0.375rem",
                  fontFamily: "var(--font-display, Manrope, sans-serif)",
                  fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)",
                  fontWeight: 700,
                  color: "#071D49",
                  margin: "0.375rem 0 0",
                }}
              >
                Railway Application Products
              </h3>
              <p style={{ marginTop: "0.5rem", fontSize: 14, lineHeight: 1.6, color: "#4b5563" }}>
                Discover dependable testing and measurement solutions for railway electrification,
                maintenance and operational safety.
              </p>
            </div>
            <ProductCount count={railwayAppProducts.length} loading={false} />
          </div>

          {/* Product display: Carousel for homepage, Grid for other pages */}
          {isHomePage ? (
            <RailwayProductCarousel products={railwayAppProducts} categoryLabel="Railway Application" />
          ) : (
            <RailwayProductGrid products={railwayAppProducts} categoryLabel="Railway Application" />
          )}
        </div>
      </section>

      {/* Component-scoped styles — no global selectors */}
      <style>{`
        .rss-root {
          overflow-x: hidden;
        }
        @media (max-width: 540px) {
          .rss-nav-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @keyframes rssCardFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .rss-card-enter {
          animation: rssCardFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .rss-card-enter { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ProductCount
───────────────────────────────────────────── */
function ProductCount({ count, loading }: { count: number; loading: boolean }) {
  if (loading) return null;
  const label = count === 0
    ? "No products available"
    : count === 1
    ? "Showing 1 product"
    : `Showing ${count} products`;

  return (
    <p
      style={{
        fontSize: 13,
        color: "#64748b",
        whiteSpace: "nowrap",
        margin: 0,
        flexShrink: 0,
      }}
    >
      <span style={{ fontWeight: 600, color: "#071D49" }}>
        {count > 0 ? count : ""}
      </span>
      {count > 0 && " "}
      {count === 0
        ? label
        : count === 1
        ? "product"
        : "products"}
    </p>
  );
}

/* ─────────────────────────────────────────────
   RailwayProductCarousel (1-row auto scrolling)
───────────────────────────────────────────── */
const GAP = 20;
const AUTOPLAY_MS = 4000;
const TRANSITION_MS = 700;

function RailwayProductCarousel({
  products: list,
  categoryLabel,
}: {
  products: RailwayProduct[];
  categoryLabel: string;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(3);
  const [viewportW, setViewportW] = useState(0);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const N = list.length;

  const slides = useMemo(() => {
    if (!N) return [] as (RailwayProduct & { _k: string })[];
    const clones = list.slice(0, Math.min(visible, N)).map((p, i) => ({
      ...p,
      _k: `clone-${i}-${p.id}`,
    }));
    return [...list.map((p) => ({ ...p, _k: p.id })), ...clones];
  }, [list, visible, N]);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const compute = () => {
      const w = el.clientWidth;
      setViewportW(w);
      if (w >= 1024) setVisible(3);
      else if (w >= 640) setVisible(2);
      else setVisible(1);
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = useMemo(() => {
    if (!viewportW || !visible) return 0;
    return (viewportW - GAP * (visible - 1)) / visible;
  }, [viewportW, visible]);

  const advance = useCallback(() => {
    setAnimate(true);
    setIndex((i) => i + 1);
  }, []);

  const goBack = useCallback(() => {
    setAnimate(true);
    setIndex((i) => i - 1);
  }, []);

  useEffect(() => {
    setAnimate(false);
    setIndex(0);
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [list]);

  useEffect(() => {
    if (paused || N <= visible) return;
    const t = setInterval(advance, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [advance, paused, N, visible]);

  const onTransitionEnd = () => {
    if (index >= N) {
      setAnimate(false);
      setIndex(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    } else if (index < 0) {
      setAnimate(false);
      setIndex(N - 1);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    }
  };

  const translateX = -(index * (cardW + GAP));
  const canScroll = N > visible;

  return (
    <div style={{ marginTop: "1.5rem" }}>
      <div
        ref={viewportRef}
        style={{ overflow: "hidden" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          if (start != null) {
            const dx = e.changedTouches[0].clientX - start;
            if (dx < -40) advance();
            else if (dx > 40) goBack();
          }
          setPaused(false);
        }}
      >
        <div
          onTransitionEnd={onTransitionEnd}
          style={{
            transform: `translate3d(${translateX}px,0,0)`,
            transition: animate
              ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`
              : "none",
            gap: `${GAP}px`,
            display: "flex",
            flexWrap: "nowrap",
            willChange: "transform",
          }}
        >
          {slides.map((product, i) => (
            <div
              key={product._k}
              style={{
                width: cardW || undefined,
                flex: `0 0 ${cardW || 0}px`,
                display: "flex",
              }}
            >
              <RailwayProductCard product={product} categoryLabel={categoryLabel} index={i} />
            </div>
          ))}
        </div>
      </div>

      {canScroll && (
        <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.5rem" }}>
          <button
            type="button"
            aria-label="Previous product"
            onClick={goBack}
            style={{
              display: "flex",
              height: 40,
              width: 40,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              border: "1px solid #D7DEEA",
              background: "#fff",
              color: "#062653",
              cursor: "pointer",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#E82027";
              e.currentTarget.style.color = "#E82027";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#D7DEEA";
              e.currentTarget.style.color = "#062653";
            }}
          >
            <ChevronLeft style={{ height: 16, width: 16 }} />
          </button>
          <button
            type="button"
            aria-label="Next product"
            onClick={advance}
            style={{
              display: "flex",
              height: 40,
              width: 40,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              border: "1px solid #D7DEEA",
              background: "#fff",
              color: "#062653",
              cursor: "pointer",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#E82027";
              e.currentTarget.style.color = "#E82027";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#D7DEEA";
              e.currentTarget.style.color = "#062653";
            }}
          >
            <ChevronRight style={{ height: 16, width: 16 }} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   RailwayProductGrid
───────────────────────────────────────────── */
type RailwayProduct = (typeof products)[number];

function RailwayProductGrid({
  products: list,
  categoryLabel,
}: {
  products: RailwayProduct[];
  categoryLabel: string;
}) {
  if (list.length === 0) {
    return (
      <div
        style={{
          marginTop: "2rem",
          padding: "3rem 1rem",
          textAlign: "center",
          borderRadius: 14,
          border: "1.5px dashed #DCE4EE",
          background: "#f8fafc",
          color: "#94a3b8",
          fontSize: 14,
        }}
      >
        No products are currently available in this category.
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "1.5rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
        gap: "1.25rem",
      }}
      className="rss-product-grid"
    >
      {list.map((product, i) => (
        <RailwayProductCard
          key={product.id}
          product={product}
          categoryLabel={categoryLabel}
          index={i}
        />
      ))}
      <style>{`
        @media (min-width: 1280px) { .rss-product-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 1024px) and (max-width: 1279px) { .rss-product-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 640px) and (max-width: 1023px) { .rss-product-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 360px) { .rss-product-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────
   RailwayProductCard
───────────────────────────────────────────── */
function RailwayProductCard({
  product,
  categoryLabel,
  index,
}: {
  product: RailwayProduct;
  categoryLabel: string;
  index: number;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleEnquire = useCallback(() => {
    try {
      sessionStorage.setItem("enquiryProduct", product.name);
      sessionStorage.setItem(
        "enquirySubject",
        `${product.name}${product.brand ? ` — ${product.brand}` : ""} (${categoryLabel})`,
      );
    } catch {
      /* noop */
    }
  }, [product, categoryLabel]);

  return (
    <article
      ref={cardRef}
      className={visible ? "rss-card-enter" : ""}
      style={{
        animationDelay: `${index * 90}ms`,
        display: "flex",
        flexDirection: "column",
        width: "100%",
        overflow: "hidden",
        borderRadius: 16,
        border: `1.5px solid ${hovered ? "rgba(232,32,39,0.45)" : "#E5E7EB"}`,
        background: "#fff",
        boxShadow: hovered
          ? "0 20px 45px -15px rgba(232,32,39,0.22)"
          : "0 4px 16px -8px rgba(7,29,73,0.12)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
        opacity: visible ? undefined : 0,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 200,
          padding: "1rem",
          background: "#fff",
          overflow: "hidden",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={240}
          height={180}
          style={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
      </div>

      {/* Body */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          borderTop: "1px solid #F1F5F9",
          background: "#F8FAFC",
          padding: "1rem 1.125rem 1.125rem",
        }}
      >
        {/* Category label */}
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#E82027",
            margin: 0,
          }}
        >
          {categoryLabel}
        </p>

        {/* Product name */}
        <h4
          style={{
            marginTop: "0.375rem",
            fontFamily: "var(--font-display, Manrope, sans-serif)",
            fontSize: 17,
            fontWeight: 700,
            lineHeight: 1.3,
            color: "#071D49",
          }}
        >
          {product.name}
        </h4>

        {/* Brand */}
        {product.brand && (
          <p
            style={{
              marginTop: "0.25rem",
              fontSize: 12,
              color: "#64748b",
              fontWeight: 500,
            }}
          >
            {product.brand}
          </p>
        )}

        {/* Description */}
        <p
          style={{
            marginTop: "0.5rem",
            fontSize: 13,
            lineHeight: 1.55,
            color: "#4b5563",
            flex: 1,
          }}
        >
          {product.description}
        </p>

        {/* Key features (top 3) */}
        {product.features && product.features.length > 0 && (
          <ul style={{ marginTop: "0.625rem", listStyle: "none", padding: 0, margin: "0.625rem 0 0" }}>
            {product.features.slice(0, 3).map((f) => (
              <li
                key={f}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.375rem",
                  fontSize: 12,
                  lineHeight: 1.5,
                  color: "#4b5563",
                  marginBottom: "0.25rem",
                }}
              >
                <CheckCircle2
                  style={{
                    width: 13,
                    height: 13,
                    color: "#E82027",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Actions */}
        <div style={{ marginTop: "1rem" }}>
          <Link
            to="/contact"
            onClick={handleEnquire}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              padding: "0.5rem 0.75rem",
              borderRadius: 8,
              border: "1.5px solid #E82027",
              background: "#E82027",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#b50016";
              e.currentTarget.style.boxShadow = "0 8px 20px -6px rgba(232,32,39,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#E82027";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
