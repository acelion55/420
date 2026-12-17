"use client";

import { TextReveal } from "@/components/TextReveal";

interface PillarSpec {
  title: string;
  subtitle: string;
  description: string;
  icon: "leaf" | "arch" | "shield" | "compass";
}

const PILLARS: PillarSpec[] = [
  {
    title: "Nature-Inspired Engineering",
    subtitle: "Creature & Climate Wisdom",
    description:
      "Every creature inspires structural balance. We study solar paths, soil behavior, and monsoons so mansions and commercial campuses endure harsh climates.",
    icon: "leaf",
  },
  {
    title: "Modern Art & Neo-Classical",
    subtitle: "Cultural Continuity",
    description:
      "Proportions rooted in neo-classical stone arches and colonnades merged cleanly with contemporary structural glass, timber, and parametric geometry.",
    icon: "arch",
  },
  {
    title: "Zero Ecosystem Harm",
    subtitle: "Sustainable Footprint",
    description:
      "Low-impact modular staging, permeable landscaping, and locally dressed stone preserve natural drainage, native topsoil, and mature tree cover.",
    icon: "shield",
  },
  {
    title: "Full-Spectrum Execution",
    subtitle: "₹200+ Crore Delivered",
    description:
      "Over 300+ completed structures anchored by our 20+ Architects, 50+ Civil Engineers, 50+ Interior Designers, and bespoke iron fabrication workshops.",
    icon: "compass",
  },
];

function PillarEmblem({ icon }: { icon: PillarSpec["icon"] }) {
  return (
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--ro-crimson)] bg-[var(--ro-dark)] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-8 w-8"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        {icon === "leaf" ? (
          <>
            <path d="M7 25C7 14 14 7 25 7C25 18 18 25 7 25Z" />
            <path d="M7 25L18 14" />
          </>
        ) : icon === "arch" ? (
          <>
            <path d="M6 26V15C6 9.5 10.5 5 16 5C21.5 5 26 9.5 26 15V26" />
            <path d="M11 26V16C11 13.2 13.2 11 16 11C18.8 11 21 13.2 21 16V26" />
            <path d="M4 26H28" />
          </>
        ) : icon === "shield" ? (
          <>
            <path d="M16 4L26 8V15.5C26 21.5 21.7 26.4 16 28C10.3 26.4 6 21.5 6 15.5V8L16 4Z" />
            <path d="M11.5 16L14.5 19L20.5 13" />
          </>
        ) : (
          <>
            <circle cx="16" cy="16" r="10" />
            <polygon points="16,9 19,16 16,23 13,16" />
          </>
        )}
      </svg>
    </div>
  );
}

export function RoValuesSection() {
  return (
    <section className="bg-[var(--ro-offwhite)] py-14 text-[var(--ro-dark)] lg:py-20">
      <div className="ro-container">
        {/* Rule-Crossed Heading — directly modeled on r-o.com Section 4 */}
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--ro-crimson)]"
          />
          <div className="relative bg-[var(--ro-offwhite)] px-6 text-center">
            <TextReveal
              as="h2"
              mode="scroll"
              text="HOW HARIOM BUILDS FOR PERMANENCE"
              className="font-display-condensed text-3xl font-extrabold uppercase tracking-[0.08em] text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-[var(--ro-gray-800)] sm:text-base">
          Four foundational disciplines guide every residential estate, institutional
          milestone, and commercial flagship we engineer from the ground up.
        </p>

        {/* 4-Column Emblem Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="ro-reveal-block group flex flex-col items-center border border-[#e0e0e0] bg-white px-6 py-8 text-center transition-colors hover:border-[var(--ro-dark)]"
            >
              <PillarEmblem icon={pillar.icon} />
              <p className="mt-5 font-mono-spec text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ro-crimson)]">
                {pillar.subtitle}
              </p>
              <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase tracking-wide text-[var(--ro-dark)]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
