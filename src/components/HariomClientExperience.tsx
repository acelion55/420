"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RoHeader } from "@/components/RoHeader";
import { RoHeroSection } from "@/components/RoHeroSection";
import { RoStatsBar } from "@/components/RoStatsBar";
import { RoMaskedStorySection } from "@/components/RoMaskedStorySection";
import { RoValuesSection } from "@/components/RoValuesSection";
import { RoRecentWorkGallery } from "@/components/RoRecentWorkGallery";
import { RoSectorsAndMaterialsCarousel } from "@/components/RoSectorsAndMaterialsCarousel";
import { RoTeamAndConsultSection } from "@/components/RoTeamAndConsultSection";
import { RoFooter } from "@/components/RoFooter";
import type { MaterialItemRecord, TeamGroupRecord, WorkSectorRecord } from "@/lib/types";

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
  const rootRef = useRef<HTMLDivElement>(null);
  const [attachedTopics, setAttachedTopics] = useState<string[]>([]);

  const handleToggleTopic = useCallback((label: string) => {
    setAttachedTopics((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }, []);

  const handleRemoveTopic = useCallback((label: string) => {
    setAttachedTopics((prev) => prev.filter((item) => item !== label));
  }, []);

  const handleClearTopics = useCallback(() => {
    setAttachedTopics([]);
  }, []);

  const handleSelectSearchItem = useCallback((label: string, targetSectionId: string) => {
    setAttachedTopics((prev) => (prev.includes(label) ? prev : [...prev, label]));
    const target = document.getElementById(targetSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const isReduced = Boolean(context.conditions?.reduced);
        if (isReduced) return;

        // Hero kinetic typography word reveal
        const heroWords = gsap.utils.toArray<HTMLElement>(".hero-text-reveal-word");
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            yPercent: 108,
            opacity: 0,
            duration: 0.72,
            stagger: 0.045,
            ease: "power3.out",
          });
        }

        // Scroll-triggered kinetic typography reveals for section headings
        const scrollHeadings = gsap.utils.toArray<HTMLElement>(
          "[aria-label]:has(.scroll-text-reveal-word)"
        );
        scrollHeadings.forEach((heading) => {
          const words = heading.querySelectorAll<HTMLElement>(".scroll-text-reveal-word");
          if (words.length === 0) return;
          gsap.from(words, {
            yPercent: 105,
            opacity: 0,
            duration: 0.65,
            stagger: 0.035,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Stat count-up animation (2012, 300+, ₹200+ Cr, 120+)
        const statNodes = gsap.utils.toArray<HTMLElement>(".ro-stat-number");
        statNodes.forEach((el) => {
          const targetValue = Number(el.dataset.target ?? 0);
          if (!Number.isFinite(targetValue) || targetValue <= 0) return;
          const startValue = targetValue > 1000 ? 1985 : 0;
          const counter = { val: startValue };
          gsap.to(counter, {
            val: targetValue,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.val));
            },
          });
        });

        // Subtle card & editorial block reveals
        const revealBlocks = gsap.utils.toArray<HTMLElement>(".ro-reveal-block");
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Footer architectural elevation wireframe parallax
        const footerParallax = document.querySelector<HTMLElement>(".ro-footer-parallax");
        if (footerParallax) {
          gsap.fromTo(
            footerParallax,
            { y: 24 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: footerParallax,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }
      },
      rootRef
    );

    return () => mm.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative min-h-screen bg-[var(--ro-white)]">
        <RoHeader
          workSectors={workSectors}
          materials={materials}
          attachedCount={attachedTopics.length}
          onSelectSearchItem={handleSelectSearchItem}
        />

        <main>
          <RoHeroSection />
          <RoStatsBar />
          <RoMaskedStorySection />
          <RoValuesSection />
          <RoRecentWorkGallery
            attachedTopics={attachedTopics}
            onToggleTopic={handleToggleTopic}
          />
          <RoSectorsAndMaterialsCarousel
            workSectors={workSectors}
            materials={materials}
            attachedTopics={attachedTopics}
            onToggleTopic={handleToggleTopic}
          />
          <RoTeamAndConsultSection
            teamDisciplines={teamDisciplines}
            databaseMode={databaseMode}
            materialNames={materials.map((m) => m.name)}
            attachedTopics={attachedTopics}
            onRemoveTopic={handleRemoveTopic}
            onClearTopics={handleClearTopics}
          />
        </main>

        <RoFooter />
      </div>
    </MotionConfig>
  );
}
