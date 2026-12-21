import Link from "next/link";
import { BsClock } from "react-icons/bs";

type Status = "completed" | "in progress";
type Category = "tech" | "life";

interface WritingItem {
  date: string;
  title: string;
  readTime: string;
  slug: string;
  color: string;
  status: Status;
  category: Category;
}

const writings: WritingItem[] = [
  // {
  //   date: "01/12/26",
  //   title: "What makes nobel price winners, nobel prize winners - a case study",
  //   readTime: "18 m",
  //   slug: "fab",
  //   color: "#7fee64",
  //   status: "in progress",
  //   category: "life",
  // },
  // {
  //   date: "01/12/26",
  //   title: "How a GPU chip is fabricated or some shi",
  //   readTime: "18 m",
  //   slug: "fab",
  //   color: "#7fee64",
  //   status: "in progress",
  //   category: "tech",
  // },
  {
    date: "15/01/26",
    title: "LLMs Unabstracted",
    readTime: "18 m",
    slug: "",
    color: "#fb923c",
    status: "in progress",
    category: "tech",
  },
  {
    date: "23/11/26",
    title: "Optimizing MatMul to near-SOTA with CUDA",
    readTime: "42 m",
    slug: "gemm-optimization",
    color: "#7fee64",
    status: "completed",
    category: "tech",
  },
  {
    date: "03/11/26",
    title: "Understanding AI Layoffs using Game Theory",
    readTime: "13 m",
    slug: "layoff-gt",
    color: "#f0f0f0",
    status: "completed",
    category: "tech",
  },
  {
    date: "22/03/26",
    title: "Hello World",
    readTime: "05 m",
    slug: "hello-world",
    color: "#a78bfa",
    status: "completed",
    category: "life",
  },
];

const sections: { key: Category; label: string }[] = [
  { key: "tech", label: "Tech" },
  { key: "life", label: "Life" },
];

export default function Writing() {
  return (
    <section className="">
      {/* Dedicated Header Row so Tech and Life share identical baseline alignment */}
      <div className="grid md:grid-cols-[125px_1fr] gap-x-10 items-center mb-3">
        <p className="text-lg text-white/60 font-medium md:pr-4 md:text-right">
          Writing
        </p>
        <div className="flex items-center gap-4">
          <div className="hidden flex-1 border-t border-dashed border-white/10 md:block" />
          <Link
            href="/blogs"
            className="shrink-0 font-mono text-xs text-white/40 transition-colors hover:text-white"
          >
            All writings →
          </Link>
        </div>
      </div>

      {/* Segregated Category Rows */}
      <div className="space-y-5">
        {sections.map((section, idx) => {
          const items = writings.filter((item) => item.category === section.key);
          if (items.length === 0) return null;

          return (
            <div
              key={section.key}
              className="grid md:grid-cols-[125px_1fr] gap-x-10 gap-y-2"
            >
              {/* Left Column: Symmetrical mono sub-label aligned to Row 1 */}
              <p
                className={`font-mono text-xs uppercase tracking-wider text-white/35 leading-6 md:pr-4 md:text-right ${idx > 0 ? "md:pt-5" : "md:pt-2"
                  }`}
              >
                {section.label}
              </p>

              {/* Right Column: Posts with dashed separator between categories */}
              <div
                className={`w-full ${idx > 0 ? "pt-3 border-t border-dashed border-white/10" : ""
                  }`}
              >
                <div className="divide-y divide-white/5 overflow-hidden">
                  {items.map((item) => (
                    <Link
                      href={`/blogs/${item.slug}`}
                      key={`${item.slug}-${item.title}`}
                      style={
                        {
                          "--c": item.color,
                          "--cbg": `${item.color}1a`,
                        } as React.CSSProperties
                      }
                      className="group flex w-full items-start justify-between gap-3 rounded-sm px-2 py-2 transition-all duration-300 hover:bg-[var(--cbg)]"
                    >
                      {/* Left */}
                      <div className="flex min-w-0 items-start gap-6">
                        {/* Date */}
                        <span className="w-[80px] shrink-0 text-sm leading-6 text-white/40 transition-colors group-hover:text-[var(--c)]">
                          {item.date}
                        </span>

                        {/* Title */}
                        <span className="block font-sans leading-6 tracking-tighter text-white transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-[var(--c)]">
                          {item.title}
                          {item.status === "in progress" && (
                            <span className="ml-2 text-sm tracking-normal text-white/30">
                              — in progress
                            </span>
                          )}
                        </span>
                      </div>

                      {/* Right */}
                      <div className="flex h-6 shrink-0 items-center gap-1 whitespace-nowrap text-sm text-muted-foreground transition-colors group-hover:text-[var(--c)]">
                        <BsClock className="size-3.5 shrink-0" />
                        <span className="ml-1 font-mono tracking-tighter">
                          {item.readTime}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}