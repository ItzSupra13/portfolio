"use client";

import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";

type Tool = {
  id: string;
  name: string;
  description: string;
  tag: string;
  paid?: boolean;
  price?: string;
  href: string;
  wip?: boolean;
};

const tools: Tool[] = [
  // {
  //   id: "01",
  //   name: "stack.md skill maker",
  //   description:
  //     "Select your tech stack, get a clean markdown snippet ready to be used by any Agent.",
  //   tag: "Developer",
  //   href: "/tools/stack-md",
  // },
  {
    id: "01",
    name: "Holiday optimizer",
    description:
      "Maximize your leaves. Enter your country & remaining PTO — get the optimal long-weekend plan.",
    tag: "Productivity",
    href: "/tools/holiday-optimizer",
  },
];

export default function Tools() {
  return (
    <section className="">
      <div className="grid md:grid-cols-[125px_1fr] gap-x-10 gap-y-4">
        {/* Section Label */}
        <div className="md:pr-4 md:text-right mt-1">
          <p className="text-lg text-white/60 font-medium">Tools</p>
          <p className="text-xs text-white/35 mt-0.5">Might be useful :)</p>
        </div>

        {/* Clean Hairline List */}
        <div className="divide-y divide-white/[0.07] border-y border-dashed border-white/10">
          {tools.map((tool) => (
            <ToolRow key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolRow({ tool }: { tool: Tool }) {
  const inner = (
    <>
      {/* Architectural corner brackets that illuminate on hover */}
      <span className="pointer-events-none absolute -top-px -left-px size-2 border-t border-l border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute -top-px -right-px size-2 border-t border-r border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-px -left-px size-2 border-b border-l border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-px -right-px size-2 border-b border-r border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Index */}
      <span className="hidden sm:block pt-0.5 font-mono text-xs text-white/25 transition-colors duration-300 group-hover:text-white/60 select-none">
        {tool.id}
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h3 className="text-[15px] font-medium tracking-tight text-white transition-transform duration-300 ease-out group-hover:translate-x-1">
            {tool.name}
          </h3>

          <span className="font-mono text-[11px] text-white/30">
            / {tool.tag.toLowerCase()}
          </span>

          {tool.paid && tool.price && (
            <span className="font-mono text-[11px] text-amber-400/80">
              · {tool.price}
            </span>
          )}

          {tool.wip && (
            <span className="text-xs text-white/30">— soon</span>
          )}
        </div>

        <p className="mt-1 text-sm text-white/45 leading-relaxed transition-colors duration-300 group-hover:text-white/65">
          {tool.description}
        </p>
      </div>

      {/* Diagonal sliding arrow */}
      {!tool.wip && (
        <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-white/[0.02] text-white/40 transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white/[0.06] group-hover:text-white mr-3">
          <BsArrowUpRight className="size-3.5" />
        </span>
      )}
    </>
  );

  const rowClasses =
    "group relative flex items-center gap-5 px-3 py-4 transition-colors duration-300";

  if (tool.wip) {
    return (
      <div className={`${rowClasses} opacity-60 cursor-default`}>
        {inner}
      </div>
    );
  }

  return (
    <Link
      href={tool.href}
      className={`${rowClasses} hover:bg-white/[0.025]`}
    >
      {inner}
    </Link>
  );
}