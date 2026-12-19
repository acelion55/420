"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { DIVISIONS } from "@/lib/groupData";

interface DivisionDropdownLink {
  title: string;
  detail: string;
  href: string;
}

interface DivisionNavConfig {
  id: "materials" | "architects" | "construction";
  badge: string;
  label: string;
  companyName: string;
  tagline: string;
  href: string;
  links: DivisionDropdownLink[];
}

const DIVISION_NAV: DivisionNavConfig[] = [
  {
    id: "materials",
    badge: "01",
    label: "Materials",
    companyName: DIVISIONS.materials.companyName,
    tagline: DIVISIONS.materials.tagline,
    href: "/materials",
    links: [
      {
        title: "Products & Materials Catalog",
        detail: "Cement, blocks, stones, steel & iron, gates, windows, grills & paving",
        href: "/materials#catalog",
      },
      {
        title: "Manufacturing & Supply Workflow",
        detail: "Procurement, inventory management, QC & supply to The Dusk",
        href: "/materials#workflow",
      },
      {
        title: "Request Material Inquiry",
        detail: "Bulk project supply or custom architectural material specifications",
        href: "/contact?tab=material",
      },
    ],
  },
  {
    id: "architects",
    badge: "02",
    label: "Architects & Engineers",
    companyName: DIVISIONS.architects.companyName,
    tagline: DIVISIONS.architects.tagline,
    href: "/architects",
    links: [
      {
        title: "Professional Teams",
        detail: "20+ Architects, 50+ Civil Engineers, 50+ Interior Designers & specialists",
        href: "/architects#teams",
      },
      {
        title: "Architectural Specializations",
        detail: "Timber, modular, parametric, retail, interior, hospitality & entertainment",
        href: "/architects#specializations",
      },
      {
        title: "Climate-Responsive Design",
        detail: "Hot & dry, warm & humid, cold & snowy, and monsoon approaches",
        href: "/architects#climate",
      },
    ],
  },
  {
    id: "construction",
    badge: "03",
    label: "Construction & Labour",
    companyName: DIVISIONS.construction.companyName,
    tagline: DIVISIONS.construction.tagline,
    href: "/construction",
    links: [
      {
        title: "On-Ground Teams & Workforce",
        detail: "Labourers, site managers, civil engineers, machinery & safety teams",
        href: "/construction#teams",
      },
      {
        title: "Execution & Site Operations",
        detail: "Structural builds, plumbing, electrical, fire safety & supervision",
        href: "/construction#activities",
      },
      {
        title: "Start a Construction Brief",
        detail: "Coordinate site execution with The Dusk & Hari Om divisions",
        href: "/contact?tab=project",
      },
    ],
  },
];

const SECONDARY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
];

