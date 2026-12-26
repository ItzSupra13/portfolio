import { Highlighter } from "./ui/highlighter";
import Image from "next/image";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";

export default function About() {
  return (
    <section className="">
      <div className="grid md:grid-cols-[125px_1fr] gap-x-10 gap-y-4">
        <p className="text-lg text-muted-foreground font-medium md:pr-4 md:text-right">About</p>

        <div className="max-w-2xl space-y-4 text-lg tracking-tight text-muted-foreground leading-relaxed">
          <p>
            I&apos;m <span className="text-white">Supratim Chakraborty</span> aka {"  "}
            <span className="inline-flex items-center gap-1.5 align-middle rounded-md bg-[#0d0d0d] px-2 border border-[#1f1f1f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),inset_0_-1px_2px_rgba(0,0,0,0.6)]">
              <Image src="/AsterDev.png" alt="AsterDev Logo" height={20} width={20} className="select-none" draggable={false} />
              <span className="text-[#EAE2FC] pb-0.5">Aster Dev</span>
            </span>
            {" "}
            I aspire to be a{" "}
            <span className="inline-flex items-center align-middle rounded-md bg-[#0d0d0d] px-2 py-1 border border-[#1f1f1f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),inset_0_-1px_2px_rgba(0,0,0,0.6)]">
              <Image
                src="/mechanical-keyboard.svg"
                alt="Game Dev Signature Logo"
                height={22}
                width={22}
                className="inline-block align-middle mr-1 select-none"
                draggable={false}
              />
              <span className="text-white text-base pb-0.5">Game Developer</span>
            </span>
            {" "}&amp; love building things{" "}
            <span className="inline-flex items-baseline gap-1 font-medium decoration-white/40">
              <span className="">from</span>&nbsp;{" "}
              <Highlighter action="box" color="rgba(167, 139, 250, 0.9)" paddingX={5} paddingY={-1}>
                <span className="text-white font-medium">scratch</span>
              </Highlighter>
            </span>

          </p>
          <p>
            Currently learning and building <span className="text-[#72F17C] text-base">
              <Image
                src="/graphics-card.png"
                alt="Graphics Card Logo"
                height={20}
                width={20}
                className="inline-block align-middle -mt-0.5 select-none"
                draggable={false}
              /> CUDA kernels</span>{" "} focusing on Kernel Engineering and Reinforcement Learning.
          </p>
          <p>
            I{" "}
            <Tooltip>
              <TooltipTrigger>
                <span className="inline-flex items-baseline gap-1 font-medium text-white underline decoration-white/40 underline-offset-4">
                  despise coding without purpose
                </span>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="flex gap-1 transition-all">
                  even DSA {":("}
                </p>
              </TooltipContent>
            </Tooltip>
            {" "}& build for only two reasons:{" "}
            <span className="inline-flex items-center gap-1.5 align-middle rounded-md bg-[#0d0d0d] px-2 py-1 border border-[#1f1f1f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),inset_0_-1px_2px_rgba(0,0,0,0.6)]">
              <Image src="/flame.svg" alt="Genuine Flow State" height={20} width={20} className="select-none" draggable={false} />
              <span className="text-[#FFC28E] text-base pb-0.5">genuine interest</span>
            </span>
            {" "}, or it's{" "}
            <span className="inline-flex items-center gap-1.5 align-middle rounded-md bg-[#0d0d0d] px-2 py-1 border border-[#1f1f1f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),inset_0_-1px_2px_rgba(0,0,0,0.6)]">
              <Image src="/crt-monitor.svg" alt="Pay Me (respectfully)" height={20} width={20} className="select-none" draggable={false} />
              <span className="text-[#ABFC88] text-base pb-0.5">paid work</span>
            </span>
            {" "}worth shipping.
          </p>
        </div>
      </div>
    </section>
  );
}
