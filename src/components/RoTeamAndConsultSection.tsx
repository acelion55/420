"use client";

import { useState, type FormEvent } from "react";
import { TextReveal } from "@/components/TextReveal";
import { getPublicApiBaseUrl } from "@/lib/api";
import type { InquiryProjectType, TeamGroupRecord } from "@/lib/types";

interface RoTeamAndConsultSectionProps {
  teamDisciplines: TeamGroupRecord[];
  databaseMode: "mongodb" | "fallback";
  materialNames: string[];
  attachedTopics: string[];
  onRemoveTopic: (label: string) => void;
  onClearTopics: () => void;
}

const PROJECT_TYPES: InquiryProjectType[] = [
  "Residential Mansion",
  "Commercial & Retail",
  "Hospitality & Entertainment",
  "Institutional Campus",
  "Materials & Iron Fabrication",
];

const BUDGET_BANDS = [
  "₹1 Cr – ₹5 Cr",
  "₹5 Cr – ₹25 Cr",
  "₹25 Cr+ Landmark / Campus",
  "Materials & Iron Fabrication Supply",
];

const TEAM_IMAGES = [
  "/images/team-studio.jpg",
  "/images/milestone-campus.jpg",
  "/images/courtyard-arches.jpg",
  "/images/materials-craft.jpg",
];

