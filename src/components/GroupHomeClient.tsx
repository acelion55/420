"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { TextReveal } from "@/components/TextReveal";
import {
  CLIMATE_SOLUTIONS,
  COMMERCIAL_SPACES,
  COMPLETE_SERVICES,
  GROUP_BRAND,
  LIFECYCLE_STAGES,
  ORDERED_DIVISIONS,
  PHILOSOPHY_PILLARS,
} from "@/lib/groupData";

interface HomeHeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

const FIRST_SLIDE: HomeHeroSlide = {
  id: "group",
  tabLabel: "Hari Om Group",
  eyebrow: "Design. Develop. Supply. Build. · Three Divisions. One Vision.",
  headline: "From Vision to Reality.",
  description:
    "An integrated architecture, material development, and construction ecosystem bringing together creative thinking, technical expertise, and disciplined on-ground execution.",
  image: "/images/hero-estate.jpg",
  ctaLabel: "Explore All Three Divisions",
  ctaHref: "#divisions",
  secondaryLabel: "Start a Project Inquiry",
  secondaryHref: "/contact?tab=project",
};

const HERO_SLIDES: HomeHeroSlide[] = [
  FIRST_SLIDE,
  {
    id: "materials",
    tabLabel: "01 · Materials",
    eyebrow: "Hari Om Construction & Material Suppliers",
    headline: "Developed, Manufactured & Supplied for Enduring Builds.",
    description:
      "Cement, blocks, stones, steel and iron products, gates, windows, grills, paving materials, and custom architectural components managed with strict quality control.",
    image: "/images/materials-craft.jpg",
    ctaLabel: "Open Materials Division",
    ctaHref: "/materials",
    secondaryLabel: "Request Material Supply",
    secondaryHref: "/contact?tab=material",
  },
  {
    id: "architects",
    tabLabel: "02 · Architects",
    eyebrow: "Hari Om Construction Architects",
    headline: "Blueprints, Engineering & Climate-Responsive Design.",
    description:
      "20+ Architects, 50+ Civil Engineers, 50+ Interior Designers, Landscape Architects, 3D Visualizers, and Material Specialists turning ambitious concepts into build-ready plans.",
    image: "/images/team-studio.jpg",
    ctaLabel: "Open Architects & Engineers",
    ctaHref: "/architects",
    secondaryLabel: "View Specializations",
    secondaryHref: "/architects#specializations",
  },
  {
    id: "dusk",
    tabLabel: "03 · The Dusk",
    eyebrow: "The Dusk · Construction & On-Ground Execution",
    headline: "Turning Designs & Materials Into Completed Landmarks.",
    description:
      "Dedicated on-ground execution uniting labourers, site managers, civil engineers, machinery operators, plumbing, electrical, fire safety, and health & safety teams.",
    image: "/images/dusk-construction-site.jpg",
    ctaLabel: "Open The Dusk Execution",
    ctaHref: "/construction",
    secondaryLabel: "Explore Our Teams",
    secondaryHref: "/construction#teams",
  },
];

