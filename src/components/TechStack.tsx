import InfiniteScrollingLogosAnimation from "@/components/web/Infinite-Scrolling-Logos-Animation";

export default function TechStack() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[125px_1fr] gap-x-10 gap-y-6">
        <p className="text-lg text-white/60 font-medium md:pr-4 md:text-right">
          Tech Stack <br />
          <span className="text-xs text-white/40">I can adapt tho :P</span>
        </p>

        <div className="min-w-0 md:min-w-[auto] space-y-12 md:-ml-10">
          <InfiniteScrollingLogosAnimation />
        </div>
      </div>
    </section>
  );
}