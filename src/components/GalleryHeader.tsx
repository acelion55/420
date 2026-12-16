"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface GalleryHeaderProps {
  selectedCount: number;
}

const NAV_LINKS = [
  { href: "#archive", label: "Work" },
  { href: "#materials", label: "Craft & Materials" },
  { href: "#practice", label: "Practice" },
  { href: "#inquire", label: "Inquire" },
] as const;

export function GalleryHeader({ selectedCount }: GalleryHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--gal-border)] bg-[var(--gal-bone)] text-[var(--gal-jet)]"
          : "bg-transparent text-[var(--gal-bone)]"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-3 tracking-tight"
        >
          <span className="font-display text-2xl font-semibold">
            Hariom Constructions
          </span>
          <span
            className={`hidden font-mono-spec text-xs sm:inline ${
              scrolled ? "text-[var(--gal-muted)]" : "text-[#D7D4CC]"
            }`}
          >
            Est. 2012
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium transition-opacity hover:opacity-70"
            >
              {item.label}
              {item.href === "#inquire" && selectedCount > 0 ? (
                <span
                  className={`ml-2 font-mono-spec px-1.5 py-0.5 text-[11px] ${
                    scrolled
                      ? "bg-[var(--gal-jet)] text-[var(--gal-bone)]"
                      : "bg-[var(--gal-bone)] text-[var(--gal-jet)]"
                  }`}
                >
                  {selectedCount}
                </span>
              ) : null}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="gallery-mobile-menu"
          className="inline-flex min-h-[44px] items-center border border-current px-4 text-xs font-medium md:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="gallery-mobile-menu"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--gal-border)] bg-[var(--gal-bone)] text-[var(--gal-jet)] md:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--gal-border)] px-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium"
                >
                  <span>{item.label}</span>
                  {item.href === "#inquire" && selectedCount > 0 ? (
                    <span className="font-mono-spec text-xs">{selectedCount}</span>
                  ) : null}
                </a>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
