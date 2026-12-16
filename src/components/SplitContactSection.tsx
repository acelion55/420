"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getPublicApiBaseUrl } from "@/lib/api";
import type { InquiryProjectType } from "@/lib/types";
import { TextReveal } from "@/components/TextReveal";

interface SplitContactSectionProps {
  selectedSectors: string[];
  selectedMaterials: string[];
  onToggleSector: (title: string) => void;
  onToggleMaterial: (name: string) => void;
  onClearSelections: () => void;
  databaseMode: "mongodb" | "fallback";
}

interface ReceiptState {
  referenceCode: string;
  clientName: string;
  projectType: string;
  cityOrRegion: string;
  storageMode: "mongodb" | "fallback";
}

const PROJECT_TYPES: InquiryProjectType[] = [
  "Residential Mansion",
  "Commercial & Retail",
  "Hospitality & Entertainment",
  "Institutional Campus",
  "Materials & Iron Fabrication",
];

const BUDGET_BANDS = [
  "₹50 Lakh – ₹2 Crore",
  "₹2 Crore – ₹10 Crore",
  "₹10 Crore – ₹50 Crore",
  "₹50 Crore+ (Large Estate / Campus)",
  "Material Supply / Custom Fabrication Only",
];

export function SplitContactSection({
  selectedSectors,
  selectedMaterials,
  onToggleSector,
  onToggleMaterial,
  onClearSelections,
  databaseMode,
}: SplitContactSectionProps) {
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityOrRegion, setCityOrRegion] = useState("");
  const [projectType, setProjectType] = useState<InquiryProjectType>("Residential Mansion");
  const [estimatedBudgetBand, setEstimatedBudgetBand] = useState(BUDGET_BANDS[1] ?? "");
  const [projectBrief, setProjectBrief] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);

  const apiBaseUrl = getPublicApiBaseUrl();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch(`${apiBaseUrl}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          email,
          phone,
          cityOrRegion,
          projectType,
          selectedSectors,
          selectedMaterials,
          estimatedBudgetBand,
          projectBrief,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        fieldErrors?: Record<string, string[]>;
        receipt?: ReceiptState;
      };

      if (!response.ok || !data.receipt) {
        setErrorMessage(data.error ?? "Review the highlighted fields and submit again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setReceipt(data.receipt);
      setClientName("");
      setEmail("");
      setPhone("");
      setCityOrRegion("");
      setProjectBrief("");
      onClearSelections();
    } catch {
      setErrorMessage(
        "Unable to connect to the Node.js backend API. Confirm port 5000 is running."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="inquire"
      className="border-b border-[var(--gal-border)] bg-[var(--gal-bone)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div data-text-reveal>
              <p className="font-mono-spec text-xs text-[var(--gal-muted)]">
                New Commissions &amp; Material Inquiries
              </p>
              <TextReveal
                as="h2"
                text="Start a conversation with our studio."
                className="font-display mt-2 text-3xl font-semibold leading-[1.06] text-[var(--gal-jet)] sm:text-5xl"
              />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--gal-dusty)]">
                Share your plot location, building typology, or custom stone and iron
                requirements. Inquiries log directly to our Node.js &amp; MongoDB desk.
              </p>
            </div>

            <div className="mt-8 border-t border-[var(--gal-border)] pt-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono-spec text-xs text-[var(--gal-jet)]">
                  Attached Archive Selections ({selectedSectors.length + selectedMaterials.length})
                </h3>
                {selectedSectors.length > 0 || selectedMaterials.length > 0 ? (
                  <button
                    type="button"
                    onClick={onClearSelections}
                    className="text-xs text-[var(--gal-muted)] underline"
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              {selectedSectors.length === 0 && selectedMaterials.length === 0 ? (
                <p className="mt-2 text-xs text-[var(--gal-muted)]">
                  Attach any architectural style, commercial format, or material spec above
                  to pre-tag your brief.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedSectors.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onToggleSector(item)}
                      className="bg-[var(--gal-jet)] px-3 py-1.5 text-xs font-medium text-[var(--gal-bone)]"
                    >
                      {item} ×
                    </button>
                  ))}
                  {selectedMaterials.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onToggleMaterial(item)}
                      className="bg-[var(--gal-moss)] px-3 py-1.5 text-xs font-medium text-[var(--gal-bone)]"
                    >
                      {item} ×
                    </button>
                  ))}
                </div>
              )}

              <p className="font-mono-spec mt-6 text-xs text-[var(--gal-muted)]">
                Persistence:{" "}
                {databaseMode === "mongodb"
                  ? "MongoDB connected"
                  : "Fallback store (start MongoDB to persist)"}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {receipt ? (
                <motion.div
                  key="receipt"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="border border-[var(--gal-jet)] bg-[var(--gal-white)] p-8"
                >
                  <p className="font-mono-spec text-xs text-[var(--gal-moss)]">
                    Inquiry Logged ({receipt.storageMode})
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-semibold text-[var(--gal-jet)]">
                    Reference {receipt.referenceCode}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--gal-dusty)]">
                    Thank you, {receipt.clientName}. Your {receipt.projectType} brief for{" "}
                    {receipt.cityOrRegion} has been recorded for our architectural and
                    engineering review.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 min-h-[44px] bg-[var(--gal-jet)] px-6 text-sm font-medium text-[var(--gal-bone)]"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[var(--gal-border)] bg-[var(--gal-white)] p-6 sm:p-8"
                >
                  {errorMessage ? (
                    <div
                      role="alert"
                      className="mb-5 border border-[#7F1D1D] bg-[#FEF2F2] px-4 py-3 text-sm text-[#7F1D1D]"
                    >
                      {errorMessage}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="clientName"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Name
                      </label>
                      <input
                        id="clientName"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Full name"
                        aria-invalid={Boolean(fieldErrors.clientName)}
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] placeholder:text-[var(--gal-muted)] focus:border-[var(--gal-jet)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98000 00000"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] placeholder:text-[var(--gal-muted)] focus:border-[var(--gal-jet)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] placeholder:text-[var(--gal-muted)] focus:border-[var(--gal-jet)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cityOrRegion"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Site City or Region
                      </label>
                      <input
                        id="cityOrRegion"
                        type="text"
                        value={cityOrRegion}
                        onChange={(e) => setCityOrRegion(e.target.value)}
                        placeholder="Jaipur, Rajasthan"
                        aria-invalid={Boolean(fieldErrors.cityOrRegion)}
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] placeholder:text-[var(--gal-muted)] focus:border-[var(--gal-jet)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Project Typology
                      </label>
                      <select
                        id="projectType"
                        value={projectType}
                        onChange={(e) =>
                          setProjectType(e.target.value as InquiryProjectType)
                        }
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] focus:border-[var(--gal-jet)] focus:outline-none"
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
                        htmlFor="estimatedBudgetBand"
                        className="block text-xs font-medium text-[var(--gal-jet)]"
                      >
                        Execution Scale
                      </label>
                      <select
                        id="estimatedBudgetBand"
                        value={estimatedBudgetBand}
                        onChange={(e) => setEstimatedBudgetBand(e.target.value)}
                        className="mt-1 min-h-[44px] w-full border-b border-[var(--gal-border)] bg-transparent text-sm text-[var(--gal-jet)] focus:border-[var(--gal-jet)] focus:outline-none"
                      >
                        {BUDGET_BANDS.map((band) => (
                          <option key={band} value={band}>
                            {band}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="projectBrief"
                      className="block text-xs font-medium text-[var(--gal-jet)]"
                    >
                      Project Brief &amp; Site Notes
                    </label>
                    <textarea
                      id="projectBrief"
                      rows={3}
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                      placeholder="Plot dimensions, climate notes, or custom stone/iron needs..."
                      aria-invalid={Boolean(fieldErrors.projectBrief)}
                      className="mt-1 w-full border-b border-[var(--gal-border)] bg-transparent py-2 text-sm text-[var(--gal-jet)] placeholder:text-[var(--gal-muted)] focus:border-[var(--gal-jet)] focus:outline-none"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="min-h-[44px] bg-[var(--gal-jet)] px-7 text-sm font-medium text-[var(--gal-bone)] transition-colors hover:bg-[var(--gal-dusty)] disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : "Submit Project Inquiry"}
                    </button>
                    <span className="font-mono-spec text-xs text-[var(--gal-muted)]">
                      {apiBaseUrl}/api/inquiries
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
