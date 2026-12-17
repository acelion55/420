"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextReveal } from "@/components/TextReveal";

const FIRST_STORY_MEDIA = {
  src: "/images/courtyard-arches.jpg",
  caption: "Neo-classical stone arches integrated with cross-ventilated courtyard water channels",
  tag: "Nature & Heritage",
};

const STORY_MEDIA = [
  FIRST_STORY_MEDIA,
  {
    src: "/images/milestone-campus.jpg",
    caption: "First Major Milestone — Manipal University, Jaipur institutional stone campus",
    tag: "2012 Milestone",
  },
  {
    src: "/images/hero-estate.jpg",
    caption: "Climate-tuned private mansion anchored with deep timber eaves and masonry bases",
    tag: "Residential Estates",
  },
  {
    src: "/images/team-studio.jpg",
    caption: "20+ Architects, 50+ Civil Engineers, and 50+ Interior Designers collaborating under one roof",
    tag: "Execution Studio",
  },
];

export function RoMaskedStorySection() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % STORY_MEDIA.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = STORY_MEDIA[slideIndex] ?? FIRST_STORY_MEDIA;

  return (
    <section id="philosophy" className="bg-white py-14 text-[var(--ro-dark)] lg:py-20">
      <div className="ro-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: r-o.com Signature Chamfered Hexagonal Polygon Frame */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="ro-polygon-frame relative aspect-[16/11] w-full overflow-hidden bg-[var(--ro-dark)] shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={activeSlide.caption}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.65 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Caption Bar & Slide Dots */}
              <div className="mt-4 flex flex-col gap-3 border-t border-[#e5e5e5] pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs leading-snug text-[var(--ro-gray-800)]">
                  <span className="mr-2 font-mono-spec font-medium uppercase text-[var(--ro-crimson)]">
                    {activeSlide.tag}
                  </span>
                  <span>{activeSlide.caption}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {STORY_MEDIA.map((item, idx) => (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View slide ${idx + 1}: ${item.tag}`}
                      className={`h-2.5 transition-all ${
                        idx === slideIndex
                          ? "w-7 bg-[var(--ro-crimson)]"
                          : "w-2.5 bg-[var(--ro-gray-300)] hover:bg-[var(--ro-gray-800)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heritage & Ecology Narrative */}
          <div className="ro-reveal-block lg:col-span-6">
            <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              About Us &amp; Philosophy · Aesthetic &amp; Nature Heritage
            </p>

            <TextReveal
              as="h2"
              mode="scroll"
              text="Blending Modern Art with Classical Neo-Classical Heritage"
              className="mt-3 font-display-condensed text-4xl font-extrabold uppercase leading-[0.98] text-[var(--ro-dark)] sm:text-5xl"
            />

            <p className="mt-5 text-base leading-relaxed text-[var(--ro-gray-800)]">
              At Hariom Constructions, every creature on earth inspires how we engineer
              structural durability and environmental harmony. Learning from nature and
              diverse geographical conditions, we craft timeless spaces capable of thriving
              in extreme heat, monsoon stress, and heavy use without harming the surrounding
              ecosystem.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[var(--ro-gray-800)]">
              From our first major institutional milestone at{" "}
              <strong className="font-semibold text-[var(--ro-dark)]">
                Manipal University, Jaipur
              </strong>{" "}
              in 2012 to over{" "}
              <strong className="font-semibold text-[var(--ro-dark)]">
                300+ completed projects
              </strong>{" "}
              exceeding{" "}
              <strong className="font-semibold text-[var(--ro-dark)]">
                ₹2 Billion (₹200+ Crore)
              </strong>
              , we carry cultural heritage forward into modern, sustainable construction.
            </p>

            {/* Crisp Dual Callout Strip */}
            <div className="mt-6 grid gap-4 border-y border-[#e4e4e4] py-4 sm:grid-cols-2">
              <div>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--ro-gray-800)]">
                  Core Palette &amp; Signature
                </p>
                <p className="mt-1 font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                  Dusty &amp; Jet Black Iron · Earthy Stone Neutrals
                </p>
              </div>
              <div>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--ro-gray-800)]">
                  Geographic Adaptation
                </p>
                <p className="mt-1 font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                  Engineered for Harsh Climates Without Harm
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#work-types"
                className="inline-flex min-h-[44px] items-center justify-center bg-[var(--ro-dark)] px-6 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson)]"
              >
                Inspect 13 Work Sectors
              </a>
              <a
                href="#materials-showcase"
                className="inline-flex min-h-[44px] items-center justify-center border border-[var(--ro-dark)] px-6 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-dark)] transition-colors hover:bg-[var(--ro-dark)] hover:text-white"
              >
                Explore Materials &amp; Craft
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
