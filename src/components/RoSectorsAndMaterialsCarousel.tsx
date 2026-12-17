"use client";

import { useRef, useState } from "react";
import { TextReveal } from "@/components/TextReveal";
import type { MaterialCategory, MaterialItemRecord, WorkCategory, WorkSectorRecord } from "@/lib/types";

interface RoSectorsAndMaterialsCarouselProps {
  workSectors: WorkSectorRecord[];
  materials: MaterialItemRecord[];
  attachedTopics: string[];
  onToggleTopic: (label: string) => void;
}

const SECTOR_IMAGES: Record<string, string> = {
  "timber-architecture": "/images/hero-estate.jpg",
  "modular-architecture": "/images/team-studio.jpg",
  "parametric-architecture": "/images/milestone-campus.jpg",
  "retail-architecture": "/images/courtyard-arches.jpg",
  "interior-architecture": "/images/materials-craft.jpg",
  "landscape-architecture": "/images/hero-estate.jpg",
  "fashion-houses": "/images/courtyard-arches.jpg",
  "design-studios": "/images/team-studio.jpg",
  showrooms: "/images/iron-fabrication.jpg",
  "flagship-stores": "/images/milestone-campus.jpg",
  malls: "/images/milestone-campus.jpg",
  "hospitality-architecture": "/images/courtyard-arches.jpg",
  "entertainment-venues": "/images/hero-estate.jpg",
};

