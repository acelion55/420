"use client";

import Image from "next/image";
import { COMPANY_MILESTONES } from "@/lib/types";
import { TextReveal } from "@/components/TextReveal";

export function GalleryHeroSection() {
  return (
    <section
      id="top"
      data-gallery-hero
      className="relative flex h-[92svh] min-h-[600px] flex-col justify-end overflow-hidden bg-[var(--gal-jet)] text-[var(--gal-bone)]"
    >
      <Image
        src="/images/hero-estate.jpg"
        alt="Hariom Constructions neo-classical sandstone and timber estate framed by native vegetation"
        width={1600}
        height={900}
        priority
        fetchPriority="high"
        data-hero-parallax
        className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(17,17,16,0.48) 0%, rgba(17,17,16,0.12) 45%, rgba(17,17,16,0.82) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="hero-text-reveal-line text-sm font-medium text-[#DEDAD1]">
              {COMPANY_MILESTONES.tagline}
            </p>
            <TextReveal
              as="h1"
              mode="hero"
              text="Timeless structures shaped by geography and heritage."
              className="font-display mt-3 text-4xl font-semibold leading-[1.02] tracking-tight text-[var(--gal-bone)] sm:text-6xl lg:text-[4.5rem]"
            />
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
            <p className="max-w-sm text-sm leading-relaxed text-[#E3E0D8]">
              From private residential mansions to institutional campuses and commercial
              landmarks—engineered to thrive in harsh climates without harming the ecosystem.
            </p>
            <a
              href="#archive"
              className="inline-flex min-h-[44px] items-center border border-[var(--gal-bone)] px-6 text-xs font-medium text-[var(--gal-bone)] transition-colors hover:bg-[var(--gal-bone)] hover:text-[var(--gal-jet)]"
            >
              Explore Built Archive
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
