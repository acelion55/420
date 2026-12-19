import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { TextReveal } from "@/components/TextReveal";
import { ContactPortal, type InquiryTab } from "@/components/ContactPortal";

export const metadata: Metadata = {
  title: "Contact Hari Om Group | Project, Material & Partnership Inquiries",
  description:
    "Submit a project inquiry, material supply request, or business partnership brief to Hari Om Construction & Material Suppliers, Hari Om Construction Architects, or The Dusk.",
};

interface ContactPageProps {
  searchParams: Promise<{ tab?: string; item?: string }>;
}

function parseTab(raw?: string): InquiryTab {
  if (raw === "material" || raw === "partnership" || raw === "project") {
    return raw;
  }
  return "project";
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialTab = parseTab(params.tab);
  const initialItem = typeof params.item === "string" ? params.item : "";

  return (
    <MotionShell>
      <section className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            Contact Us · Three Divisions. One Point of Access.
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text="Project Inquiry, Material Supply & Partnerships"
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base text-white/80">
            Reach the exact division handling your scope — materials manufacturing &amp; supply,
            architectural planning &amp; engineering, or on-ground construction execution by The Dusk.
          </p>
        </div>
      </section>

      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <ContactPortal initialTab={initialTab} initialItem={initialItem} />
        </div>
      </section>
    </MotionShell>
  );
}
