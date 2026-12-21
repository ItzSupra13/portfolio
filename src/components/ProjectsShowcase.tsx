"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRightIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { LuMousePointerClick } from "react-icons/lu";
import { GridSection } from "@/components/GridSection";
import { Highlighter } from "@/components/ui/highlighter";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import GradientASCII from "@/components/web/GradientASCII";
import { CompanyLogoData, PROJECTS, formatCompletedAt } from "@/lib/constants";

const TABS = ["All", "Full-Stack", "ML & DL", "AI Agent", "LLM"] as const;
type Tab = (typeof TABS)[number];

type Project = (typeof PROJECTS)[number];

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

function getLogo(tech: string) {
  const target = normalize(tech);
  return CompanyLogoData.find(
    (logo) => normalize(logo.name) === target || normalize(logo.alt) === target,
  );
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "localhost";
  }
}

export function ProjectsShowcase() {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeTab);

  return (
    <>
      <GridSection showHashes showPattern showCrosshairs>
        <Link
          href="/"
          className="mb-6 inline-flex font-mono text-xs text-white/40 transition-colors hover:text-white"
        >
          ← cd ~
        </Link>

        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-medium tracking-tighter text-white sm:text-5xl">
            <Highlighter action="underline" color="#50505d" strokeWidth={4} paddingX={4} paddingY={6} >
              <span className="relative z-10 font-[550]">projects.</span> 
            </Highlighter>
          </h1>
          <p className="mt-5 text-sm text-white tracking-wider">all "experiments".</p>
        </div>

        <div className="mt-6 border-t border-dashed border-white/10 pt-6 -mb-1">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {TABS.map((tab) => {
              const count =
                tab === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((project) => project.category === tab).length;
              const isActive = activeTab === tab;

              return (
                <Badge
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`cursor-pointer gap-1.5 border border-dashed px-3 py-1 transition-all duration-200 ${
                    isActive
                      ? "border-white bg-white text-black"
                      : "border-white/20 bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/70"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="font-mono text-[10px] opacity-60">
                    {String(count).padStart(2, "0")}
                  </span>
                </Badge>
              );
            })}
          </div>
        </div>
      </GridSection>

      <GridSection showHashes showCrosshairs topBorder={false} hideOnMobile>
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center">
            <p className="text-sm text-white/50">Nothing built in this category yet.</p>
          </div>
        )}
      </GridSection>

      <GridSection showHashes hideOnMobile topBorder={false}>
        <footer className="mx-2 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground sm:flex-row">
          <span>
            try <code className="rounded px-1 text-white">curl -L asterdev.vercel.app</code>
          </span>
        </footer>
      </GridSection>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = project.colors[3] ?? "#60a5fa";
  const isWip = Boolean(project.wip);
  const hostname = getHostname(project.liveUrl);

  const openLive = () => {
    if (!isWip && project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="min-w-0"
    >
      <div
        role={isWip ? undefined : "link"}
        tabIndex={isWip ? undefined : 0}
        onClick={openLive}
        onKeyDown={(event) => {
          if (!isWip && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openLive();
          }
        }}
        style={{ "--accent": accent } as CSSProperties}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-dashed bg-[linear-gradient(135deg,#0e0e11_0%,#0e0e11_65%,#141418_100%)] transition-all duration-300 ${
          isWip
            ? "cursor-default border-white/10"
            : "cursor-pointer border-white/15 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] focus-visible:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] focus-visible:outline-none"
        }`}
      >

        {/* Bottom-edge accent holo glow (non-WIP) */}
        {!isWip && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div
              className="h-36 w-2/3 translate-y-1/3 rounded-full blur-2xl"
              style={{
                background: `radial-gradient(circle at center, color-mix(in srgb, ${accent} 25%, transparent) 0%, color-mix(in srgb, ${accent} 12%, transparent) 15%, color-mix(in srgb, ${accent} 5%, transparent) 35%, transparent 55%)`,
              }}
            />
          </div>
        )}

        {/* Framed preview */}
        <div className="relative z-10 p-3 pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-dashed border-white/10">
            {/* Backdrop */}
            <div className="absolute inset-0">
              <GradientASCII
                colors={project.colors}
                shape="horizon"
                characters=" =+xX0S8#@"
                cellSize={18}
                density={0.8}
                glyphOpacity={0.85}
                glow={0.2}
                depthOfField={0}
                flicker={0.2}
                softness={0.5}
                scale={1}
                flow={0.5}
                speed={20}
                gradientOpacity={0.9}
                grain={0.08}
                variation={0}
                mouseInteraction={false}
                scrambleRadius={0.1}
                clickEffect="wave"
                intro
                lightMode={false}
                className="rounded-t-xl"
                dpr={1}
                style={{}}
              />
            </div>

            {isWip ? (
              <div className="group/info absolute top-2.5 right-3 z-30">
                <div className="flex h-6 items-center justify-center gap-1 rounded-full border border-dashed border-white/15 bg-[#0e0e11]/80 px-2.5 text-[11px] font-medium text-white/80 backdrop-blur-md transition-all duration-200 group-hover/info:border-white/30 group-hover/info:text-white/60">
                  In Progress
                  <LuMousePointerClick />
                </div>
                <div className="pointer-events-none absolute top-7 right-0 w-max max-w-[200px] rounded-lg border border-white/10 bg-[#0e0e11]/95 px-3 py-2 text-xs text-white/80 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/info:opacity-100">
                  {project.wipHint ?? "Coming soon"}
                </div>
              </div>
            ) : (<></>
            )}

            {/* Floating window: chrome bar + screenshot */}
            <div className="absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 overflow-hidden rounded-t-xl border border-b-0 border-white/10 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0c]">
                <Image
                  src={project.landing}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 420px, 86vw"
                  className={``}
                  style={
                    isWip
                      ? { filter: "blur(14px) grayscale(1) brightness(0.25)" }
                      : undefined
                  }
                />
              </div>
            </div>

            {/* Bottom fade into card body */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#0e0e11] via-[#0e0e11]/40 to-transparent" />
            {isWip && <div className="pointer-events-none absolute inset-0 z-10 bg-[#0e0e11]/40" />}
          </div>
        </div>

        {/* Card body */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
          <div>
            <div
              className={`flex items-start justify-between gap-3 ${
                isWip ? "pointer-events-none select-none" : ""
              }`}
            >
              <div
                className="min-w-0"
                style={isWip ? { filter: "blur(5px)", opacity: 0.2 } : undefined}
              >
                {project.completedAt && !isWip && (
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-white/35">
                    Finished ·{" "}
                    <time dateTime={project.completedAt}>
                      {formatCompletedAt(project.completedAt)}
                    </time>
                  </p>
                )}
                <h2
                  className={`text-xl font-medium tracking-tight text-white`}
                >
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-white/35">
                    {project.subtitle}
                  </p>
                )}
              </div>

              {!isWip && (
                <div className="flex shrink-0 items-center gap-1.5">
                  {project.sourceUrl && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`${project.title} source code`}
                          className="flex size-8 items-center justify-center rounded-lg border border-dashed border-white/10 bg-white/[0.02] text-white/50 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                        >
                          <FaGithub className="size-3.5" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Source Code</p>
                      </TooltipContent>
                    </Tooltip>
                  )}
                  {project.liveUrl && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`${project.title} live link`}
                          className="flex size-8 items-center justify-center rounded-lg border border-dashed border-white/10 bg-white/[0.02] text-white/50 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                        >
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Open Live</p>
                      </TooltipContent>
                    </Tooltip>
                  )}
                </div>
              )}
            </div>

            <p
              className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/55"
              style={isWip ? { filter: "blur(5px)", opacity: 0.2 } : undefined}
            >
              {project.description}
            </p>
          </div>

          <div
            className="mt-5 border-t border-dashed border-white/10 pt-3.5"
            style={isWip ? { filter: "blur(5px)", opacity: 0.2 } : undefined}
          >
            <p className="mb-2.5 font-mono text-[11px] tracking-wider text-white/35 uppercase">
              Stack:
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {project.tech.map((tech) => {
                const logo = getLogo(tech);
                return logo ? (
                  <Tooltip key={tech}>
                    <TooltipTrigger asChild>
                      <span className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          width={20}
                          height={20}
                          className="h-5 w-5 object-contain"
                        />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{tech}</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <span
                    key={tech}
                    className="rounded-md border border-dashed border-white/15 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-white/65"
                  >
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
