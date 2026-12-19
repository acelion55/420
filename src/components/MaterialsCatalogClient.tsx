"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DIVISIONS,
  MATERIAL_PRODUCTS,
  MATERIAL_WORKFLOW_STEPS,
  type MaterialProductSpec,
} from "@/lib/groupData";
import { TextReveal } from "@/components/TextReveal";

type CategoryFilter = "All" | MaterialProductSpec["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Masonry & Base",
  "Steel & Iron",
  "Site & Paving",
  "Custom Architectural",
];

export function MaterialsCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const filtered =
    selectedCategory === "All"
      ? MATERIAL_PRODUCTS
      : MATERIAL_PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Division 01 Hero */}
      <section className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] py-16 text-white lg:py-24">
        <img
          src="/images/materials-craft.jpg"
          alt="Construction masonry blocks, cut stone, and structural materials"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141516] via-[#141516]/85 to-[#141516]/45" />

        <div className="ro-container relative z-10">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            {DIVISIONS.materials.code}
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text={DIVISIONS.materials.companyName}
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 font-mono-spec text-xs uppercase tracking-[0.16em] text-[var(--ro-crimson)] sm:text-sm">
            {DIVISIONS.materials.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {DIVISIONS.materials.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact?tab=material"
              className="inline-flex min-h-[46px] items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
            >
              Request Material Supply Quote
            </Link>
            <a
              href="#catalog"
              className="inline-flex min-h-[46px] items-center justify-center border border-white/45 px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Browse Products &amp; Materials
            </a>
          </div>
        </div>
      </section>

      {/* Main Activities */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Operational Responsibility
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Six Core Material & Supply Activities"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-[var(--ro-gray-800)] sm:text-base">
                Ensuring construction sites managed by The Dusk receive verified materials,
                custom architectural fabrication, and dependable inventory control from foundation
                pour through final façade detailing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {DIVISIONS.materials.activities.map((activity, idx) => (
                <div
                  key={activity}
                  className="ro-reveal-block border border-[#d9d9d9] bg-white p-5"
                >
                  <p className="font-mono-spec text-xs font-medium text-[var(--ro-crimson)]">
                    0{idx + 1}
                  </p>
                  <p className="mt-2 font-display-condensed text-xl font-bold uppercase tracking-wide text-[var(--ro-dark)]">
                    {activity}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Product Catalog */}
      <section id="catalog" className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-6 border-b border-[#e2e2e2] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Products &amp; Materials Catalog
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Cement, Blocks, Stones, Steel, Iron & Paving"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                    selectedCategory === category
                      ? "bg-[var(--ro-crimson)] text-white"
                      : "border border-[#cfcfcf] bg-[var(--ro-offwhite)] text-[var(--ro-dark)] hover:border-[var(--ro-dark)]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isDark = Boolean(item.darkCard);
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col overflow-hidden border transition-colors ${
                    isDark
                      ? "border-[var(--ro-dark)] bg-[var(--ro-dark-offset)] text-white"
                      : "border-[#dcdcdc] bg-[var(--ro-offwhite)] text-[var(--ro-dark)]"
                  }`}
                >
                  <div className="relative h-48 overflow-hidden bg-[var(--ro-dark)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 bg-[var(--ro-crimson)] px-2.5 py-1 font-mono-spec text-[10px] uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display-condensed text-2xl font-extrabold uppercase tracking-wide">
                        {item.name}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDark ? "text-white/80" : "text-[var(--ro-gray-800)]"
                        }`}
                      >
                        {item.summary}
                      </p>
                      <p
                        className={`mt-3 font-mono-spec text-[11px] ${
                          isDark ? "text-white/65" : "text-[var(--ro-gray-800)]"
                        }`}
                      >
                        {item.supplyNote}
                      </p>
                      <ul className="mt-4 space-y-1 text-xs">
                        {item.keyUses.map((use) => (
                          <li
                            key={use}
                            className={`flex items-center gap-2 ${
                              isDark ? "text-white/85" : "text-[var(--ro-dark)]"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 shrink-0 bg-[var(--ro-crimson)]" />
                            <span>{use}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/contact?tab=material&item=${encodeURIComponent(item.name)}`}
                      className={`mt-6 inline-flex min-h-[42px] items-center justify-center font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                        isDark
                          ? "border border-white/30 text-white hover:border-[var(--ro-crimson)] hover:bg-[var(--ro-crimson)]"
                          : "border border-[var(--ro-dark)] text-[var(--ro-dark)] hover:bg-[var(--ro-dark)] hover:text-white"
                      }`}
                    >
                      Inquire for {item.name}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supply Workflow */}
      <section id="workflow" className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="border-b border-white/15 pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Integrated Supply Pipeline
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="From Specification to Site Handover at The Dusk"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={step.title}
                className="ro-reveal-block border border-white/15 bg-[var(--ro-dark-offset)] p-6"
              >
                <p className="font-mono-spec text-xs uppercase tracking-wider text-[var(--ro-crimson)]">
                  Step 0{idx + 1}
                </p>
                <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Independent Division Switcher Footer Band */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
            <p className="text-sm text-white/80">
              Explore the other two independent divisions in the Hari Om Group ecosystem:
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/architects"
                className="border border-white/35 px-5 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[var(--ro-dark)]"
              >
                02 · Architects &amp; Engineers
              </Link>
              <Link
                href="/construction"
                className="bg-[var(--ro-crimson)] px-5 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson-bright)]"
              >
                03 · The Dusk Construction
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
