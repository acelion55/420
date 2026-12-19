"use client";

import Link from "next/link";
import { DIVISIONS, GROUP_BRAND } from "@/lib/groupData";

export function GroupFooter() {
  return (
    <footer className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] pt-12 pb-10 text-white">
      <div
        aria-hidden="true"
        className="ro-footer-parallax pointer-events-none mx-auto mb-8 max-w-5xl px-6 opacity-15"
      >
        <svg viewBox="0 0 1200 120" fill="none" className="h-20 w-full">
          <path
            d="M20 110H1180M90 110V52L170 28L250 52V110M310 110V36H520V110M560 110V62C560 32 615 16 670 16C725 16 780 32 780 62V110M840 110V42H1080V110M350 75H480M610 110V68C610 49 638 36 670 36C702 36 730 49 730 68V110"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      <div className="ro-container">
        <div className="grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center bg-[var(--ro-crimson)] font-display-condensed text-xl font-extrabold text-white">
                HO
              </span>
              <div>
                <p className="font-display-condensed text-2xl font-extrabold uppercase tracking-[0.14em] text-white">
                  {GROUP_BRAND.parentName}
                </p>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-white/65">
                  {GROUP_BRAND.pillarsLine}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {GROUP_BRAND.ecosystemSummary}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-[42px] items-center justify-center border border-white/40 px-5 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Start an Inquiry
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Independent Divisions
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/materials" className="hover:text-white">
                    {DIVISIONS.materials.companyName}
                  </Link>
                </li>
                <li>
                  <Link href="/architects" className="hover:text-white">
                    {DIVISIONS.architects.companyName}
                  </Link>
                </li>
                <li>
                  <Link href="/construction" className="hover:text-white">
                    {DIVISIONS.construction.companyName}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Group Sitemap
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home · Ecosystem Overview
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About the Group &amp; Journey
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white">
                    Projects &amp; Commercial Spaces
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact Us &amp; Partnerships
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Inquiry Channels
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/contact?tab=project" className="hover:text-white">
                    Project Inquiry
                  </Link>
                </li>
                <li>
                  <Link href="/contact?tab=material" className="hover:text-white">
                    Material Inquiry
                  </Link>
                </li>
                <li>
                  <Link href="/contact?tab=partnership" className="hover:text-white">
                    Business Partnerships
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono-spec text-[11px] text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {GROUP_BRAND.parentName}. All rights reserved.</p>
          <p>First Major Milestone Cited: {GROUP_BRAND.firstMilestone} · Est. {GROUP_BRAND.established}</p>
        </div>
      </div>
    </footer>
  );
}
