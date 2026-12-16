"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { WorkCategory, WorkSectorRecord } from "@/lib/types";
import { TextReveal } from "@/components/TextReveal";

interface MasonryArchiveSectionProps {
  sectors: WorkSectorRecord[];
  selectedSectors: string[];
  onToggleSector: (title: string) => void;
}

interface GalleryPlate {
  slug: string;
  spanClass: string;
  aspectClass: string;
  image: string;
  locationOrNote: string;
}

const GALLERY_PLATES: GalleryPlate[] = [
  {
    slug: "timber-architecture",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    image: "/images/hero-estate.jpg",
    locationOrNote: "Residential Mansions & Seasoned Timber",
  },
  {
    slug: "parametric-architecture",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5]",
    image: "/images/milestone-campus.jpg",
    locationOrNote: "Manipal University, Jaipur Heritage Lineage",
  },
  {
    slug: "landscape-architecture",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/3]",
    image: "/images/courtyard-arches.jpg",
    locationOrNote: "Bioclimatic Courtyards & Rainwater Swales",
  },
  {
    slug: "interior-architecture",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    image: "/images/team-studio.jpg",
    locationOrNote: "Spatial Millwork, Stone & Natural Daylight",
  },
  {
    slug: "flagship-stores",
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
    image: "/images/iron-fabrication.jpg",
    locationOrNote: "Flagship Stores, Showrooms & Fashion Houses",
  },
  {
    slug: "hospitality-architecture",
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
    image: "/images/hero-estate.jpg",
    locationOrNote: "Resorts, Hotels & Entertainment Venues",
  },
  {
    slug: "malls",
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
    image: "/images/milestone-campus.jpg",
    locationOrNote: "Malls, Retail & Modular Commercial Spans",
  },
];

export function MasonryArchiveSection({
  sectors,
  selectedSectors,
  onToggleSector,
}: MasonryArchiveSectionProps) {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const [activeSector, setActiveSector] = useState<WorkSectorRecord | null>(null);

  const visibleItems = useMemo(() => {
    const filteredSectors =
      filter === "all"
        ? sectors
        : sectors.filter((item) => item.category === filter);

    return filteredSectors.map((sector, index) => {
      const plate =
        GALLERY_PLATES.find((p) => p.slug === sector.slug) ??
        GALLERY_PLATES[index % GALLERY_PLATES.length]!;

      return {
        sector,
        plate,
      };
    });
  }, [sectors, filter]);

  return (
    <section
      id="archive"
      className="border-b border-[var(--gal-border)] bg-[var(--gal-bone)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div
          data-text-reveal
          className="flex flex-col justify-between gap-6 border-b border-[var(--gal-border)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono-spec text-xs text-[var(--gal-muted)]">
              Work Archive · Residential &amp; Commercial
            </p>
            <TextReveal
              as="h2"
              text="Selected disciplines across architecture, hospitality, and commerce."
              className="font-display mt-2 text-3xl font-semibold leading-[1.08] text-[var(--gal-jet)] sm:text-5xl"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter architectural disciplines"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { value: "all", label: "All Work (13)" },
                { value: "architectural", label: "Architectural Styles (6)" },
                { value: "commercial", label: "Commercial & Hospitality (7)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={`min-h-[42px] border px-4 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--gal-jet)] bg-[var(--gal-jet)] text-[var(--gal-bone)]"
                      : "border-[var(--gal-border)] bg-[var(--gal-white)] text-[var(--gal-dusty)] hover:border-[var(--gal-jet)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Olson Kundig / Studio Lotus asymmetric gallery grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          {visibleItems.map(({ sector, plate }, idx) => {
            const isAdded = selectedSectors.includes(sector.title);
            const gridSpan =
              filter === "all"
                ? idx < 7
                  ? plate.spanClass
                  : "md:col-span-4"
                : idx % 3 === 0
                  ? "md:col-span-6"
                  : "md:col-span-6";

            return (
              <motion.article
                key={sector.slug}
                layout
                className={`masonry-plate group flex flex-col ${gridSpan}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveSector(sector)}
                  className="block w-full overflow-hidden bg-[var(--gal-stone)] text-left"
                >
                  <Image
                    src={plate.image}
                    alt={sector.title}
                    width={1200}
                    height={800}
                    className={`${plate.aspectClass} w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]`}
                  />
                </button>

                <div className="mt-3.5 flex items-start justify-between gap-4 border-b border-[var(--gal-border)] pb-3.5">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveSector(sector)}
                      className="text-left"
                    >
                      <h3 className="font-display text-2xl font-semibold text-[var(--gal-jet)] group-hover:underline">
                        {sector.title}
                      </h3>
                    </button>
                    <p className="mt-0.5 text-xs text-[var(--gal-muted)]">
                      {sector.category === "architectural"
                        ? "Architectural Style"
                        : "Commercial & Hospitality"}{" "}
                      · {plate.locationOrNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSector(sector.title)}
                    aria-pressed={isAdded}
                    className={`min-h-[38px] shrink-0 border px-3 text-xs font-medium transition-colors ${
                      isAdded
                        ? "border-[var(--gal-moss)] bg-[var(--gal-moss)] text-[var(--gal-bone)]"
                        : "border-[var(--gal-border)] bg-[var(--gal-white)] text-[var(--gal-jet)] hover:border-[var(--gal-jet)]"
                    }`}
                  >
                    {isAdded ? "Attached" : "Attach"}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Monograph Dossier Drawer when inspecting any gallery plate */}
      <AnimatePresence>
        {activeSector ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/55"
            onClick={() => setActiveSector(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-[var(--gal-white)] p-6 text-[var(--gal-jet)] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--gal-border)] pb-4">
                  <span className="font-mono-spec text-xs text-[var(--gal-muted)]">
                    {activeSector.category === "architectural"
                      ? "Architectural Style Dossier"
                      : "Commercial Space Dossier"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSector(null)}
                    className="min-h-[40px] border border-[var(--gal-border)] px-3.5 text-xs font-medium hover:border-[var(--gal-jet)]"
                  >
                    Close
                  </button>
                </div>

                <h3
                  id="dossier-title"
                  className="font-display mt-6 text-4xl font-semibold text-[var(--gal-jet)]"
                >
                  {activeSector.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--gal-dusty)]">
                  {activeSector.summary}
                </p>

                <dl className="mt-8 space-y-5 border-t border-[var(--gal-border)] pt-6">
                  <div>
                    <dt className="font-mono-spec text-xs text-[var(--gal-muted)]">
                      Climate &amp; Ecological Adaptation
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[var(--gal-jet)]">
                      {activeSector.climateAdaptation}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-xs text-[var(--gal-muted)]">
                      Structural Execution Focus
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[var(--gal-jet)]">
                      {activeSector.structuralFocus}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--gal-border)] pt-5">
                <button
                  type="button"
                  onClick={() => onToggleSector(activeSector.title)}
                  className="min-h-[44px] flex-1 bg-[var(--gal-jet)] px-5 text-sm font-medium text-[var(--gal-bone)] hover:bg-[var(--gal-dusty)]"
                >
                  {selectedSectors.includes(activeSector.title)
                    ? "Remove from Inquiry"
                    : "Attach to Project Inquiry"}
                </button>
                <a
                  href="#inquire"
                  onClick={() => setActiveSector(null)}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[var(--gal-jet)] px-5 text-sm font-medium text-[var(--gal-jet)] hover:bg-[var(--gal-stone)]"
                >
                  Go to Inquiry
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
