"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextReveal } from "@/components/TextReveal";

interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

const FIRST_HERO_SLIDE: HeroSlide = {
  id: "vision",
  tabLabel: "Brand Vision",
  eyebrow: "Building the Future with Nature — Landing Your Imagination on the Earth",
  headline: "Timeless Structures Grounded in Nature.",
  description:
    "We build timeless structures — from secure, dream mansions to ambitious commercial workspaces. Learning from nature and the world's varied geographical conditions, we design resilient structures capable of thriving in harsh environments without harming the ecosystem.",
  image: "/images/hero-estate.jpg",
  imageAlt: "Hariom Constructions stone and timber residential mansion surrounded by mature trees",
  ctaLabel: "Explore Our Philosophy",
  ctaHref: "#philosophy",
};

const HERO_SLIDES: HeroSlide[] = [
  FIRST_HERO_SLIDE,
  {
    id: "legacy",
    tabLabel: "Est. 2012 Legacy",
    eyebrow: "First Major Milestone: Manipal University, Jaipur",
    headline: "300+ Completed Projects. Over ₹2 Billion Executed.",
    description:
      "Since 2012, Hariom Constructions has delivered residential estates, institutional campuses, hospitality destinations, and commercial landmarks uniting modern engineering discipline with lasting cultural form.",
    image: "/images/milestone-campus.jpg",
    imageAlt: "Manipal University Jaipur institutional limestone colonnade built by Hariom Constructions",
    ctaLabel: "Inspect Track Record",
    ctaHref: "#featured-projects",
  },
  {
    id: "craft",
    tabLabel: "Iron & Masonry",
    eyebrow: "Dusty & Jet Black Accents · Earthy Architectural Neutrals",
    headline: "Modern Art Meets Neo-Classical Heritage.",
    description:
      "Backed by our own in-house masonry, stone detailing, and steel & iron fabrication — gates, windows, grills, railings, arched estate elements, and bespoke materials built to endure decades.",
    image: "/images/iron-fabrication.jpg",
    imageAlt: "Jet black custom architectural ironwork gate against textured natural stone wall",
    ctaLabel: "Browse Materials & Brief",
    ctaHref: "#materials-showcase",
  },
];

export function RoHeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex] ?? FIRST_HERO_SLIDE;

  return (
    <section
      id="hero"
      className="ro-dark-band relative flex min-h-[650px] flex-col justify-between overflow-hidden bg-[var(--ro-dark)] pt-32 text-white lg:min-h-[740px]"
    >
      {/* Background Photo Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0.3, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={current.image}
            alt={current.imageAlt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141516]/90 via-[#141516]/68 to-[#141516]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141516] via-transparent to-[#141516]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Foreground Content */}
      <div className="ro-container relative z-10 flex flex-1 flex-col justify-center py-12 lg:py-16">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-3 border-l-2 border-[var(--ro-crimson)] pl-3">
            <span className="font-mono-spec text-xs font-medium uppercase tracking-[0.16em] text-white/90">
              {current.eyebrow}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeIndex === 0 ? (
                <TextReveal
                  as="h1"
                  mode="hero"
                  text={current.headline}
                  className="font-display-condensed text-5xl font-extrabold uppercase leading-[0.94] text-white sm:text-6xl lg:text-7xl"
                />
              ) : (
                <h1 className="font-display-condensed text-5xl font-extrabold uppercase leading-[0.94] text-white sm:text-6xl lg:text-7xl">
                  {current.headline}
                </h1>
              )}

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={current.ctaHref}
              className="inline-flex min-h-[46px] items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
            >
              {current.ctaLabel}
            </a>
            <a
              href="#consultation"
              className="inline-flex min-h-[46px] items-center justify-center border border-white/50 bg-[#141516]/45 px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Pager Track — cloned from r-o.com .hero-pager & .selector-gradient */}
      <div className="relative z-10 border-t border-white/15 bg-[#141516]/80">
        <div className="ro-container">
          <div className="relative grid grid-cols-3">
            {/* Sliding crimson glowing indicator */}
            <div
              className="ro-selector-gradient pointer-events-none absolute top-0 h-[3px] transition-all duration-500 ease-out"
              style={{
                width: `${100 / HERO_SLIDES.length}%`,
                left: `${(activeIndex * 100) / HERO_SLIDES.length}%`,
              }}
            />

            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  className={`flex flex-col items-start gap-1 px-2 py-4 text-left transition-colors sm:flex-row sm:items-center sm:gap-3 sm:px-5 ${
                    isActive ? "text-white" : "text-white/55 hover:text-white/85"
                  }`}
                >
                  <span
                    className={`font-mono-spec text-xs font-medium ${
                      isActive ? "text-[var(--ro-crimson)]" : "text-white/50"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-display-condensed text-sm font-bold uppercase tracking-wider sm:text-base">
                    {slide.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
