import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

export default function JupyterLabs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      });

      tl.from(".jl-text", { opacity: 0, y: 30, stagger: 0.15, duration: 0.7, ease: "power3.out" })
        .from(".jl-notebook", { opacity: 0, y: 40, duration: 0.8, ease: "power3.out" }, "-=0.3")
        .from(".jl-cell", { opacity: 0, y: 20, stagger: 0.2, duration: 0.5, ease: "power2.out" }, "-=0.5");

      gsap.to(cursorRef.current, {
        opacity: 0,
        repeat: -1,
        yoyo: true,
        duration: 0.5,
        ease: "none",
      });

      const bars = gsap.utils.toArray<SVGRectElement>(".chart-bar");
      bars.forEach((bar) => {
        const targetH = bar.getAttribute("data-h") || "40";
        const targetY = bar.getAttribute("data-y") || "60";
        gsap.from(bar, {
          height: 0,
          y: parseFloat(targetY) + parseFloat(targetH),
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            once: true,
          },
          delay: 0.9,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="jl-text inline-block mb-4 px-3 py-1 bg-white/10 rounded-full text-xs font-bold tracking-widest text-gray-400 uppercase border border-white/10">
            BUILT-IN JUPYTER LABS
          </div>
          <h2 className="jl-text text-4xl md:text-5xl font-black tracking-tight mb-6 text-white">
            Stop Switching Between Learning and Doing.
          </h2>
          <p className="jl-text text-xl font-semibold text-[#F5C518] mb-4">
            Most platforms teach coding. Upskilled lets learners code.
          </p>
          <p className="jl-text text-gray-400 text-lg mb-4 leading-relaxed">
            Integrated Jupyter Labs allow learners to write code, run programs, analyze data, build projects, and experiment with ideas without leaving the learning experience.
          </p>
          <p className="jl-text text-gray-400 text-lg leading-relaxed">
            No separate tools. No setup headaches. No disconnected workflows. Just seamless learning and practical application in a single environment.
          </p>
        </div>

        <div className="jl-notebook rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#1a1a2e] font-mono text-sm">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#12122a] border-b border-white/10">
            <div className="w-3 h-3 rounded-full bg-red-400/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <div className="w-3 h-3 rounded-full bg-green-400/70" />
            <span className="ml-3 text-gray-400 text-xs">Jupyter Lab — data_analysis.ipynb</span>
          </div>

          <div className="p-4 space-y-3">
            <div className="jl-cell rounded-lg overflow-hidden border border-white/10">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border-b border-white/10">
                <span className="text-gray-500 text-xs">In [1]:</span>
                <span className="text-gray-400 text-xs">Code</span>
              </div>
              <div className="p-3 bg-[#1e1e3f]">
                <p className="text-[#7ec8e3]">import <span className="text-[#F5C518]">pandas</span> as pd</p>
                <p className="text-[#7ec8e3] mt-1">
                  df = pd.<span className="text-[#a8e6cf]">read_csv</span>
                  <span className="text-white">(</span>
                  <span className="text-[#F5C518]">'data.csv'</span>
                  <span className="text-white">)</span>
                </p>
                <p className="text-[#7ec8e3] mt-1">
                  df.<span className="text-[#a8e6cf]">head</span>
                  <span className="text-white">()</span>
                  <span ref={cursorRef} className="text-[#F5C518] font-bold">|</span>
                </p>
              </div>
            </div>

            <div className="jl-cell rounded-lg overflow-hidden border border-white/10">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border-b border-white/10">
                <span className="text-gray-500 text-xs">Out [1]:</span>
              </div>
              <div className="p-3 bg-[#12122a]">
                <svg viewBox="0 0 200 80" className="w-full h-16">
                  {[
                    { x: 20, h: 50, y: 30, c: "#F5C518" },
                    { x: 55, h: 35, y: 45, c: "#a8e6cf" },
                    { x: 90, h: 60, y: 20, c: "#F5C518" },
                    { x: 125, h: 40, y: 40, c: "#7ec8e3" },
                    { x: 160, h: 55, y: 25, c: "#F5C518" },
                  ].map((b, i) => (
                    <rect
                      key={i}
                      className="chart-bar"
                      x={b.x}
                      y={b.y}
                      width="22"
                      height={b.h}
                      data-h={b.h}
                      data-y={b.y}
                      rx="2"
                      fill={b.c}
                      opacity="0.85"
                    />
                  ))}
                </svg>
              </div>
            </div>

            <div className="jl-cell rounded-lg overflow-hidden border border-[#F5C518]/30">
              <div className="flex items-center gap-2 px-3 py-2 bg-[#F5C518]/10">
                <svg className="w-4 h-4 text-[#F5C518]" fill="none" stroke="#F5C518" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
                </svg>
                <span className="text-[#F5C518] text-xs font-bold">AI Tutor</span>
              </div>
              <div className="p-3 bg-[#1a1a2e]">
                <p className="text-gray-300 text-xs leading-relaxed">
                  Try using <span className="text-[#F5C518] font-bold">df.describe()</span> to get statistical insights about your dataset. This will show count, mean, std, min, max and quartile values for all numerical columns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
