"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  MaterialItemRecord,
  TeamGroupRecord,
  WorkSectorRecord,
} from "@/lib/types";
import { GalleryHeader } from "@/components/GalleryHeader";
import { GalleryHeroSection } from "@/components/GalleryHeroSection";
import { MasonryArchiveSection } from "@/components/MasonryArchiveSection";
import { MaterialCraftSpread } from "@/components/MaterialCraftSpread";
import { StudioPracticeBand } from "@/components/StudioPracticeBand";
import { SplitContactSection } from "@/components/SplitContactSection";
import { GalleryFooter } from "@/components/GalleryFooter";

gsap.registerPlugin(ScrollTrigger);

interface HariomClientExperienceProps {
  workSectors: WorkSectorRecord[];
  materials: MaterialItemRecord[];
  teamDisciplines: TeamGroupRecord[];
  databaseMode: "mongodb" | "fallback";
}

export function HariomClientExperience({
  workSectors,
  materials,
  teamDisciplines,
  databaseMode,
}: HariomClientExperienceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);

  useEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion ?? false;
        if (reduceMotion) return;

        // 1. Hero masked text reveal
        const heroWords = gsap.utils.toArray<HTMLElement>(".hero-text-reveal-word");
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            yPercent: 115,
            autoAlpha: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: 0.045,
            clearProps: "transform,visibility,opacity",
          });
        }

        const heroLines = gsap.utils.toArray<HTMLElement>(".hero-text-reveal-line");
        if (heroLines.length > 0) {
          gsap.from(heroLines, {
            yPercent: 105,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,visibility,opacity",
          });
        }

        // 2. Gentle hero backdrop parallax on scroll
        const heroSection = rootElement.querySelector<HTMLElement>("[data-gallery-hero]");
        const heroImg = rootElement.querySelector<HTMLElement>("[data-hero-parallax]");
        if (heroSection && heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.06, yPercent: 0 },
            {
              scale: 1,
              yPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // 3. Scroll-triggered masked TextReveal
        gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((container) => {
          const words = container.querySelectorAll<HTMLElement>(".scroll-text-reveal-word");
          const lines = container.querySelectorAll<HTMLElement>(".scroll-text-reveal-line");
          const targets = [...Array.from(words), ...Array.from(lines)];
          if (targets.length === 0) return;

          gsap.from(targets, {
            yPercent: 115,
            autoAlpha: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: words.length > 0 ? 0.04 : 0.08,
            clearProps: "transform,visibility,opacity",
            scrollTrigger: {
              trigger: container,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 4. Staggered gallery plate reveal on scroll
        gsap.utils.toArray<HTMLElement>(".masonry-plate").forEach((plate) => {
          gsap.from(plate, {
            y: 26,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,visibility,opacity",
            scrollTrigger: {
              trigger: plate,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 5. Metric count-ups
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count ?? 0);
          const from = Number(el.dataset.from ?? 0);
          const suffix = el.dataset.suffix ?? "";
          const state = { val: from };

          gsap.to(state, {
            val: target,
            duration: 1.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(state.val)}${suffix}`;
            },
          });
        });
      },
      rootRef
    );

    return () => {
      mm.revert();
    };
  }, []);

  function toggleSector(title: string) {
    setSelectedSectors((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  function toggleMaterial(name: string) {
    setSelectedMaterials((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }

  function clearSelections() {
    setSelectedSectors([]);
    setSelectedMaterials([]);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef}>
        <GalleryHeader
          selectedCount={selectedSectors.length + selectedMaterials.length}
        />
        <main>
          <GalleryHeroSection />
          <MasonryArchiveSection
            sectors={workSectors}
            selectedSectors={selectedSectors}
            onToggleSector={toggleSector}
          />
          <MaterialCraftSpread
            materials={materials}
            selectedMaterials={selectedMaterials}
            onToggleMaterial={toggleMaterial}
          />
          <StudioPracticeBand disciplines={teamDisciplines} />
          <SplitContactSection
            selectedSectors={selectedSectors}
            selectedMaterials={selectedMaterials}
            onToggleSector={toggleSector}
            onToggleMaterial={toggleMaterial}
            onClearSelections={clearSelections}
            databaseMode={databaseMode}
          />
        </main>
        <GalleryFooter />
      </div>
    </MotionConfig>
  );
}
