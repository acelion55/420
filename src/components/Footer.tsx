import { getPublicApiBaseUrl } from "@/lib/api";
import { COMPANY_MILESTONES } from "@/lib/types";

export function Footer() {
  const apiBaseUrl = getPublicApiBaseUrl();

  return (
    <footer className="dark-section bg-[var(--arch-jet)] px-5 py-8 text-[var(--arch-chalk)] sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--arch-rule-dark)] pb-6">
        <div>
          <p className="font-display text-2xl font-semibold text-[var(--arch-chalk)]">
            {COMPANY_MILESTONES.name}
          </p>
          <p className="mt-1 text-xs text-[#B8B3AA]">
            {COMPANY_MILESTONES.tagline}
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap gap-5 text-xs text-[#C9C5BD]">
          <a href="#heritage" className="hover:text-[var(--arch-chalk)]">
            Heritage
          </a>
          <a href="#work-track" className="hover:text-[var(--arch-chalk)]">
            Work Track
          </a>
          <a href="#materials" className="hover:text-[var(--arch-chalk)]">
            Materials
          </a>
          <a href="#practice" className="hover:text-[var(--arch-chalk)]">
            Team
          </a>
          <a
            href={`${apiBaseUrl}/api/health`}
            target="_blank"
            rel="noreferrer"
            className="font-mono-spec hover:text-[var(--arch-chalk)]"
          >
            /api/health
          </a>
        </nav>
      </div>

      <div className="font-mono-spec flex flex-wrap items-center justify-between gap-3 pt-5 text-[11px] text-[#9E9990]">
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
