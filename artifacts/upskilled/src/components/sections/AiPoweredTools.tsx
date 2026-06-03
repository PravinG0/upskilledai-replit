import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const tools = [
  {
    id: "tutor",
    label: "AI Tutor",
    category: "Learners",
    angle: -90,
    desc: "Provide instant support, contextual guidance, and personalized assistance whenever learners need help — embedded directly in lessons and Jupyter notebooks.",
    icon: "M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z",
  },
  {
    id: "quiz",
    label: "AI Quiz Generator",
    category: "Assessment",
    angle: -30,
    desc: "Automatically create quizzes and assessments aligned with learning objectives, saving hours of content creation time per course.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  },
  {
    id: "grading",
    label: "AI Auto Grading",
    category: "Instructors",
    angle: 30,
    desc: "Reduce instructor workload by up to 80% by automating assignment evaluation and delivering consistent, timely feedback to every learner.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: "doubt",
    label: "AI Doubt Solver",
    category: "Support",
    angle: 90,
    desc: "Help learners get unblocked faster. AI drafts contextual answers to forum questions in seconds — turning 8-hour wait times into 5 minutes.",
    icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: "content",
    label: "AI Content Assistant",
    category: "Content",
    angle: 150,
    desc: "Accelerate course development with AI-generated outlines, lesson recommendations, quiz banks, and Jupyter notebook starters.",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    id: "insights",
    label: "AI Learning Insights",
    category: "Analytics",
    angle: 210,
    desc: "Identify skill gaps, engagement patterns, and learning opportunities through intelligent analytics that surface what matters most.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
];

const R = 170;

function getXY(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: 240 + radius * Math.cos(rad), y: 240 + radius * Math.sin(rad) };
}

export default function AiPoweredTools() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<SVGGElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ait-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });

      const lines = gsap.utils.toArray<SVGLineElement>(".hub-line");
      lines.forEach((line) => {
        gsap.from(line, {
          strokeDashoffset: 200,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 55%" },
        });
      });

      gsap.from(".hub-node", { opacity: 0, scale: 0, stagger: 0.1, duration: 0.5, ease: "back.out(1.7)", scrollTrigger: { trigger: sectionRef.current, start: "top 55%" } });

      if (hubRef.current) {
        gsap.to(hubRef.current, { rotation: 360, duration: 40, repeat: -1, ease: "none", transformOrigin: "240px 240px" });
      }

      gsap.to(".hub-ring-1", { rotation: 360, duration: 6, repeat: -1, ease: "none", transformOrigin: "240px 240px" });
      gsap.to(".hub-ring-2", { rotation: -360, duration: 10, repeat: -1, ease: "none", transformOrigin: "240px 240px" });

      gsap.to(".hub-core", { scale: 1.08, transformOrigin: "center center", repeat: -1, yoyo: true, duration: 2, ease: "power1.inOut" });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeTool = tools.find((t) => t.id === active);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-[#f9f9f9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="ait-text inline-block mb-4 px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200 shadow-sm">
            AI-POWERED TOOLS
          </div>
          <h2 className="ait-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Enhance Learning with Intelligent AI Capabilities.
          </h2>
          <p className="ait-text text-lg text-gray-500 max-w-2xl mx-auto">
            Leverage artificial intelligence to create engaging learning experiences, reduce administrative effort, and improve outcomes across every course.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-shrink-0 relative">
            <svg viewBox="0 0 480 480" className="w-72 h-72 md:w-96 md:h-96">
              <defs>
                <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5C518" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#d4aa15" stopOpacity="0.6" />
                </radialGradient>
              </defs>

              <circle className="hub-ring-2" cx="240" cy="240" r="120" stroke="#F5C518" strokeWidth="1" fill="none" strokeDasharray="6 12" opacity="0.3" />
              <circle className="hub-ring-1" cx="240" cy="240" r="90" stroke="#0a0a0a" strokeWidth="1" fill="none" strokeDasharray="4 8" opacity="0.15" />

              <g ref={hubRef}>
                {tools.map((tool) => {
                  const pos = getXY(tool.angle, R);
                  const center = { x: 240, y: 240 };
                  const isActive = active === tool.id;
                  return (
                    <line
                      key={tool.id}
                      className="hub-line"
                      x1={center.x}
                      y1={center.y}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isActive ? "#F5C518" : "#0a0a0a"}
                      strokeWidth={isActive ? "2" : "1"}
                      strokeDasharray="200"
                      strokeDashoffset="0"
                      opacity={isActive ? 1 : 0.15}
                      style={{ transition: "stroke 0.3s, stroke-width 0.3s, opacity 0.3s" }}
                    />
                  );
                })}
              </g>

              {tools.map((tool) => {
                const pos = getXY(tool.angle, R);
                const isActive = active === tool.id;
                return (
                  <g
                    key={tool.id}
                    className="hub-node cursor-pointer"
                    onClick={() => setActive(isActive ? null : tool.id)}
                    style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isActive ? 32 : 26}
                      fill={isActive ? "#F5C518" : "white"}
                      stroke={isActive ? "#F5C518" : "#e5e5e5"}
                      strokeWidth="2"
                      style={{ transition: "all 0.3s", filter: isActive ? "drop-shadow(0 0 12px rgba(245,197,24,0.6))" : "none" }}
                    />
                    <text
                      x={pos.x}
                      y={pos.y - 4}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="bold"
                      fill={isActive ? "#0a0a0a" : "#6b7280"}
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {tool.label.split(" ").slice(0, 2).join(" ")}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 8}
                      textAnchor="middle"
                      fontSize="6"
                      fill={isActive ? "#0a0a0a" : "#9ca3af"}
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {tool.label.split(" ").slice(2).join(" ")}
                    </text>
                  </g>
                );
              })}

              <circle className="hub-core" cx="240" cy="240" r="52" fill="url(#coreGrad)" />
              <text x="240" y="236" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0a0a0a" fontFamily="Space Grotesk, sans-serif">AI</text>
              <text x="240" y="250" textAnchor="middle" fontSize="8" fill="#0a0a0a" fontFamily="Space Grotesk, sans-serif">Core</text>
            </svg>
          </div>

          <div className="flex-1 max-w-xl">
            {activeTool ? (
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C518] flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="#0a0a0a" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={activeTool.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest uppercase text-gray-400">{activeTool.category}</p>
                    <h3 className="text-xl font-bold text-[#0a0a0a]">{activeTool.label}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-base leading-relaxed">{activeTool.desc}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => setActive(tool.id)}
                    className="bg-white rounded-xl px-5 py-4 border border-gray-100 shadow-sm flex items-center gap-4 cursor-pointer hover:border-[#F5C518] hover:shadow-md transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gray-50 group-hover:bg-[#F5C518] flex items-center justify-center transition-colors flex-shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="#0a0a0a" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} />
                      </svg>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{tool.category}</span>
                      <p className="text-sm font-semibold text-[#0a0a0a]">{tool.label}</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-300 ml-auto group-hover:text-[#F5C518] transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
                <p className="text-xs text-gray-400 text-center pt-2">Click a node on the hub or a tool above to explore</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