export function RoSectorsAndMaterialsCarousel({
  workSectors,
  materials,
  attachedTopics,
  onToggleTopic,
}: RoSectorsAndMaterialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectorFilter, setSectorFilter] = useState<"all" | WorkCategory>("all");
  const [materialFilter, setMaterialFilter] = useState<"all" | MaterialCategory>("all");

  const visibleSectors =
    sectorFilter === "all"
      ? workSectors
      : workSectors.filter((s) => s.category === sectorFilter);

  const visibleMaterials =
    materialFilter === "all"
      ? materials
      : materials.filter((m) => m.category === materialFilter);

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    const distance = direction * Math.min(trackRef.current.clientWidth * 0.78, 680);
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <>
      {/* SECTION 7: Dark Tall Photo Portfolio Carousel — cloned from r-o.com .portfolio_cats */}
      <section
        id="work-types"
        className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20"
      >
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Our Work Types · Services &amp; Sectors
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="13 Architectural Styles & Commercial Spaces"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-white/75">
                From residential mansions to retail flagships and entertainment destinations —
                select any format card to inspect climate engineering and attach it to your brief.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Tabs */}
              <div className="flex border border-white/20 bg-[var(--ro-dark-offset)] p-1">
                {(
                  [
                    { id: "all", label: `All (${workSectors.length})` },
                    { id: "architectural", label: "Architectural Styles (6)" },
                    { id: "commercial", label: "Commercial & Hospitality (7)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSectorFilter(tab.id)}
                    className={`px-3.5 py-2 font-display-condensed text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                      sectorFilter === tab.id
                        ? "bg-[var(--ro-crimson)] text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Scroll Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll work sectors left"
                  className="h-10 border border-white/25 px-3.5 font-mono-spec text-xs uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[var(--ro-dark)]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll work sectors right"
                  className="h-10 border border-[var(--ro-crimson)] bg-[var(--ro-crimson)] px-3.5 font-mono-spec text-xs uppercase text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Track of Tall Dark 3:4 Cards */}
          <div
            ref={trackRef}
            className="ro-hide-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {visibleSectors.map((sector) => {
              const attached = attachedTopics.includes(sector.title);
              const imgSrc = SECTOR_IMAGES[sector.slug] ?? "/images/hero-estate.jpg";
              return (
                <article
                  key={sector.slug}
                  className="group relative flex min-h-[430px] w-[84%] shrink-0 snap-start flex-col justify-end overflow-hidden border border-white/15 bg-[var(--ro-dark-offset)] sm:w-[46%] lg:w-[31%]"
                >
                  <img
                    src={imgSrc}
                    alt={sector.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141516] via-[#141516]/75 to-[#141516]/25" />

                  <div className="relative z-10 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-[var(--ro-crimson)] px-2.5 py-1 font-mono-spec text-[10px] font-medium uppercase tracking-wider text-white">
                        {sector.category === "architectural"
                          ? "Architectural Style"
                          : "Commercial & Hospitality"}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
                      {sector.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/85">
                      {sector.summary}
                    </p>

                    <p className="mt-3 border-t border-white/15 pt-3 font-mono-spec text-[11px] leading-snug text-white/75">
                      {sector.climateAdaptation}
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggleTopic(sector.title)}
                      className={`mt-4 inline-flex min-h-[40px] w-full items-center justify-center font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                        attached
                          ? "bg-white text-[var(--ro-dark)]"
                          : "border border-white/40 bg-[#141516]/65 text-white hover:border-[var(--ro-crimson)] hover:bg-[var(--ro-crimson)]"
                      }`}
                    >
                      {attached ? "Added to Your Project Brief" : "Select Sector for Brief"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS & MATERIALS CATALOG — Dusty & Jet Black Accents + Earthy Stone Neutrals */}
      <section id="materials-showcase" className="bg-[var(--ro-offwhite)] py-14 text-[var(--ro-dark)] lg:py-20">
        <div className="ro-container">
          <div className="grid gap-8 border-b border-[var(--ro-gray-300)] pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Our Products &amp; Materials · In-House Supply &amp; Fabrication
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Masonry, Steel & Iron Fabrication, and Arched Estate Craft"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {(
                [
                  { id: "all", label: `All (${materials.length})` },
                  { id: "masonry", label: "Masonry & Stone" },
                  { id: "steel-iron", label: "Steel & Iron" },
                  { id: "specialty", label: "Specialty & Estate" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMaterialFilter(tab.id)}
                  className={`min-h-[40px] px-4 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                    materialFilter === tab.id
                      ? "bg-[var(--ro-dark)] text-white"
                      : "border border-[var(--ro-gray-300)] bg-white text-[var(--ro-dark)] hover:border-[var(--ro-dark)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Photo Craft Accent Strip + Filterable 10-Item Material Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-4">
              <div className="overflow-hidden border border-[#d6d6d6] bg-[var(--ro-dark)]">
                <img
                  src="/images/materials-craft.jpg"
                  alt="Masonry blocks, cut stone, and structural cement craftsmanship"
                  className="h-56 w-full object-cover"
                />
                <div className="p-5 text-white">
                  <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--ro-crimson)]">
                    Dusty &amp; Jet Black · Earthy Neutrals
                  </p>
                  <p className="mt-1 font-display-condensed text-xl font-bold uppercase">
                    Structural Masonry &amp; Forged Ironwork
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">
                    Direct material supply and custom site fabrication across cement,
                    blocks, stone, gates, windows, grills, railings, and carved estate arches.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden border border-[#d6d6d6] bg-white">
                <img
                  src="/images/iron-fabrication.jpg"
                  alt="Jet black custom architectural steel gate, window frame, and railing detail"
                  className="h-52 w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {visibleMaterials.map((item) => {
                const isIron = item.category === "steel-iron";
                const attached = attachedTopics.includes(item.name);
                return (
                  <article
                    key={item.slug}
                    className={`flex flex-col justify-between border p-5 transition-colors ${
                      isIron
                        ? "border-[var(--ro-dark)] bg-[var(--ro-dark-offset)] text-white"
                        : "border-[#d8d8d8] bg-white text-[var(--ro-dark)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`font-mono-spec text-[11px] uppercase tracking-wider ${
                            isIron ? "text-white/70" : "text-[var(--ro-crimson)]"
                          }`}
                        >
                          {item.categoryLabel}
                        </span>
                        {item.customizable ? (
                          <span
                            className={`px-2 py-0.5 font-mono-spec text-[10px] uppercase ${
                              isIron
                                ? "bg-[var(--ro-dark)] text-white"
                                : "bg-[var(--ro-offwhite)] text-[var(--ro-dark)]"
                            }`}
                          >
                            Custom Spec
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase tracking-wide">
                        {item.name}
                      </h3>

                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isIron ? "text-white/80" : "text-[var(--ro-gray-800)]"
                        }`}
                      >
                        {item.description}
                      </p>

                      {item.applications.length > 0 ? (
                        <p
                          className={`mt-3 font-mono-spec text-[11px] ${
                            isIron ? "text-white/65" : "text-[var(--ro-gray-800)]"
                          }`}
                        >
                          Applications: {item.applications.join(" · ")}
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleTopic(item.name)}
                      className={`mt-5 min-h-[40px] px-4 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                        attached
                          ? "bg-[var(--ro-crimson)] text-white"
                          : isIron
                          ? "border border-white/30 text-white hover:border-white hover:bg-white hover:text-[var(--ro-dark)]"
                          : "border border-[var(--ro-dark)] text-[var(--ro-dark)] hover:bg-[var(--ro-dark)] hover:text-white"
                      }`}
                    >
                      {attached ? "Included in Inquiry Brief" : "Request Material Spec"}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
