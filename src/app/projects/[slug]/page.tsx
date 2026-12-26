import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { GridSection } from "@/components/GridSection";
import { ProjectMedia } from "@/components/ProjectMedia";
import GradientASCII from "@/components/web/GradientASCII";
import {
  CompanyLogoData,
  PROJECTS,
  formatCompletedAt,
  getProjectBySlug,
} from "@/lib/constants";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const SITE_URL = "https://asterdev.vercel.app";

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

function getLogo(tech: string) {
  const target = normalize(tech);
  return CompanyLogoData.find(
    (logo) => normalize(logo.name) === target || normalize(logo.alt) === target,
  );
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = project.title;
  const description = project.subtitle || project.description;
  const image = project.landing;

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/projects/${project.slug}`,
      type: "article",
      images: [{ url: image, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const accent = project.colors[3] ?? "#60a5fa";

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0d0d0d] text-white selection:bg-white/10">
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-y-0 overflow-hidden"
          style={{ left: "max(24px, calc(50% - 450px))", right: "max(24px, calc(50% - 450px))" }}
        >
          <div className="absolute inset-0">
            <GradientASCII
              colors={project.colors}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              glyphOpacity={0.85}
              glow={0.2}
              depthOfField={2}
              flicker={0.2}
              softness={0.5}
              scale={1}
              flow={0.5}
              speed={1}
              gradientOpacity={0.9}
              grain={0.08}
              variation={0}
              mouseInteraction
              scrambleRadius={0.1}
              clickEffect="wave"
              intro
              lightMode={false}
              dpr={1.25}
              className="h-full w-full"
              style={{}}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/70 via-transparent to-[#0d0d0d]/70" />
        </div>

        <Link
          href="/projects"
          className="absolute ml-3 top-5 z-20 inline-flex items-center rounded-lg border border-dashed border-white/15 bg-[#0d0d0d]/70 px-2.5 py-1 font-mono text-xs text-white/75 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
          style={{ left: "calc(max(24px, calc(50% - 450px)) + 12px)" }}
        >
          ← all projects
        </Link>
        <div
          className="absolute mr-3 top-5 z-20 flex items-center gap-2"
          style={{ right: "calc(max(24px, calc(50% - 450px)) + 12px)" }}
        >
          <span className="inline-flex items-center rounded-lg border border-dashed border-white/15 bg-[#0d0d0d]/70 px-2.5 py-1 font-mono text-[11px] text-white/75 backdrop-blur-md">
            / {project.category.toLowerCase()}
          </span>
          {project.completedAt && (
            <span className="inline-flex items-center rounded-lg border border-dashed border-white/15 bg-[#0d0d0d]/70 px-2.5 py-1 font-mono text-[11px] text-white/75 backdrop-blur-md">
              <time dateTime={project.completedAt}>
                {formatCompletedAt(project.completedAt)}
              </time>
            </span>
          )}
        </div>

        <GridSection showHashes topBorder={false} className="relative z-10">
          <div
            className="flex min-h-[180px] flex-col items-center justify-center text-center"
            style={{ "--accent": accent } as CSSProperties}
          >
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-2 max-w-2xl text-xl italic font-sans leading-relaxed sm:text-sm">
              {project.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-dashed border-white bg-white px-4 py-2 font-mono text-xs font-medium text-black transition-all duration-200 hover:bg-white/90"
                >
                  Open Live Demo
                  <ArrowUpRightIcon className="size-3.5" />
                </Link>
              )}
              {project.sourceUrl && (
                <Link
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-dashed border-white/20 bg-white/[0.03] px-4 py-2 font-mono text-xs text-white/80 transition-all duration-200 hover:border-white/40 hover:bg-white/[0.07] hover:text-white"
                >
                  <FaGithub className="size-3.5" />
                  View Source
                  <ArrowUpRightIcon className="size-3.5" />
                </Link>
              )}
            </div>
          </div>
        </GridSection>
      </div>

      <GridSection showHashes showCrosshairs topBorder={false} hideOnMobile>
        <div
          className="mx-auto max-w-3xl"
          style={{ "--accent": accent } as CSSProperties}
        >
          <div className="">
            <section className="py-4">
              {project.problem || project.solution ? (
                <>
                  {project.problem && (
                    <div>
                      <h2 className="mb-3 font-mono text-xs tracking-widest text-white/45 uppercase">
                        The Problem
                      </h2>
                      <p className="text-[15px] leading-relaxed text-white/75">
                        {project.problem}
                      </p>
                    </div>
                  )}
                  {project.solution && (
                    <div className={project.problem ? "mt-7" : undefined}>
                      <h2 className="mb-3 font-mono text-xs tracking-widest text-white/45 uppercase">
                        The Solution
                      </h2>
                      <p className="text-[15px] leading-relaxed text-white/75">
                        {project.solution}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div>
                  <h2 className="mb-3 font-mono text-xs tracking-[0.18em] text-white/45 uppercase">
                    Overview
                  </h2>
                  <p className="text-[15px] leading-relaxed text-white/75">
                    {project.description}
                  </p>
                </div>
              )}
            </section>

            {project.architecture && project.architecture.length > 0 && (
              <section className="border-t border-dashed border-white/10 py-7">
                <h2 className="mb-3 font-mono text-xs tracking-[0.18em] text-white/45 uppercase">
                  Architecture Breakdown
                </h2>
                <ul className="space-y-3">
                  {project.architecture.map((item, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-sm text-white/35"
                        style={{ color: "var(--accent)" }}
                      >
                        ›
                      </span>
                      <span className="text-[15px] leading-relaxed text-white/75">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.tech?.length > 0 && (
              <section className="border-t border-dashed border-white/10 pt-7">
                <h2 className="mb-3 font-mono text-xs tracking-[0.18em] text-white/45 uppercase">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => {
                    const logo = getLogo(tech);
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                      >
                        {logo ? (
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 object-contain"
                          />
                        ) : (
                          <span className="size-1.5 rounded-full bg-white/30" />
                        )}
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          <ProjectMedia project={project} />
        </div>
      </GridSection>

      <GridSection showHashes hideOnMobile topBorder={false}>
        <footer className="mx-2 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground sm:flex-row">
          <span>
            try <code className="rounded px-1 text-white">curl -L asterdev.vercel.app</code>
          </span>
        </footer>
      </GridSection>
    </main>
  );
}
