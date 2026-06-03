import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";
import { Button } from "@/components/ui/button";

export default function TheLearningGap() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const line = document.querySelector(".gap-line") as SVGPathElement;
      if (line) {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 1,
          }
        });

        tl.to(line, { strokeDashoffset: 0, duration: 1 })
          .to(".left-half", { opacity: 0.3, duration: 0.5 }, 0.5)
          .to(".right-half", { scale: 1.1, filter: "brightness(1.2)", duration: 0.5 }, 0.5)
          .fromTo(".gap-content", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0.8);
      }
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative min-h-[100dvh] bg-[#f5f5f5] flex flex-col items-center justify-center overflow-hidden py-24">
      <div className="max-w-6xl mx-auto px-6 w-full flex flex-col items-center relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200 shadow-sm">
            THE LEARNING GAP
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0a0a0a] tracking-tight">
            Knowledge Is Everywhere. Capability Is Rare.
          </h2>
        </div>

        <div className="relative w-full h-80 flex mb-16">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <svg height="100%" width="2" className="overflow-visible">
              <path className="gap-line" d="M1 0 L1 320" stroke="#F5C518" strokeWidth="2" fill="none" />
            </svg>
          </div>

          {/* Left Half */}
          <div className="left-half w-1/2 flex flex-col items-center justify-center pr-12 transition-opacity">
            <div className="w-32 h-32 rounded-full border-2 border-gray-300 flex items-center justify-center mb-4 text-gray-400">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-500">Traditional Learning</h3>
            <p className="text-gray-400 text-sm mt-2 font-mono">Completions</p>
          </div>

          {/* Right Half */}
          <div className="right-half w-1/2 flex flex-col items-center justify-center pl-12 transition-transform">
            <div className="w-32 h-32 rounded-full bg-[#F5C518]/20 border-2 border-[#F5C518] flex items-center justify-center mb-4 text-[#F5C518] shadow-[0_0_30px_rgba(245,197,24,0.3)]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-[#0a0a0a]">Upskilled</h3>
            <p className="text-[#F5C518] text-sm mt-2 font-mono font-bold tracking-widest">Capability</p>
          </div>
        </div>

        <div className="gap-content text-center max-w-3xl mx-auto flex flex-col items-center">
          <p className="text-lg text-gray-600 mb-4">
            Organizations spend billions on learning. Students complete courses. Employees earn certifications. Training programs grow every year.
          </p>
          <p className="text-xl font-medium text-gray-900 mb-4">
            Yet one challenge remains: how do you know if someone can actually perform?
          </p>
          <p className="text-lg text-gray-600 mb-8">
            Most learning platforms stop at content delivery. Upskilled closes the gap between learning and performance — because learning should create capability, not just completions.
          </p>
          <Button className="bg-[#0a0a0a] hover:bg-gray-800 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg">
            See How It Works &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}
