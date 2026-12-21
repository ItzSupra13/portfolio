import type { Metadata } from "next";
import { BlogsShowcase } from "@/components/BlogsShowcase";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Essays and experiments on ML systems, CUDA kernels, and game theory by Supratim Chakraborty (Aster Dev).",
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0d0d0d] text-white selection:bg-white/10">
      <BlogsShowcase />
    </main>
  );
}
