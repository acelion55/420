"use client";

import Image from "next/image";
import { TextReveal } from "@/components/TextReveal";

interface HeroSectionProps {
  onOpenModal: () => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section
      id="top"
      data-hero
      aria-label="Hero"
      className="relative flex min-h-[640px] h-[100svh] flex-col justify-between overflow-hidden bg-[var(--t-ink)] px-5 pb-5 pt-24 text-[var(--t-paper)] md:pt-28"
    >
      <Image
        src="/images/hero-estate.jpg"
        alt="Neo-classical sandstone and structural timber estate pavilion with matte dusty black iron window frames surrounded by native landscape"
        width={1600}
        height={900}
        priority
        fetchPriority="high"
        data-hero-img
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,11,10,0.68) 0%, rgba(11,11,10,0.22) 38%, rgba(11,11,10,0.18) 54%, rgba(11,11,10,0.82) 100%)",
        }}
      />

      <div className="t-axis bg-[var(--t-paper)]/40" aria-hidden="true" />

      <div
        data-hero-fade
        className="relative z-10 mt-4 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-12 md:gap-5"
      >
        <div className="md:col-span-5">
          <TextReveal
            as="h1"
            mode="hero"
            text="Building with nature."
            className="font-serif-display text-5xl font-normal leading-[0.95] tracking-[-0.03em] text-[var(--t-paper)] sm:text-6xl lg:text-[5rem]"
          />
        </div>

        <div className="flex flex-col gap-5 md:col-span-7 md:pl-5 lg:col-span-5 lg:col-start-6">
          <TextReveal
            as="p"
            mode="hero"
            splitBy="block"
            text="We build timeless structures—from secure dream mansions to ambitious commercial workspaces. Landing your imagination on the earth without harming the ecosystem."
            className="max-w-lg text-base leading-relaxed text-[var(--t-paper)] sm:text-xl"
          />

          <div className="font-mono-label hero-animate flex flex-wrap gap-6 text-xs uppercase tracking-[0.04em]">
            <a href="#materials" className="t-link-line">
              See work &amp; materials
            </a>
            <button type="button" onClick={onOpenModal} className="t-link-line">
              Start a project
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto flex flex-col gap-4">
        <div
          data-hero-fade
          className="font-mono-label grid grid-cols-2 items-end gap-4 text-xs uppercase tracking-[0.04em] md:grid-cols-12 md:gap-5"
        >
          <span className="md:col-span-3">
            300+ projects built
            <br />
            <span className="text-[var(--t-tone-2)]">Over ₹200 Crore executed</span>
          </span>
          <span className="hidden md:col-span-2 md:block">
            Est. 2012
            <br />
            Manipal Jaipur
          </span>
          <span className="hidden flex-wrap gap-4 pl-5 lowercase md:col-span-4 lg:flex">
            <a href="#disciplines" className="underline">
              TIMBER.ARCH
            </a>
            <a href="#sectors" className="underline">
              HERITAGE.ARC
            </a>
            <a href="#materials" className="underline">
              IRON_FORGE.SPEC
            </a>
          </span>
          <span className="text-right md:col-span-3 md:col-start-10">
            Scroll ↓
            <br />
            <span className="text-[var(--t-tone-2)]">Est. 2012 → Present</span>
          </span>
        </div>

        <svg
          data-hero-wm
          viewBox="0 0 1270 240"
          role="img"
          aria-label="HARIOM"
          className="block h-auto w-full text-[var(--t-paper)] will-change-transform"
        >
          <use href="#h-wm" />
        </svg>
      </div>
    </section>
  );
}
