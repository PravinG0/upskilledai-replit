import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const integrations = [
  { name: "Zoom", color: "#2D8CFF" },
  { name: "Google\nWorkspace", color: "#34A853" },
  { name: "Microsoft\nTeams", color: "#6264A7" },
  { name: "Slack", color: "#4A154B" },
  { name: "Salesforce", color: "#00A1E0" },
  { name: "SAP\nSuccessFactors", color: "#F0AB00" },
  { name: "Workday", color: "#CC3300" },
  { name: "LTI 1.3", color: "#0a0a0a" },
  { name: "SCORM /\nxAPI / AICC", color: "#5A5A5A" },
  { name: "SSO —\nSAML & OAuth", color: "#2C3E50" },
  { name: "Webhooks", color: "#FF5722" },
  { name: "Zapier", color: "#FF4A00" },
  { name: "REST API", color: "#009688" },
  { name: "Tableau &\nPower BI", color: "#E97627" },
];

const categories = [
  "Video Conferencing",
  "Identity Providers",
  "HR & Workforce",
  "Business Intelligence",
  "CRM Platforms",
  "Content Libraries",
  "Enterprise Apps",
  "Custom Integrations",
];

function getNodePos(i: number, total: number, cx: number, cy: number, r: number) {
  const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

export default function Integrations() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".int-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });

      gsap.from(".int-node", {
        opacity: 0,
        scale: 0,
        transformOrigin: "center center",
        stagger: 0.06,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".int-network", start: "top 70%", once: true },
      });

      gsap.from(".int-line", {
        strokeDashoffset: 300,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".int-network", start: "top 70%", once: true },
      });

      gsap.utils.toArray<HTMLElement>(".int-node").forEach((node, i) => {
        gsap.to(node, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 2 + i * 0.15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.1,
        });
      });

      gsap.from(".cat-badge", { opacity: 0, scale: 0.9, stagger: 0.07, duration: 0.4, ease: "power2.out", scrollTrigger: { trigger: ".int-cats", start: "top 80%", once: true } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cx = 300, cy = 250, r = 200;
  const total = integrations.length;

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-[#f9f9f9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="int-text inline-block mb-4 px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200 shadow-sm">
            INTEGRATIONS
          </div>
          <h2 className="int-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Connect Learning Across Your Technology Ecosystem.
          </h2>
          <p className="int-text text-lg text-gray-500 max-w-2xl mx-auto">
            Upskilled integrates with your existing business and education technology stack to create a connected, seamless learning experience.
          </p>
        </div>

        <div className="int-cats flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat, i) => (
            <span key={i} className="cat-badge px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-600 border border-gray-200 shadow-sm">
              {cat}
            </span>
          ))}
        </div>

        <div className="int-network flex justify-center overflow-visible">
          <svg viewBox="0 0 600 500" className="w-full max-w-2xl" style={{ overflow: "visible" }}>
            <defs>
              <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5C518" stopOpacity="1" />
                <stop offset="100%" stopColor="#d4aa15" stopOpacity="0.8" />
              </radialGradient>
            </defs>

            {integrations.map((_, i) => {
              const pos = getNodePos(i, total, cx, cy, r);
              return (
                <line
                  key={i}
                  className="int-line"
                  x1={cx}
                  y1={cy}
                  x2={pos.x}
                  y2={pos.y}
                  stroke="#e5e5e5"
                  strokeWidth="1.5"
                  strokeDasharray="300"
                />
              );
            })}

            <circle cx={cx} cy={cy} r="48" fill="url(#centerGrad)" />
            <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0a0a0a" fontFamily="Space Grotesk, sans-serif">Upskilled</text>
            <text x={cx} y={cy + 8} textAnchor="middle" fontSize="8" fill="#0a0a0a" fontFamily="Space Grotesk, sans-serif">Platform Core</text>

            {integrations.map((intg, i) => {
              const pos = getNodePos(i, total, cx, cy, r);
              const lines = intg.name.split("\n");
              return (
                <g key={i} className="int-node" style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}>
                  <circle cx={pos.x} cy={pos.y} r="28" fill="white" stroke={intg.color} strokeWidth="2" style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.08))" }} />
                  {lines.map((line, li) => (
                    <text
                      key={li}
                      x={pos.x}
                      y={pos.y + (li - (lines.length - 1) / 2) * 11}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="600"
                      fill={intg.color}
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
