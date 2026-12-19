"use client";

import { useState, type FormEvent } from "react";
import { getPublicApiBaseUrl } from "@/lib/api";
import type { InquiryProjectType } from "@/lib/types";
import { DIVISIONS } from "@/lib/groupData";

export type InquiryTab = "project" | "material" | "partnership";

const TAB_CONFIG: Record<
  InquiryTab,
  {
    label: string;
    divisionName: string;
    description: string;
    defaultProjectType: InquiryProjectType;
    briefPlaceholder: string;
  }
> = {
  project: {
    label: "Project Inquiry",
    divisionName: "Hari Om Construction Architects & The Dusk",
    description:
      "Share your residential mansion, commercial hub, hospitality venue, or institutional build scope for integrated planning and ground execution.",
    defaultProjectType: "Residential Mansion",
    briefPlaceholder:
      "Describe site size, location climate, architectural style (timber, modular, parametric, neo-classical), and target timeline...",
  },
  material: {
    label: "Material Inquiry",
    divisionName: DIVISIONS.materials.companyName,
    description:
      "Request cement, blocks, stones, steel & iron products, gates, windows, grills, paving materials, or custom architectural components.",
    defaultProjectType: "Materials & Iron Fabrication",
    briefPlaceholder:
      "List required material categories, approximate quantities, finish expectations (dusty/jet-black iron, dressed stone), and delivery location...",
  },
  partnership: {
    label: "Business Partnerships",
    divisionName: "Hari Om Group",
    description:
      "Connect with Hari Om Group regarding manufacturing partnerships, institutional collaboration, subcontractor coordination, or development ventures.",
    defaultProjectType: "Commercial & Retail",
    briefPlaceholder:
      "Outline your organization, proposed collaboration across design, material supply, or execution, and preferred contact schedule...",
  },
};

const PROJECT_TYPE_OPTIONS: InquiryProjectType[] = [
  "Residential Mansion",
  "Commercial & Retail",
  "Hospitality & Entertainment",
  "Institutional Campus",
  "Materials & Iron Fabrication",
];

const BUDGET_OPTIONS = [
  "₹1 Cr – ₹5 Cr",
  "₹5 Cr – ₹25 Cr",
  "₹25 Cr+ Landmark / Campus",
  "Materials & Iron Fabrication Supply",
];

interface ContactPortalProps {
  initialTab?: InquiryTab;
  initialItem?: string;
}

export function ContactPortal({ initialTab = "project", initialItem = "" }: ContactPortalProps) {
  const [activeTab, setActiveTab] = useState<InquiryTab>(initialTab);
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityOrRegion, setCityOrRegion] = useState("");
  const [projectType, setProjectType] = useState<InquiryProjectType>(
    TAB_CONFIG[initialTab].defaultProjectType
  );
  const [estimatedBudgetBand, setEstimatedBudgetBand] = useState<string>(
    initialTab === "material" ? "Materials & Iron Fabrication Supply" : "₹1 Cr – ₹5 Cr"
  );
  const [projectBrief, setProjectBrief] = useState(
    initialItem ? `Interested in: ${initialItem}.\n` : ""
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const currentTab = TAB_CONFIG[activeTab];

  const handleTabChange = (nextTab: InquiryTab) => {
    setActiveTab(nextTab);
    setProjectType(TAB_CONFIG[nextTab].defaultProjectType);
    if (nextTab === "material") {
      setEstimatedBudgetBand("Materials & Iron Fabrication Supply");
    }
    setStatus("idle");
    setFeedback("");
  };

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
      setFeedback("Complete all required fields (name, email, phone, city/region, and a 10+ character brief).");
      return;
    }

    setStatus("submitting");
    setFeedback("");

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
          selectedSectors: activeTab === "partnership" ? ["Business Partnership"] : [],
          selectedMaterials: initialItem && activeTab === "material" ? [initialItem] : [],
          estimatedBudgetBand,
          projectBrief: `[${currentTab.label} · ${currentTab.divisionName}]\n${projectBrief.trim()}`,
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
      setFeedback(
        `Inquiry ${payload.receipt.referenceCode} logged (${
          payload.receipt.storageMode === "mongodb" ? "MongoDB ledger" : "backend API store"
        }). Routed to ${currentTab.divisionName}.`
      );
      setClientName("");
      setEmail("");
      setPhone("");
      setCityOrRegion("");
      setProjectBrief("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Could not reach the inquiry API right now."
      );
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left Column: Division Routing Guide */}
      <div className="lg:col-span-5">
        <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
          Direct Inquiry Routing
        </p>
        <h2 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl">
          Connect With the Right Division
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ro-gray-800)] sm:text-base">
          Choose the inquiry track that matches your requirement — architectural planning,
          material manufacturing &amp; supply, construction execution by The Dusk, or
          group-level business partnerships.
        </p>

        <div className="mt-6 space-y-3">
          {(["project", "material", "partnership"] as InquiryTab[]).map((tabKey) => {
            const cfg = TAB_CONFIG[tabKey];
            const active = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => handleTabChange(tabKey)}
                className={`w-full border p-4 text-left transition-colors ${
                  active
                    ? "border-[var(--ro-crimson)] bg-[var(--ro-dark)] text-white"
                    : "border-[#dadada] bg-white text-[var(--ro-dark)] hover:border-[var(--ro-dark)]"
                }`}
              >
                <p
                  className={`font-mono-spec text-[11px] uppercase tracking-wider ${
                    active ? "text-[var(--ro-crimson)]" : "text-[var(--ro-gray-800)]"
                  }`}
                >
                  {cfg.divisionName}
                </p>
                <p className="mt-1 font-display-condensed text-xl font-bold uppercase tracking-wide">
                  {cfg.label}
                </p>
                <p
                  className={`mt-1 text-xs leading-snug ${
                    active ? "text-white/80" : "text-[var(--ro-gray-800)]"
                  }`}
                >
                  {cfg.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Live Inquiry Form */}
      <div className="lg:col-span-7">
        <div className="border border-[#d8d8d8] bg-[var(--ro-dark)] p-6 text-white sm:p-10">
          <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[var(--ro-crimson)]">
            Active Channel · {currentTab.label}
          </p>
          <p className="mt-1 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
            {currentTab.divisionName}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  minLength={7}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                />
              </div>
              <div>
                <label htmlFor="contact-city" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  City / Site Region *
                </label>
                <input
                  id="contact-city"
                  type="text"
                  required
                  minLength={2}
                  value={cityOrRegion}
                  onChange={(e) => setCityOrRegion(e.target.value)}
                  placeholder="Jaipur / Region"
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--ro-crimson)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-type" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  Scope Category
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as InquiryProjectType)}
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white focus:border-[var(--ro-crimson)]"
                >
                  {PROJECT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-scale" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                  Estimated Scale
                </label>
                <select
                  id="contact-scale"
                  value={estimatedBudgetBand}
                  onChange={(e) => setEstimatedBudgetBand(e.target.value)}
                  className="mt-1.5 w-full border border-white/20 bg-[var(--ro-dark-offset)] px-4 py-3 text-sm text-white focus:border-[var(--ro-crimson)]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-brief" className="block font-mono-spec text-xs uppercase tracking-wider text-white/80">
                Requirements &amp; Brief *
              </label>
              <textarea
                id="contact-brief"
                rows={5}
                required
                minLength={10}
                value={projectBrief}
                onChange={(e) => setProjectBrief(e.target.value)}
                placeholder={currentTab.briefPlaceholder}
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
              {status === "submitting" ? "Submitting Inquiry..." : `Submit ${currentTab.label}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
