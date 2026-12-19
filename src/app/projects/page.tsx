import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { ProjectsGalleryClient } from "@/components/ProjectsGalleryClient";

export const metadata: Metadata = {
  title: "Projects & Commercial Spaces | Hari Om Group",
  description:
    "Explore Residential, Commercial, Hospitality, Retail, Fashion & Flagship Stores, Institutional, and Entertainment capabilities across Hari Om Group.",
};

export default function ProjectsPage() {
  return (
    <MotionShell>
      <ProjectsGalleryClient />
    </MotionShell>
  );
}