export function GroupHomeClient() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeSlide] ?? FIRST_SLIDE;

  return (
    <>
      {/* 1. HERO SECTION with 4-tab independent pager */}
      <section className="ro-dark-band relative flex min-h-[670px] flex-col justify-between overflow-hidden bg-[var(--ro-dark)] pt-[108px] text-white lg:min-h-[750px]">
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
              alt={current.headline}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141516]/92 via-[#141516]/72 to-[#141516]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141516] via-transparent to-[#141516]/45" />
          </motion.div>
        </AnimatePresence>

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
                {activeSlide === 0 ? (
                  <TextReveal
                    as="h1"
                    mode="hero"
                    text={current.headline}
                    className="font-display-condensed text-5xl font-extrabold uppercase leading-[0.93] text-white sm:text-6xl lg:text-8xl"
                  />
                ) : (
                  <h1 className="font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                    {current.headline}
                  </h1>
                )}

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={current.ctaHref}
                className="inline-flex min-h-[46px] items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
              >
                {current.ctaLabel}
              </Link>
              <Link
                href={current.secondaryHref}
                className="inline-flex min-h-[46px] items-center justify-center border border-white/50 bg-[#141516]/45 px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-[var(--ro-dark)]"
              >
                {current.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Pager Bar */}
        <div className="relative z-10 border-t border-white/15 bg-[#141516]/85">
          <div className="ro-container">
            <div className="relative grid grid-cols-2 sm:grid-cols-4">
              <div
                className="ro-selector-gradient pointer-events-none absolute top-0 hidden h-[3px] transition-all duration-500 ease-out sm:block"
                style={{
                  width: `${100 / HERO_SLIDES.length}%`,
                  left: `${(activeSlide * 100) / HERO_SLIDES.length}%`,
                }}
              />

              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setActiveSlide(idx);
                      setPaused(true);
                    }}
                    className={`flex items-center gap-2.5 px-3 py-4 text-left transition-colors sm:px-4 ${
                      isActive ? "text-white" : "text-white/55 hover:text-white/90"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 shrink-0 ${
                        isActive ? "bg-[var(--ro-crimson)]" : "bg-white/25"
                      }`}
                    />
                    <span className="font-display-condensed text-xs font-bold uppercase tracking-wider sm:text-sm">
                      {slide.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS BAR (Company Notes) */}
      <section
        aria-label="Hari Om Group milestones"
        className="border-b-2 border-[var(--ro-gray-300)] bg-[var(--ro-offwhite)] py-9"
      >
        <div className="ro-container">
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-[#d4d4d4]">
            {[
              { target: 2012, prefix: "", suffix: "", label: "Established", sub: "First major project: Manipal University, Jaipur" },
              { target: 300, prefix: "", suffix: "+", label: "Projects Completed", sub: "Residential, commercial & institutional" },
              { target: 2, prefix: "₹", suffix: "B+", label: "Project Value Executed", sub: "Over ₹2 Billion noted in company records" },
              { target: 20, prefix: "", suffix: "+", label: "Architects Mentioned", sub: "50+ Civil Engineers · 50+ Interior Designers" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? "md:pr-6" : idx === 3 ? "md:pl-8" : "md:px-8"}
              >
                <div className="flex items-baseline gap-0.5 font-display-condensed text-4xl font-extrabold uppercase text-[var(--ro-crimson)] sm:text-5xl">
                  {stat.prefix ? <span>{stat.prefix}</span> : null}
                  <span className="ro-stat-number font-mono-spec" data-target={stat.target}>
                    {stat.target}
                  </span>
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </div>
                <p className="mt-1.5 font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[var(--ro-gray-800)]">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THREE INDEPENDENT DIVISIONS */}
      <section id="divisions" className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2e2e2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Three Divisions. One Vision.
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Three Independent Companies Working as One Ecosystem"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>
            <p className="max-w-md text-sm text-[var(--ro-gray-800)]">
              First, we imagine and design. Second, we develop and supply the materials.
              Finally, we execute and build on the ground.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ORDERED_DIVISIONS.map((div) => {
              const isDark = div.slug === "construction";
              const isStone = div.slug === "materials";
              return (
                <article
                  key={div.slug}
                  className={`ro-reveal-block group flex flex-col justify-between overflow-hidden border transition-colors ${
                    isDark
                      ? "border-[var(--ro-dark)] bg-[var(--ro-dark)] text-white"
                      : isStone
                      ? "border-[#cfcfcf] bg-[var(--ro-offwhite)] text-[var(--ro-dark)]"
                      : "border-[#d8d8d8] bg-white text-[var(--ro-dark)]"
                  }`}
                >
                  <div>
                    <div className="relative h-56 overflow-hidden bg-[var(--ro-dark)]">
                      <img
                        src={div.heroImage}
                        alt={div.companyName}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 bg-[var(--ro-crimson)] px-3 py-1 font-mono-spec text-[10px] font-medium uppercase tracking-wider text-white">
                        {div.roleSummary}
                      </span>
                    </div>

                    <div className="p-6">
                      <p
                        className={`font-mono-spec text-[11px] uppercase tracking-wider ${
                          isDark ? "text-[var(--ro-crimson)]" : "text-[var(--ro-crimson)]"
                        }`}
                      >
                        {div.code}
                      </p>
                      <h3 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase leading-tight">
                        {div.companyName}
                      </h3>
                      <p
                        className={`mt-1.5 font-mono-spec text-[11px] uppercase tracking-wide ${
                          isDark ? "text-white/65" : "text-[var(--ro-gray-800)]"
                        }`}
                      >
                        {div.tagline}
                      </p>
                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isDark ? "text-white/80" : "text-[var(--ro-gray-800)]"
                        }`}
                      >
                        {div.description}
                      </p>

                      <ul className="mt-5 space-y-1.5 border-t border-current/15 pt-4 text-xs">
                        {div.activities.slice(0, 4).map((act) => (
                          <li key={act} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 shrink-0 bg-[var(--ro-crimson)]" />
                            <span className={isDark ? "text-white/85" : "text-[var(--ro-dark)]"}>
                              {act}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      href={div.href}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                        isDark
                          ? "bg-[var(--ro-crimson)] text-white hover:bg-[var(--ro-crimson-bright)]"
                          : "bg-[var(--ro-dark)] text-white hover:bg-[var(--ro-crimson)]"
                      }`}
                    >
                      {div.ctaLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW THE THREE COMPANIES WORK TOGETHER */}
      <section className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="border-b border-white/15 pb-6">
            <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              The Complete Project Lifecycle
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Parallel Inputs. Unified Delivery."
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
            />
            <p className="mt-2 max-w-2xl text-sm text-white/75">
              Hari Om Architects decides and plans what needs to be built. Hari Om Material
              Suppliers develops and supplies what is needed. The Dusk brings everything
              together and executes the project on the ground.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_STAGES.map((stage) => (
              <Link
                key={stage.stage}
                href={stage.href}
                className="ro-reveal-block group flex flex-col justify-between border border-white/15 bg-[var(--ro-dark-offset)] p-6 transition-colors hover:border-[var(--ro-crimson)]"
              >
                <div>
                  <span className="font-mono-spec text-xs font-medium text-[var(--ro-crimson)]">
                    Stage {stage.stage}
                  </span>
                  <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase text-white group-hover:text-[var(--ro-crimson)]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-mono-spec text-[10px] uppercase tracking-wider text-white/60">
                    {stage.owner}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {stage.summary}
                  </p>
                </div>
                <span className="mt-5 font-display-condensed text-xs font-bold uppercase tracking-wider text-white/75 group-hover:text-white">
                  Explore Stage
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DESIGN PHILOSOPHY (r-o.com polygonal image frame) */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="ro-polygon-frame mx-auto aspect-[16/11] max-w-xl overflow-hidden bg-[var(--ro-dark)] shadow-lg">
                <img
                  src="/images/courtyard-arches.jpg"
                  alt="Neo-classical stone arches meeting nature-inspired courtyard water channels"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="ro-reveal-block lg:col-span-6">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Design Philosophy &amp; Brand Statement
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Nature, Heritage & Innovation Built Into Every Space"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase leading-[0.98] text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
              <p className="mt-4 text-base leading-relaxed text-[var(--ro-gray-800)]">
                {GROUP_BRAND.brandStatement}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="border border-[#d8d8d8] bg-white p-4">
                    <h3 className="font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-[var(--ro-gray-800)]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center justify-center bg-[var(--ro-dark)] px-6 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson)]"
                >
                  Read Our Full Group Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WEATHER & CLIMATE-BASED SOLUTIONS */}
      <section className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2e2e2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Design Approach Categories
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Weather & Climate-Based Architectural Solutions"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>
            <Link
              href="/architects#climate"
              className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)] hover:underline"
            >
              Inspect Architectural Approach
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLIMATE_SOLUTIONS.map((c) => (
              <article
                key={c.title}
                className="ro-reveal-block overflow-hidden border border-[#dcdcdc] bg-[var(--ro-offwhite)]"
              >
                <div className="h-44 overflow-hidden bg-[var(--ro-dark)]">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display-condensed text-xl font-extrabold uppercase text-[var(--ro-dark)]">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ro-gray-800)]">{c.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SPECIALIZED COMMERCIAL SPACES + SERVICES OVERVIEW */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#d4d4d4] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Commercial Sectors &amp; Services
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Fashion Houses, Flagships, Studios, Malls & Venues"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[42px] items-center justify-center bg-[var(--ro-crimson)] px-5 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson-bright)]"
            >
              Browse All Projects
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_SPACES.map((space) => (
              <div
                key={space.title}
                className="flex items-center gap-4 border border-[#d8d8d8] bg-white p-4"
              >
                <img
                  src={space.image}
                  alt={space.title}
                  className="h-20 w-24 shrink-0 object-cover"
                />
                <div>
                  <p className="font-mono-spec text-[10px] uppercase tracking-wider text-[var(--ro-crimson)]">
                    {space.category}
                  </p>
                  <p className="font-display-condensed text-xl font-bold uppercase text-[var(--ro-dark)]">
                    {space.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Services Matrix Links */}
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {COMPLETE_SERVICES.map((svc) => (
              <Link
                key={svc.category}
                href={svc.href}
                className="border border-[#dadada] bg-white p-4 transition-colors hover:border-[var(--ro-crimson)]"
              >
                <p className="font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                  {svc.category}
                </p>
                <p className="mt-1 text-xs text-[var(--ro-gray-800)]">{svc.services}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
