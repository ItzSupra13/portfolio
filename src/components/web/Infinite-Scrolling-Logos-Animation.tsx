"use client";

import React, { useEffect, useRef, useState } from "react";
import { CompanyLogoData } from "@/lib/constants";

interface InfiniteScrollingLogosProps {
  /** Seconds to scroll through one full set of logos */
  duration?: number;
  /** Pause smoothly on hover */
  pauseOnHover?: boolean;
}

const InfiniteScrollingLogosAnimation = ({
  duration = 24,
  pauseOnHover = true,
}: InfiniteScrollingLogosProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(1);
  const repeatCountRef = useRef(1);

  useEffect(() => {
    const container = containerRef.current;
    const firstHalf = firstHalfRef.current;
    if (!container || !firstHalf) return;

    const updateRepeatCount = () => {
      const containerWidth = container.getBoundingClientRect().width;
      const halfWidth = firstHalf.getBoundingClientRect().width;
      if (halfWidth <= 0) return;

      const singleSetWidth = halfWidth / repeatCountRef.current;
      const needed = Math.max(1, Math.ceil(containerWidth / singleSetWidth));

      if (needed !== repeatCountRef.current) {
        repeatCountRef.current = needed;
        setRepeatCount(needed);
      }
    };

    updateRepeatCount();

    const resizeObserver = new ResizeObserver(updateRepeatCount);
    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  if (!CompanyLogoData.length) return null;

  const renderLogos = (halfIndex: number) =>
    Array.from({ length: repeatCount }).map((_, repeatIdx) =>
      CompanyLogoData.map((company, itemIdx) => (
        <div
          key={`${halfIndex}-${repeatIdx}-${company.name}-${itemIdx}`}
          className="flex shrink-0 select-none tracking-tight items-center gap-2 rounded-lg border border-white/20 border-dashed border-1 bg-white/5 px-4 py-2"
        >
          {/* Logo */}
          <img
            src={company.src}
            alt={halfIndex === 0 && repeatIdx === 0 ? company.alt : ""}
            draggable={false}
            className="h-8 w-8 shrink-0 object-contain"
          />

          {/* Text */}
          <div>
            <p className="text-white font-medium whitespace-nowrap">
              {company.name}
            </p>
            <p className="text-xs text-muted-foreground whitespace-nowrap">
              {company.usage}
            </p>
          </div>
        </div>
      ))
    );

  return (
    <div className="py-2 overflow-hidden">
      <style>{`
        @keyframes infinite-logo-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .logo-marquee-track {
          animation: infinite-logo-marquee var(--marquee-duration, 24s) linear infinite;
          backface-visibility: hidden;
          will-change: transform;
        }
        .logo-marquee-pause:hover .logo-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-marquee-viewport {
            overflow-x: auto;
          }
          .logo-marquee-track {
            animation: none !important;
          }
          .logo-marquee-duplicate {
            display: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-3xl pl-2 pr-2 sm:pl-6 sm:pr-6 lg:pr-18 lg:pl-10">
        <div
          ref={containerRef}
          className={`logo-marquee-viewport flex relative overflow-hidden ${
            pauseOnHover ? "logo-marquee-pause" : ""
          }`}
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0px, black 40px, black calc(100% - 40px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0px, black 40px, black calc(100% - 40px), transparent 100%)",
          }}
        >
          <div
            className="logo-marquee-track flex w-max flex-none"
            style={
              {
                "--marquee-duration": `${duration * repeatCount}s`,
              } as React.CSSProperties
            }
          >
            {/* Half 1 */}
            <div ref={firstHalfRef} className="flex shrink-0 gap-2 pr-2">
              {renderLogos(0)}
            </div>

            {/* Half 2 (Exact mirror for a mathematically invisible -50% wrap) */}
            <div
              aria-hidden="true"
              className="logo-marquee-duplicate flex shrink-0 gap-2 pr-2"
            >
              {renderLogos(1)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteScrollingLogosAnimation;