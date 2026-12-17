"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextReveal } from "@/components/TextReveal";

interface FeaturedCase {
  slug: string;
  title: string;
  sectorTag: string;
  location: string;
  valueBadge: string;
  summary: string;
  materialNote: string;
  primaryImage: string;
  detailImage: string;
}

const FIRST_FEATURED_CASE: FeaturedCase = {
  slug: "manipal-university-jaipur",
  title: "Manipal University, Jaipur",
  sectorTag: "First Major Milestone · Institutional Campus",
  location: "Jaipur, Rajasthan",
  valueBadge: "Est. 2012 Benchmark",
  summary:
    "Hariom Constructions' defining first major institutional milestone — engineered for extreme desert thermal swings using deep stone colonnades, acoustic lecture halls, and shaded pedestrian courts.",
  materialNote:
    "Hand-dressed stone masonry, heavy-section structural concrete, custom exterior sun breakers, and high-traffic iron balustrades.",
  primaryImage: "/images/milestone-campus.jpg",
  detailImage: "/images/materials-craft.jpg",
};

const FEATURED_CASES: FeaturedCase[] = [
  FIRST_FEATURED_CASE,
  {
    slug: "aravalli-timber-mansion",
    title: "Secure Residential Mansions",
    sectorTag: "Private Estates & Landscape Architecture",
    location: "Multi-Climate Delivery",
    valueBadge: "Bespoke Turnkey",
    summary:
      "Private fortified mansions marrying neo-classical vaulted loggias with timber roofing and native landscape swales — engineered to stay naturally cool without overpowering their surroundings.",
    materialNote:
      "Seasoned structural timber, arched limestone estate openings, and dusty & jet-black forged boundary gates.",
    primaryImage: "/images/hero-estate.jpg",
    detailImage: "/images/courtyard-arches.jpg",
  },
  {
    slug: "flagship-commercial-hubs",
    title: "Fashion Houses, Malls & Hospitality",
    sectorTag: "Retail, Flagship Stores & Entertainment",
    location: "Urban Commercial Corridors",
    valueBadge: "300+ Delivered",
    summary:
      "Column-free flagship stores, hospitality destinations, design studios, and multi-level malls built on modular structural grids with dramatic double-height facades.",
    materialNote:
      "Parametric metal louvers, precision modular steel framing, custom ornamental ironwork, and acoustic stone surfaces.",
    primaryImage: "/images/courtyard-arches.jpg",
    detailImage: "/images/iron-fabrication.jpg",
  },
];

interface RoRecentWorkGalleryProps {
  attachedTopics: string[];
  onToggleTopic: (label: string) => void;
}

export function RoRecentWorkGallery({
  attachedTopics,
  onToggleTopic,
}: RoRecentWorkGalleryProps) {
  const [index, setIndex] = useState(0);
  const current = FEATURED_CASES[index] ?? FIRST_FEATURED_CASE;
  const isAttached = attachedTopics.includes(current.title);

  const goPrev = () => {
    setIndex((prev) => (prev === 0 ? FEATURED_CASES.length - 1 : prev - 1));
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % FEATURED_CASES.length);
  };

  return (
    <section id="featured-projects" className="bg-white py-14 text-[var(--ro-dark)] lg:py-20">
      <div className="ro-container">
        {/* Header Row + Gallery Swiper Controls (cloned from r-o.com Section 6) */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#e5e5e5] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Featured Execution Dossiers · Over ₹2 Billion Built
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Representative Mansions, Campuses & Commercial Formats"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-spec text-xs text-[var(--ro-gray-800)]">
              0{index + 1} / 0{FEATURED_CASES.length}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured project"
              className="flex h-11 w-11 items-center justify-center border border-[var(--ro-dark)] text-[var(--ro-dark)] transition-colors hover:bg-[var(--ro-dark)] hover:text-white"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured project"
              className="flex h-11 w-11 items-center justify-center border border-[var(--ro-dark)] bg-[var(--ro-dark)] text-white transition-colors hover:border-[var(--ro-crimson)] hover:bg-[var(--ro-crimson)]"
            >
              Next
            </button>
          </div>
        </div>

        {/* Dual-Photo Asymmetric Showcase matching r-o.com recent_work_swiper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.38 }}
            className="mt-8 grid items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Left Large Primary Architectural Image */}
            <div className="relative overflow-hidden bg-[var(--ro-dark)] lg:col-span-7">
              <img
                src={current.primaryImage}
                alt={current.title}
                className="h-full min-h-[340px] w-full object-cover lg:max-h-[540px]"
              />
              <div className="absolute bottom-4 left-4 bg-[#141516]/90 px-4 py-2 text-white">
                <p className="font-mono-spec text-xs uppercase tracking-wider text-white/90">
                  {current.location} · {current.valueBadge}
                </p>
              </div>
            </div>

            {/* Right Detail Narrative + Secondary Detail Image */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="font-mono-spec text-xs font-medium uppercase tracking-wider text-[var(--ro-gray-800)]">
                  {current.sectorTag}
                </p>
                <h3 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-crimson)] sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ro-gray-800)] sm:text-base">
                  {current.summary}
                </p>

                <div className="mt-5 border-t border-[#e5e5e5] pt-4">
                  <p className="font-mono-spec text-xs font-medium uppercase tracking-wider text-[var(--ro-dark)]">
                    Specified Assemblies &amp; Craft
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                    {current.materialNote}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleTopic(current.title)}
                    className={`min-h-[42px] px-5 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                      isAttached
                        ? "bg-[var(--ro-dark)] text-white"
                        : "border border-[var(--ro-crimson)] text-[var(--ro-crimson)] hover:bg-[var(--ro-crimson)] hover:text-white"
                    }`}
                  >
                    {isAttached ? "Attached to Consultation Brief" : "Reference in Project Brief"}
                  </button>
                </div>
              </div>

              {/* Secondary Detail Photo */}
              <div className="overflow-hidden border border-[#e5e5e5] bg-[var(--ro-offwhite)]">
                <img
                  src={current.detailImage}
                  alt={`${current.title} construction material craft detail`}
                  className="h-48 w-full object-cover sm:h-52"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
