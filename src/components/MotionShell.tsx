"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GroupHeader } from "@/components/GroupHeader";
import { GroupFooter } from "@/components/GroupFooter";

interface MotionShellProps {
  children: ReactNode;
  transparentHeader?: boolean;
}

export function MotionShell({ children, transparentHeader = false }: MotionShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reduced) return;

        const heroWords = gsap.utils.toArray<HTMLElement>(".hero-text-reveal-word");
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            yPercent: 108,
            opacity: 0,
            duration: 0.72,
            stagger: 0.04,
            ease: "power3.out",
          });
        }

        const scrollHeadings = gsap.utils.toArray<HTMLElement>(
          "[aria-label]:has(.scroll-text-reveal-word)"
        );
        scrollHeadings.forEach((heading) => {
          const words = heading.querySelectorAll<HTMLElement>(".scroll-text-reveal-word");
          if (words.length === 0) return;
          gsap.from(words, {
            yPercent: 105,
            opacity: 0,
            duration: 0.62,
            stagger: 0.032,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 90%",
              once: true,
            },
          });
        });

        const statNodes = gsap.utils.toArray<HTMLElement>(".ro-stat-number");
        statNodes.forEach((el) => {
          const targetValue = Number(el.dataset.target ?? 0);
          if (!Number.isFinite(targetValue) || targetValue <= 0) return;
          const startValue = targetValue > 1000 ? 1985 : 0;
          const counter = { val: startValue };
          gsap.to(counter, {
            val: targetValue,
            duration: 1.35,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.val));
            },
          });
        });

        const revealBlocks = gsap.utils.toArray<HTMLElement>(".ro-reveal-block");
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 90%",
              once: true,
            },
          });
        });

        const footerParallax = document.querySelector<HTMLElement>(".ro-footer-parallax");
        if (footerParallax) {
          gsap.fromTo(
            footerParallax,
            { y: 24 },
            {
              y: -10,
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
      <div ref={rootRef} className="relative min-h-screen bg-white text-[var(--ro-dark)]">
        <GroupHeader transparentOverHero={transparentHeader} />
        <main className={transparentHeader ? "" : "pt-[108px]"}>{children}</main>
        <GroupFooter />
      </div>
    </MotionConfig>
  );
}
