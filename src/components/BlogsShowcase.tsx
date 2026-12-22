"use client";

import type { ComponentType, CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BsClock } from "react-icons/bs";
import { BrainCircuit, Cpu, Globe2, Scale } from "lucide-react";
import { FaRegCalendarAlt } from "react-icons/fa";
import { GridSection } from "@/components/GridSection";
import { Highlighter } from "@/components/ui/highlighter";
import { Badge } from "@/components/ui/badge";
import GradientASCII from "@/components/web/GradientASCII";

type Status = "completed" | "in progress";
type Category = "tech" | "life";

type WritingPreview =
  | { type: "icon"; Icon: ComponentType<{ className?: string }> }
  | { type: "image"; src: string; alt: string };

interface WritingItem {
  date: string;
  title: string;
  readTime: string;
  slug: string;
  color: string;
  colors: string[];
  preview: WritingPreview;
  status: Status;
  category: Category;
}

const WRITINGS: WritingItem[] = [
  {
    date: "15/01/26",
    title: "LLMs Unabstracted",
    readTime: "18 m",
    slug: "",
    color: "#fb923c",
    colors: ["#fb923c", "#fdba74", "#f0fdf4", "#f97316"],
    preview: { type: "icon", Icon: BrainCircuit },
    status: "in progress",
    category: "tech",
  },
  {
    date: "23/11/26",
    title: "Optimizing MatMul to near-SOTA with CUDA",
    readTime: "42 m",
    slug: "gemm-optimization",
    color: "#7fee64",
    colors: ["#7fee64", "#bef264", "#f0fdf4", "#22c55e"],
    preview: { type: "icon", Icon: Cpu },
    status: "completed",
    category: "tech",
  },
  {
    date: "03/11/26",
    title: "Understanding AI Layoffs using Game Theory",
    readTime: "13 m",
    slug: "layoff-gt",
    color: "#f0f0f0",
    colors: ["#f0f0f0", "#d4d4d8", "#ffffff", "#a1a1aa"],
    preview: { type: "icon", Icon: Scale },
    status: "completed",
    category: "tech",
  },
  {
    date: "22/03/26",
    title: "Hello World",
    readTime: "05 m",
    slug: "hello-world",
    color: "#a78bfa",
    colors: ["#a78bfa", "#c4b5fd", "#f5f3ff", "#8b5cf6"],
    preview: { type: "icon", Icon: Globe2 },
    status: "completed",
    category: "life",
  },
];


function WritingPreviewVisual({ preview }: { preview: WritingPreview }) {
  if (preview.type === "image") {
    return (
      <Image
        src={preview.src}
        alt={preview.alt}
        width={48}
        height={48}
        unoptimized
        className="size-12 object-contain"
      />
    );
  }

  const Icon = preview.Icon;
  return <Icon className="size-9" />;
}

export function BlogsShowcase() {
  return (
    <>
      <GridSection showHashes showPattern showCrosshairs>
        <Link
          href="/"
          className="mb-12 inline-flex font-mono text-xs text-white/40 transition-colors hover:text-white"
        >
          ↩︎ cd ~
        </Link>

        <div className="mb-6 flex flex-col items-center text-center">
          <h1 className="text-4xl font-medium tracking-tighter text-white sm:text-5xl">
            <Highlighter action="underline" color="#a78bfa" strokeWidth={4} paddingX={4} paddingY={5} iterations={1}>
              <span className="relative z-10 font-[550]">blogs.</span>
            </Highlighter>
          </h1>
          <p className="mt-6 text-[13px] font-sans text-white font-semibold tracking-wide italic">a glimpse of my thought process.</p>
        </div>
      </GridSection>

      <GridSection showHashes showCrosshairs topBorder={false} hideOnMobile>
        <motion.div layout className="mt-2 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {WRITINGS.map((item) => (
              <WritingCard key={`${item.slug}-${item.title}`} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {WRITINGS.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center">
            <p className="text-sm text-white/50">Nothing written in this category yet.</p>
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

function WritingCard({ item }: { item: WritingItem }) {
  const isWip = item.status === "in progress";

  const content = (
    <div
      style={{ "--blog-accent": item.color } as CSSProperties}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-dashed bg-[linear-gradient(135deg,#0e0e11_0%,#0e0e11_65%,#141418_100%)] transition-all duration-300 ${
        isWip
          ? "border-white/10"
          : "border-white/15 group-hover:border-[color-mix(in_srgb,var(--blog-accent)_45%,transparent)] group-focus-visible:border-[color-mix(in_srgb,var(--blog-accent)_45%,transparent)]"
      }`}
    >
      {!isWip && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div
            className="h-28 w-2/3 translate-y-1/3 rounded-full blur-2xl"
            style={{
              background: `radial-gradient(circle at center, color-mix(in srgb, ${item.color} 25%, transparent) 0%, color-mix(in srgb, ${item.color} 12%, transparent) 15%, color-mix(in srgb, ${item.color} 5%, transparent) 35%, transparent 55%)`,
            }}
          />
        </div>
      )}

      <div className="relative aspect-[3/2] overflow-hidden border-b border-dashed border-white/10">
        <div className="absolute inset-0 opacity-90">
          <GradientASCII
            colors={item.colors}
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
            speed={10}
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

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-[#0e0e11]/20 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="flex size-18 items-center justify-center rounded-2xl text-[var(--blog-accent)] backdrop-blur-md"
            style={{
              borderColor: `color-mix(in srgb, ${item.color} 35%, transparent)`,
            }}
          >
            <WritingPreviewVisual preview={item.preview} />
          </div>
        </div>

        {isWip && (
          <span className="absolute top-2.5 right-3 z-20 rounded-full border border-dashed border-white/15 bg-[#0e0e11]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60 backdrop-blur-md">
            In Progress
          </span>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-4">
        <div
          className={`flex items-center gap-2 font-mono text-[10px] tracking-wider text-white/35 transition-colors ${
            isWip ? "" : "group-hover:text-[var(--blog-accent)]"
          }`}
        >
          <span className="inline-flex items-center gap-1">
            <FaRegCalendarAlt className="size-3 shrink-0 text-white/20" />
            {item.date}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <BsClock className="size-3 shrink-0" />
            {item.readTime}
          </span>
        </div>

        <h3
          className={`mt-2 text-base font-medium leading-snug tracking-tight transition-colors ${
            isWip ? "text-white/40" : "text-white group-hover:text-[var(--blog-accent)]"
          }`}
        >
          {item.title}
        </h3>
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="h-full min-w-0"
    >
      {item.slug ? (
        <Link
          href={`/blogs/${item.slug}`}
          className="group block h-full rounded-2xl focus-visible:outline-none"
        >
          {content}
        </Link>
      ) : (
        <div className="h-full">{content}</div>
      )}
    </motion.div>
  );
}