export function GroupHeader({ transparentOverHero = false }: { transparentOverHero?: boolean }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<DivisionNavConfig["id"] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredId(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setHoveredId(null);
    setMobileOpen(false);
  }, [pathname]);

  const activeDropdown = hoveredId
    ? DIVISION_NAV.find((item) => item.id === hoveredId) ?? null
    : null;

  const isSolid = !transparentOverHero || isScrolled || activeDropdown !== null;

  return (
    <>
      <header
        onMouseLeave={() => setHoveredId(null)}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      >
        {/* Top Group Strip */}
        <div className="bg-[var(--ro-crimson)] text-white">
          <div className="ro-container flex min-h-8 items-center justify-between gap-4 py-1 text-[11px]">
            <p className="truncate font-mono-spec uppercase tracking-[0.14em] text-white/95">
              Hari Om Group · Three Independent Divisions. One Integrated Vision.
            </p>
            <div className="hidden items-center gap-4 font-display-condensed text-xs font-bold uppercase tracking-wider sm:flex">
              <Link href="/materials" className="hover:underline underline-offset-4">
                Material Suppliers
              </Link>
              <span aria-hidden="true" className="text-white/45">|</span>
              <Link href="/architects" className="hover:underline underline-offset-4">
                Architects
              </Link>
              <span aria-hidden="true" className="text-white/45">|</span>
              <Link href="/construction" className="hover:underline underline-offset-4">
                The Dusk
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-all duration-300 ${
            isSolid
              ? "border-b border-[#e0e0e0] bg-white text-[var(--ro-dark)] shadow-sm"
              : "bg-gradient-to-b from-[#141516]/90 via-[#141516]/60 to-transparent text-white"
          }`}
        >
          <div className="ro-container flex h-[76px] items-center justify-between gap-4">
            {/* Brand Anchor */}
            <Link
              href="/"
              onMouseEnter={() => setHoveredId(null)}
              className="group flex shrink-0 items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center bg-[var(--ro-crimson)] text-white transition-colors duration-200 group-hover:bg-[var(--ro-dark)]">
                <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path
                    d="M7 30V15.5C7 9.7 11.9 5 18 5C24.1 5 29 9.7 29 15.5V30"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M12.5 30V16.5C12.5 13.5 14.9 11 18 11C21.1 11 23.5 13.5 23.5 16.5V30"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path d="M4 30H32" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display-condensed text-xl font-extrabold uppercase tracking-[0.14em] transition-colors group-hover:text-[var(--ro-crimson)] sm:text-2xl">
                  HARI OM
                </span>
                <span
                  className={`font-mono-spec text-[10px] uppercase tracking-[0.22em] ${
                    isSolid ? "text-[var(--ro-gray-800)]" : "text-white/75"
                  }`}
                >
                  GROUP
                </span>
              </span>
            </Link>

            {/* Primary Independent 3-Division Navigation */}
            <nav
              aria-label="Independent Group Divisions"
              className="hidden items-center gap-1 lg:flex"
            >
              {DIVISION_NAV.map((div) => {
                const isRouteActive = pathname === div.href;
                const isHovered = hoveredId === div.id;
                const isHighlighted = isRouteActive || isHovered;
                return (
                  <Link
                    key={div.id}
                    href={div.href}
                    onMouseEnter={() => setHoveredId(div.id)}
                    onFocus={() => setHoveredId(div.id)}
                    className={`group relative flex h-[76px] items-center gap-2 px-4 transition-colors duration-200 ${
                      isHighlighted
                        ? "text-[var(--ro-crimson)]"
                        : isSolid
                        ? "text-[var(--ro-dark)] hover:text-[var(--ro-crimson)]"
                        : "text-white hover:text-white"
                    }`}
                  >
                    <span
                      className={`font-mono-spec text-[10px] font-medium px-1.5 py-0.5 transition-colors ${
                        isHighlighted
                          ? "bg-[var(--ro-crimson)] text-white"
                          : isSolid
                          ? "bg-[var(--ro-offwhite)] text-[var(--ro-dark)] group-hover:bg-[var(--ro-crimson)] group-hover:text-white"
                          : "bg-white/15 text-white group-hover:bg-[var(--ro-crimson)]"
                      }`}
                    >
                      {div.badge}
                    </span>
                    <span className="font-display-condensed text-base font-bold uppercase tracking-wider">
                      {div.label}
                    </span>
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`h-2.5 w-2.5 transition-transform duration-200 ${
                        isHovered ? "rotate-180 text-[var(--ro-crimson)]" : "opacity-60"
                      }`}
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M2 4.5L6 8.5L10 4.5" />
                    </svg>

                    {/* Animated left-to-right crimson bottom bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2 bottom-0 h-[3px] origin-left bg-[var(--ro-crimson)] transition-transform duration-300 ease-out ${
                        isHighlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Secondary Links + Contact CTA */}
            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-5 xl:flex">
                {SECONDARY_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onMouseEnter={() => setHoveredId(null)}
                      className={`group relative py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "text-[var(--ro-crimson)]"
                          : isSolid
                          ? "text-[var(--ro-dark)] hover:text-[var(--ro-crimson)]"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--ro-crimson)] transition-transform duration-200 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/contact"
                onMouseEnter={() => setHoveredId(null)}
                className="hidden min-h-[40px] items-center justify-center bg-[var(--ro-crimson)] px-5 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--ro-crimson-bright)] sm:inline-flex"
              >
                Contact Us
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-current/30 lg:hidden"
              >
                <span className="flex w-5 flex-col gap-1.5">
                  <span className="block h-0.5 w-full bg-current" />
                  <span className="block h-0.5 w-full bg-current" />
                  <span className="block h-0.5 w-3.5 bg-current" />
                </span>
              </button>
            </div>
          </div>

          {/* Independent Division Hover Mega-Menu */}
          <AnimatePresence>
            {activeDropdown ? (
              <motion.div
                key={activeDropdown.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="hidden border-t border-[#e5e5e5] bg-[var(--ro-offwhite)] text-[var(--ro-dark)] shadow-md lg:block"
              >
                <div className="ro-container py-6">
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ro-crimson)]">
                        Independent Division {activeDropdown.badge}
                      </p>
                      <p className="mt-1 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)]">
                        {activeDropdown.companyName}
                      </p>
                      <p className="mt-1.5 font-mono-spec text-[11px] uppercase tracking-wider text-[var(--ro-gray-800)]">
                        {activeDropdown.tagline}
                      </p>
                      <Link
                        href={activeDropdown.href}
                        className="mt-4 inline-flex items-center bg-[var(--ro-dark)] px-4 py-2 font-display-condensed text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson)]"
                      >
                        Open Full Division Page
                      </Link>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
                      {activeDropdown.links.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          className="group flex flex-col justify-between border border-[#dddddd] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ro-crimson)] hover:shadow-sm"
                        >
                          <div>
                            <p className="font-display-condensed text-base font-bold uppercase tracking-wide text-[var(--ro-dark)] transition-colors group-hover:text-[var(--ro-crimson)]">
                              {sub.title}
                            </p>
                            <p className="mt-1.5 text-xs leading-snug text-[var(--ro-gray-800)]">
                              {sub.detail}
                            </p>
                          </div>
                          <span className="mt-3 font-mono-spec text-[10px] font-medium uppercase tracking-wider text-[var(--ro-crimson)] transition-transform duration-200 group-hover:translate-x-1">
                            View Details
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--ro-dark)] p-6 text-white lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="font-display-condensed text-2xl font-extrabold uppercase tracking-[0.14em]"
                >
                  Hari Om Group
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="border border-white/30 px-3 py-1.5 font-mono-spec text-xs uppercase"
                >
                  Close
                </button>
              </div>

              <p className="mt-6 font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Three Independent Divisions
              </p>
              <nav className="mt-3 flex flex-col gap-3">
                {DIVISION_NAV.map((div) => (
                  <Link
                    key={div.id}
                    href={div.href}
                    onClick={() => setMobileOpen(false)}
                    className="border border-white/15 bg-[var(--ro-dark-offset)] p-4 transition-colors hover:border-[var(--ro-crimson)]"
                  >
                    <p className="font-mono-spec text-[11px] uppercase text-[var(--ro-crimson)]">
                      {div.badge} · {div.companyName}
                    </p>
                    <p className="mt-1 font-display-condensed text-2xl font-bold uppercase tracking-wider text-white">
                      {div.label}
                    </p>
                  </Link>
                ))}
              </nav>

              <p className="mt-7 font-mono-spec text-[11px] uppercase tracking-[0.18em] text-white/55">
                Group Pages
              </p>
              <nav className="mt-3 flex flex-col gap-3">
                {[
                  { label: "Home · Group Overview", href: "/" },
                  { label: "About the Group", href: "/about" },
                  { label: "Projects & Commercial Spaces", href: "/projects" },
                  { label: "Contact & Inquiries", href: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display-condensed text-xl font-bold uppercase tracking-wider text-white/90 hover:text-[var(--ro-crimson)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <p className="mt-8 border-t border-white/10 pt-4 font-mono-spec text-[11px] text-white/60">
              Design. Develop. Supply. Build. · Est. 2012
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
