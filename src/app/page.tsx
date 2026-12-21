import { Suspense } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Projects";
import Education from "@/components/Education";
import TechStack from "@/components/TechStack";
import Personal from "@/components/Personal";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Tools from "@/components/Tools";
import { GridSection } from "@/components/GridSection";
import { VisitorCount } from "@/components/VisitorCount";

export default function Page() {
  return (
    <>
      <main className="relative min-h-screen overflow-x-hidden bg-[#0d0d0d] text-white selection:bg-white/10">
        <GridSection Hero showHashes showPattern showCrosshairs>
          <Hero visitorCount={
            <Suspense
              fallback={
                <span className="tabular-nums text-white/40">
                  <code className="rounded">67</code> views
                </span>
              }
            >
              <VisitorCount />
            </Suspense>
          } />
        </GridSection>

        <GridSection hideOnMobile topBorder={false} showHashes>
          <About />
        </GridSection>

        <GridSection hideOnMobile showHashes topBorder={false} showCrosshairs>
          <Experience />
        </GridSection>

        <GridSection hideOnMobile topBorder={false} showHashes>
          <Work />
        </GridSection>

        <GridSection showHashes hideOnMobile topBorder={false} showCrosshairs>
          <Writing />
        </GridSection>

        <GridSection hideOnMobile topBorder={false} showHashes>
          <Tools />
        </GridSection>

        <GridSection showHashes hideOnMobile topBorder={false} showCrosshairs>
          <Education />
        </GridSection>

        <GridSection hideOnMobile topBorder={false} showHashes>
          <TechStack />
        </GridSection>

        <GridSection showHashes hideOnMobile topBorder={false} showCrosshairs>
          <Personal />
        </GridSection>

        {/* CONTACT: Maybe you don't want a bottom border right before the footer */}
        <GridSection hideOnMobile topBorder={false} showCrosshairs showHashes>
          <Contact />
        </GridSection>

        {/* FOOTER */}
        <GridSection showHashes hideOnMobile topBorder={false}>
          <footer className="mx-2 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground sm:flex-row">
            <span>
              try <code className="rounded px-1 text-white">curl -L asterdev.vercel.app</code>
            </span>
          </footer>
        </GridSection>
      </main>
    </>
  );
}
