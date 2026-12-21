import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected builds, GPU kernels, and ML systems experiments by Supratim Chakraborty (Aster Dev).",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0d0d0d] text-white selection:bg-white/10">
      <ProjectsShowcase />
    </main>
  );
}
