// import Image from "next/image";
// import Script from "next/script";

// export const metadata = { robots: { index: false, follow: false } };

// const W = 1200;
// const H = 630;

// function Cross({ className = "" }: { className?: string }) {
//     return (
//         <span
//             className={`pointer-events-none absolute font-mono text-[14px] leading-none text-[#B996FF]/45 select-none ${className}`}
//         >
//             +
//         </span>
//     );
// }

// function KernelTile() {
//     // Subtle 4x4 thread-block motif to anchor the right side of the canvas
//     const cells = [
//         2, 1, 2, 0,
//         1, 1, 0, 2,
//         2, 0, 1, 1,
//         0, 2, 1, 0,
//     ];

//     return (
//         <div className="flex flex-col items-end gap-2.5">
//             <div className="grid grid-cols-4 gap-1.5 rounded-xl  p-3 backdrop-blur-md">
//                 {cells.map((state, i) => (
//                     <span
//                         key={i}
//                         className={`size-2.5 rounded-[2px] ${state === 1
//                                 ? "bg-purple-400"
//                                 : state === 2
//                                     ? "bg-violet-400/30"
//                                     : "bg-violet-100/[0.07]"
//                             }`}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default function OgPage() {
//     return (
//         <>
//             <Script
//                 src="https://cdn.aidesigner.ai/effects/runtime/v1.js"
//                 strategy="afterInteractive"
//                 data-aifx-key="aifx_pk_efaa305d7b81490389fb3436b14e9fa0"
//             />

//             <main className="grid min-h-screen place-items-center overflow-auto bg-[#030206] p-8">
//                 <div
//                     id="og-card"
//                     className="relative isolate shrink-0 overflow-hidden bg-[#06040B] shadow-[0_0_0_1px_rgba(185,150,255,0.12),0_32px_96px_rgba(0,0,0,0.9)]"
//                     style={{ width: W, height: H }}
//                 >
//                     {/* Riso Dither background (stays above bg-[#06040B] and below z-0+ content due to isolate) */}
//                     <div
//                         data-aifx="dither"
//                         data-aifx-contrast="1.25"
//                         data-aifx-glow="0.6"
//                         className="pointer-events-none absolute inset-0 -z-10"
//                         aria-hidden="true"
//                     />

//                     {/* Directional contrast scrim with subtle #46228F undertone on the open side */}
//                     <div
//                         className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_0%_48%,rgba(6,4,11,0.94)_0%,rgba(10,6,20,0.6)_42%,rgba(70,34,143,0.14)_100%)]"
//                         aria-hidden="true"
//                     />

//                     {/* Layered brand ambient blooms (#671BFF primary + #46228F deep floor) */}
//                     <div
//                         className="pointer-events-none absolute -top-28 -right-24 size-[440px] rounded-full bg-[#671BFF]/10 blur-[115px]"
//                         aria-hidden="true"
//                     />
//                     <div
//                         className="pointer-events-none absolute -right-12 -bottom-24 size-[320px] rounded-full bg-[#46228F]/10 blur-[95px]"
//                         aria-hidden="true"
//                     />

//                     {/* Architectural grid rails + crosshairs */}
//                     <div className="pointer-events-none absolute inset-y-0 left-12 w-px bg-[#B996FF]/[0.14]" />
//                     <div className="pointer-events-none absolute inset-y-0 right-12 w-px bg-[#B996FF]/[0.14]" />
//                     <div className="pointer-events-none absolute inset-x-0 top-12 h-px bg-[#B996FF]/[0.14]" />
//                     <div className="pointer-events-none absolute inset-x-0 bottom-12 h-px bg-[#B996FF]/[0.14]" />
//                     <Cross className="top-12 left-12 -translate-x-1/2 -translate-y-1/2" />
//                     <Cross className="top-12 right-12 translate-x-1/2 -translate-y-1/2" />
//                     <Cross className="bottom-12 left-12 -translate-x-1/2 translate-y-1/2" />
//                     <Cross className="right-12 bottom-12 translate-x-1/2 translate-y-1/2" />

//                     {/* Main content layout inside the 48px grid frame */}
//                     <div className="relative z-10 flex h-full flex-col justify-between px-[76px] py-[72px]">
//                         {/* Top bar */}
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center gap-3.5">
//                                 <div className="flex size-9 items-center justify-center rounded-md bg-[#46228F]/10 backdrop-blur-md">
//                                     <Image src="/AsterDev.png" alt="" width={22} height={22} priority />
//                                 </div>
//                                 <span className="font-mono text-[14px] tracking-[0.22em] text-white/69 uppercase">
//                                     asterdev.vercel.app
//                                 </span>
//                             </div>
//                         </div>

//                         {/* Bottom hero row */}
//                         <div className="flex items-end justify-between gap-10">
//                             <div className="flex flex-col items-start gap-3">


//                                 {/* Display title + tagline */}
//                                 <div>
//                                     <h1 className="text-white bg-clip-text text-[68px] leading-[1.02] font-semibold tracking-[-0.04em] text-transparent">
//                                         Aster Dev
//                                     </h1>
//                                     <p className="mt-4 flex items-center gap-2.5 font-mono text-[21px] tracking-tight text-white/75">
//                                         <span className="text-[#B996FF] drop-shadow-[0_0_10px_rgba(103,27,255,0.95)]">&gt;</span>
//                                         <span>
//                                             <span className="font-medium text-white">GPUs</span> and{" "}
//                                             <span className="font-medium text-white">RL</span> are my deal
//                                             <span className="ml-0.5 text-[#B996FF] drop-shadow-[0_0_10px_rgba(103,27,255,0.95)]">
//                                                 _
//                                             </span>
//                                         </span>
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* <KernelTile /> */}
//                         </div>
//                     </div>
//                 </div>
//             </main>
//         </>
//     );
// }

export default function HolidayOptimizerPage() {
  return (<>Og</>);
}
