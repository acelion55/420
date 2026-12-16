import { getPublicApiBaseUrl } from "@/lib/api";
import { COMPANY_MILESTONES } from "@/lib/types";

export function GalleryFooter() {
  const apiBaseUrl = getPublicApiBaseUrl();

  return (
    <footer className="dark-band bg-[var(--gal-jet)] px-5 py-10 text-[var(--gal-bone)] sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 border-b border-[var(--gal-border-dark)] pb-8">
        <div>
          <p className="font-display text-2xl font-semibold">
            {COMPANY_MILESTONES.name}
          </p>
          <p className="mt-1 text-xs text-[#C7C3BA]">{COMPANY_MILESTONES.tagline}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-xs text-[#D4D0C7]">
          <a href="#archive" className="hover:text-[var(--gal-bone)]">
            Work Archive
          </a>
          <a href="#materials" className="hover:text-[var(--gal-bone)]">
            Craft &amp; Materials
          </a>
          <a href="#practice" className="hover:text-[var(--gal-bone)]">
            Practice
          </a>
          <a href="#inquire" className="hover:text-[var(--gal-bone)]">
            Inquire
          </a>
          <a
            href={`${apiBaseUrl}/api/health`}
            target="_blank"
            rel="noreferrer"
            className="font-mono-spec hover:text-[var(--gal-bone)]"
          >
            /api/health
          </a>
        </nav>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 pt-6 font-mono-spec text-[11px] text-[#9E9990]">
        <span>
          Est. {COMPANY_MILESTONES.established} · First Milestone:{" "}
          {COMPANY_MILESTONES.firstMilestone}
        </span>
        <span>
          {COMPANY_MILESTONES.projectsCompleted} Projects ·{" "}
          {COMPANY_MILESTONES.executionValue} ({COMPANY_MILESTONES.executionValueAlt})
        </span>
      </div>
    </footer>
  );
}
