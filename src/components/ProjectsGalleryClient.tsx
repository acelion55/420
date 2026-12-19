"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CLIMATE_SOLUTIONS,
  COMMERCIAL_SPACES,
  PROJECT_PORTFOLIO_CATEGORIES,
} from "@/lib/groupData";
import { TextReveal } from "@/components/TextReveal";

const FILTERS = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
  "Retail",
  "Fashion & Flagship Stores",
  "Institutional",
  "Entertainment",
];

export function ProjectsGalleryClient() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? PROJECT_PORTFOLIO_CATEGORIES
      : PROJECT_PORTFOLIO_CATEGORIES.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] py-16 text-white lg:py-24">
        <img
          src="/images/commercial-flagship-atrium.jpg"
          alt="Double-height flagship commercial showroom and neo-classical stone arches"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141516] via-[#141516]/85 to-[#141516]/40" />

        <div className="ro-container relative z-10">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            Projects &amp; Specialized Commercial Spaces
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text="Residential, Commercial, Hospitality & Institutional"
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Delivered through coordinated architecture, material manufacturing and supply,
            and on-ground construction execution across diverse building typologies.
          </p>
        </div>
      </section>

      {/* Filterable Portfolio Typologies */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-5 border-b border-[#d4d4d4] pb-6">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Explore by Sector
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Project Categories & Typologies"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] px-3.5 py-1.5 font-display-condensed text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                    activeFilter === filter
                      ? "bg-[var(--ro-crimson)] text-white"
                      : "border border-[#cfcfcf] bg-white text-[var(--ro-dark)] hover:border-[var(--ro-dark)]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="ro-reveal-block flex flex-col overflow-hidden border border-[#d8d8d8] bg-white"
              >
                <div className="relative h-56 overflow-hidden bg-[var(--ro-dark)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-[var(--ro-dark)]/90 px-2.5 py-1 font-mono-spec text-[10px] uppercase tracking-wider text-white">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display-condensed text-2xl font-extrabold uppercase text-[var(--ro-dark)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#e8e8e8] pt-4">
                    {project.divisions.map((div) => (
                      <span
                        key={div}
                        className="bg-[var(--ro-offwhite)] px-2.5 py-1 font-mono-spec text-[10px] uppercase text-[var(--ro-dark)]"
                      >
                        {div}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Formats */}
      <section className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#e2e2e2] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Target Commercial Spaces
            </p>
            <h2 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl">
              Fashion Houses, Studios, Flagship Stores, Showrooms &amp; Malls
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_SPACES.map((space) => (
              <div key={space.title} className="border border-[#dcdcdc] bg-[var(--ro-offwhite)] p-6">
                <p className="font-mono-spec text-[10px] uppercase tracking-wider text-[var(--ro-crimson)]">
                  {space.category}
                </p>
                <h3 className="mt-1 font-display-condensed text-2xl font-bold uppercase text-[var(--ro-dark)]">
                  {space.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ro-gray-800)]">{space.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Climate-Responsive Reference Categories */}
      <section className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Proposed Capability Categories
              </p>
              <h2 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl">
                Weather &amp; Climate-Responsive Design Solutions
              </h2>
            </div>
            <Link
              href="/contact?tab=project"
              className="inline-flex min-h-[42px] items-center justify-center bg-[var(--ro-crimson)] px-6 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson-bright)]"
            >
              Discuss Your Site Climate
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLIMATE_SOLUTIONS.map((c) => (
              <div
                key={c.title}
                className="border border-white/15 bg-[var(--ro-dark-offset)] p-5"
              >
                <h3 className="font-display-condensed text-xl font-bold uppercase text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
