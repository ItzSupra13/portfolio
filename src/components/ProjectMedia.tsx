"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/lib/constants";

function parseYouTubeId(input: string) {
  const value = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") {
      return url.pathname.split("/").filter(Boolean)[0] ?? null;
    }
    if (url.hostname.endsWith("youtube.com") || url.hostname.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      const embedIndex = parts.findIndex((part) => part === "embed" || part === "shorts");
      if (embedIndex >= 0) return parts[embedIndex + 1] ?? null;
    }
  } catch {
    return null;
  }

  return null;
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export function ProjectMedia({ project }: { project: Project }) {
  const [playing, setPlaying] = useState(false);
  const videoId = project.youtubeUrl ? parseYouTubeId(project.youtubeUrl) : null;
  const accent = project.colors[3] ?? "#60a5fa";
  const hostname = getHostname(project.liveUrl ?? "");

  return (
    <div className="group/media relative mt-6 rounded-2xl p-2.5">
      {/* <div className="flex items-center justify-between gap-3 px-1.5 pb-2 font-mono text-[10px] tracking-wider text-white/40 uppercase">
        {videoId && (
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noreferrer"
            className="text-white/50 transition-colors hover:text-white"
          >
            Open on YouTube ↗
          </a>
        )}
      </div> */}

      {videoId ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-dashed border-white/10 bg-[#0e0e11]">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={`${project.title} walkthrough`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${project.title} walkthrough`}
              style={{ "--accent": accent } as React.CSSProperties}
              className="group relative block h-full w-full cursor-pointer text-left"
            >
              <Image
                src={project.landing}
                alt={project.title}
                fill
                priority
                sizes="(min-width: 768px) 720px, 92vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-black/45" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="flex size-14 items-center justify-center rounded-full border border-dashed border-white/40 bg-white/10 text-white backdrop-blur-md transition-colors group-hover:border-[color-mix(in_srgb,var(--accent)_65%,transparent)] group-hover:bg-white/15">
                  <Play className="size-5 translate-x-0.5" />
                </span>
                <span className="font-mono text-[11px] tracking-wider text-white/80 uppercase">
                  Watch Walkthrough
                </span>
              </span>
            </button>
          )}
        </div>
      ) : (
        <div className="relative w-full overflow-hidden rounded-xl border border-dashed border-white/10 bg-[#0e0e11]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={project.landing}
              alt={project.title}
              fill
              priority
              sizes="(min-width: 768px) 720px, 92vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