export function RoTeamAndConsultSection({
  teamDisciplines,
  databaseMode,
  materialNames,
  attachedTopics,
  onRemoveTopic,
  onClearTopics,
}: RoTeamAndConsultSectionProps) {
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityOrRegion, setCityOrRegion] = useState("");
  const [projectType, setProjectType] = useState<InquiryProjectType>("Residential Mansion");
  const [estimatedBudgetBand, setEstimatedBudgetBand] = useState<string>(BUDGET_BANDS[0] ?? "₹1 Cr – ₹5 Cr");
  const [projectBrief, setProjectBrief] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      clientName.trim().length < 2 ||
      !email.trim() ||
      phone.trim().length < 7 ||
      cityOrRegion.trim().length < 2 ||
      projectBrief.trim().length < 10
    ) {
      setStatus("error");
      setFeedback(
        "Please provide name (2+ chars), valid email, phone (7+ digits), site city/region, and a brief of at least 10 characters."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const selectedMaterials = attachedTopics.filter((item) => materialNames.includes(item));
    const selectedSectors = attachedTopics.filter((item) => !materialNames.includes(item));

    try {
      const response = await fetch(`${getPublicApiBaseUrl()}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: clientName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          cityOrRegion: cityOrRegion.trim(),
          projectType,
          selectedSectors,
          selectedMaterials,
          estimatedBudgetBand,
          projectBrief: projectBrief.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.receipt) {
        const firstFieldMsg = payload?.fieldErrors
          ? Object.values(payload.fieldErrors).flat().find(Boolean)
          : null;
        throw new Error(
          typeof firstFieldMsg === "string"
            ? firstFieldMsg
            : payload?.error ?? "Unable to save inquiry right now."
        );
      }

      setStatus("success");
      const modeNote =
        payload.receipt.storageMode === "mongodb"
          ? "saved directly to Hariom MongoDB ledger"
          : "logged by Hariom studio backend";
      setFeedback(
        `Consultation dossier ${payload.receipt.referenceCode} ${modeNote}. Our lead architects will reach out shortly.`
      );
      setClientName("");
      setEmail("");
      setPhone("");
      setCityOrRegion("");
      setProjectBrief("");
      onClearTopics();
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Connection error reaching Hariom inquiry service."
      );
    }
  };

  return (
    <>
      {/* SECTION 8: Our Team Disciplines — modeled on r-o.com news-post-swiper horizontal card grid */}
      <section id="team-and-practice" className="bg-white py-14 text-[var(--ro-dark)] lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e5e5e5] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Our Team · Soul of Architecture &amp; Real-World Execution
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="20+ Architects · 50+ Civil Engineers · 50+ Interior Designers"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>
            <p className="max-w-md text-sm text-[var(--ro-gray-800)]">
              Supported by Landscape Architects, 3D Visualizers, Material Specialists,
              and Skilled Civil Helpers aligned under unified execution standards.
            </p>
          </div>

          {/* 4-Card Strip with signature right-edge crimson bar from r-o.com Section 8 */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {teamDisciplines.map((member, idx) => (
              <article
                key={member.role}
                className="ro-reveal-block group flex flex-col border border-[#e2e2e2] bg-[var(--ro-offwhite)]"
              >
                <div className="relative h-48 overflow-hidden bg-[var(--ro-dark)]">
                  <img
                    src={TEAM_IMAGES[idx % TEAM_IMAGES.length]}
                    alt={`${member.role} at Hariom Constructions`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Signature r-o.com Section 8 right-edge crimson accent strip */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-3 bg-[var(--ro-crimson)]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono-spec text-sm font-semibold uppercase tracking-wider text-[var(--ro-crimson)]">
                      {member.countLabel}
                    </p>
                    <h3 className="mt-1 font-display-condensed text-2xl font-bold uppercase tracking-wide text-[var(--ro-dark)]">
                      {member.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                      {member.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation & Regional Commitment Banner + Live Form */}
      <section id="consultation" className="bg-[var(--ro-offwhite)] pt-10 text-[var(--ro-dark)]">
        <div className="ro-container">
          <div className="rounded-t-2xl bg-[var(--ro-dark)] px-6 py-12 text-white shadow-xl sm:px-10 lg:px-14 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                  Project Consultation &amp; Material Supply
                </p>
                <TextReveal
                  as="h2"
                  mode="scroll"
                  text="Landing Your Imagination on the Earth"
                  className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
                />
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  Discuss your residential mansion, hospitality venue, institutional campus,
                  or custom stone and dusty/jet-black iron fabrication scope directly with
                  Hariom Constructions.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5 font-mono-spec text-xs text-white/80">
                  <p>Established: 2012 · First Milestone: Manipal University, Jaipur</p>
                  <p>Completed Scale: 300+ Projects · Over ₹2 Billion (₹200+ Crore)</p>
                  <p>
                    Inquiry Storage Mode:{" "}
                    <span className="text-white">
                      {databaseMode === "mongodb" ? "MongoDB Connected" : "API Ready (Local Ledger)"}
                    </span>
                  </p>
                </div>

                {attachedTopics.length > 0 ? (
                  <div className="mt-6 border border-white/20 bg-[var(--ro-dark-offset)] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono-spec text-xs uppercase tracking-wider text-white">
                        Attached Sectors &amp; Materials ({attachedTopics.length})
                      </p>
                      <button
                        type="button"
                        onClick={onClearTopics}
                        className="font-mono-spec text-[11px] uppercase text-white/70 underline hover:text-white"
                      >
                        Clear All
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {attachedTopics.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => onRemoveTopic(topic)}
                          className="inline-flex items-center gap-1.5 bg-[var(--ro-crimson)] px-2.5 py-1 font-mono-spec text-[11px] text-white hover:bg-[var(--ro-crimson-bright)]"
                        >
                          <span>{topic}</span>
                          <span aria-hidden="true">×</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Right Column: Validated Consultation Form aligned with backend createInquirySchema */}
              <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hariom-client-name"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Your Name *
                    </label>
                    <input
                      id="hariom-client-name"
                      type="text"
                      required
                      minLength={2}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Raghavendra Singh"
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hariom-client-phone"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="hariom-client-phone"
                      type="tel"
                      required
                      minLength={7}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98290 00000"
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hariom-client-email"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Email Address *
                    </label>
                    <input
                      id="hariom-client-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@organization.in"
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hariom-client-location"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Site City / Region *
                    </label>
                    <input
                      id="hariom-client-location"
                      type="text"
                      required
                      minLength={2}
                      value={cityOrRegion}
                      onChange={(e) => setCityOrRegion(e.target.value)}
                      placeholder="Jaipur / Udaipur / Delhi NCR"
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hariom-project-type"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Project Format
                    </label>
                    <select
                      id="hariom-project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as InquiryProjectType)}
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white focus:border-[var(--ro-crimson)]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="hariom-budget-band"
                      className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                    >
                      Estimated Scale
                    </label>
                    <select
                      id="hariom-budget-band"
                      value={estimatedBudgetBand}
                      onChange={(e) => setEstimatedBudgetBand(e.target.value)}
                      className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white focus:border-[var(--ro-crimson)]"
                    >
                      {BUDGET_BANDS.map((band) => (
                        <option key={band} value={band}>
                          {band}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hariom-project-message"
                    className="block font-mono-spec text-xs uppercase tracking-wider text-white/80"
                  >
                    Architectural Scope &amp; Material Requirements *
                  </label>
                  <textarea
                    id="hariom-project-message"
                    rows={4}
                    required
                    minLength={10}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Share plot size, target climate conditions, desired architectural style, or custom stone/ironwork details..."
                    className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                  />
                </div>

                {feedback ? (
                  <p
                    role="status"
                    className={`border px-4 py-3 text-sm ${
                      status === "success"
                        ? "border-emerald-500/50 bg-emerald-950/60 text-emerald-200"
                        : "border-red-400/50 bg-red-950/60 text-red-200"
                    }`}
                  >
                    {feedback}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)] disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting"
                    ? "Submitting Consultation Brief..."
                    : "Initiate Project Consultation"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
