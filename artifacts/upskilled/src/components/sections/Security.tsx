import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const compliance = [
  { label: "SOC 2", desc: "Demonstrate strong security controls and operational integrity." },
  { label: "HIPAA Ready", desc: "Support healthcare learning environments with secure data handling." },
  { label: "ISO 27001 Aligned", desc: "Maintain information security through globally recognized standards." },
];

const features = [
  { label: "Role-Based Access Control", desc: "Granular permissions per feature and tenant.", layer: 3 },
  { label: "Audit Logging", desc: "Complete tamper-evident logs for compliance.", layer: 2 },
  { label: "Secure Authentication", desc: "MFA, SSO — SAML 2.0 & OAuth 2.0.", layer: 3 },
  { label: "Data Protection", desc: "Encryption at rest and in transit.", layer: 1 },
  { label: "Multi-Tenant Architecture", desc: "Full row-level data isolation per organization.", layer: 2 },
  { label: "Private Cloud Deployment", desc: "On-premises options for strict compliance needs.", layer: 0 },
];

const rings = [
  { label: "Network", r: 200, color: "#f0f0f0" },
  { label: "Application", r: 155, color: "#e8e8e8" },
  { label: "Data", r: 110, color: "#d5d5d5" },
  { label: "Identity", r: 65, color: "#F5C518" },
];

export default function Security() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sec-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });

      const ringEls = gsap.utils.toArray<SVGCircleElement>(".sec-ring");
      ringEls.forEach((ring, i) => {
        gsap.from(ring, {
          scale: 0,
          opacity: 0,
          transformOrigin: "270px 240px",
          duration: 0.7,
          ease: "power2.out",
          delay: i * 0.2,
          scrollTrigger: { trigger: ".sec-diagram", start: "top 70%", once: true },
        });
      });

      gsap.from(".sec-badge", { opacity: 0, scale: 0, stagger: 0.15, duration: 0.5, ease: "back.out(1.7)", scrollTrigger: { trigger: ".sec-diagram", start: "top 65%", once: true }, delay: 0.8 });
      gsap.from(".sec-feature", { opacity: 0, x: 30, stagger: 0.1, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: ".sec-features", start: "top 75%", once: true } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cx = 270, cy = 240;

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="sec-text inline-block mb-4 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200">
            SECURITY & COMPLIANCE
          </div>
          <h2 className="sec-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Security and Governance Built for Enterprise Requirements.
          </h2>
          <p className="sec-text text-lg text-gray-500 max-w-2xl mx-auto">
            Protect learner data and maintain compliance through enterprise-grade security controls and deployment flexibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="sec-diagram flex justify-center">
            <svg viewBox="0 0 540 480" className="w-full max-w-md">
              {rings.map((ring, i) => (
                <g key={i}>
                  <circle
                    className="sec-ring"
                    cx={cx}
                    cy={cy}
                    r={ring.r}
                    fill={ring.color}
                    stroke={i === 3 ? "#F5C518" : "#d0d0d0"}
                    strokeWidth={i === 3 ? "2" : "1"}
                    opacity={1 - i * 0.05}
                  />
                  <text
                    x={cx}
                    y={cy - ring.r + 18}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={i === 3 ? "#0a0a0a" : "#888"}
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {ring.label}
                  </text>
                </g>
              ))}

              <circle cx={cx} cy={cy} r="28" fill="#0a0a0a" />
              <text x={cx} y={cy - 3} textAnchor="middle" fontSize="8" fontWeight="bold" fill="white" fontFamily="Space Grotesk, sans-serif">Learner</text>
              <text x={cx} y={cy + 9} textAnchor="middle" fontSize="7" fill="#F5C518" fontFamily="Space Grotesk, sans-serif">Data</text>

              {compliance.map((c, i) => {
                const angle = -60 + i * 60;
                const rad = (angle * Math.PI) / 180;
                const bx = cx + 230 * Math.cos(rad);
                const by = cy - 230 * Math.sin(rad);
                return (
                  <g key={i} className="sec-badge">
                    <circle cx={bx} cy={by} r="30" fill="#0a0a0a" style={{ filter: "drop-shadow(0 0 8px rgba(245,197,24,0.4))" }} />
                    <text x={bx} y={by - 2} textAnchor="middle" fontSize="7" fontWeight="bold" fill="#F5C518" fontFamily="Space Grotesk, sans-serif">
                      {c.label.split(" ")[0]}
                    </text>
                    <text x={bx} y={by + 9} textAnchor="middle" fontSize="6" fill="white" fontFamily="Space Grotesk, sans-serif">
                      {c.label.split(" ").slice(1).join(" ")}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#0a0a0a] mb-4">Compliance Standards</h3>
              <div className="space-y-3">
                {compliance.map((c, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#f9f9f9] border border-gray-100">
                    <div className="w-10 h-10 rounded-lg bg-[#0a0a0a] flex items-center justify-center flex-shrink-0">
                      <span className="text-[#F5C518] text-xs font-black">{c.label.split(" ")[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#0a0a0a] text-sm">{c.label}</p>
                      <p className="text-gray-500 text-xs">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sec-features">
              <h3 className="text-xl font-bold text-[#0a0a0a] mb-4">Security Features</h3>
              <div className="grid grid-cols-1 gap-2">
                {features.map((f, i) => (
                  <div key={i} className="sec-feature flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9f9f9] transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F5C518] mt-2 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-[#0a0a0a] text-sm">{f.label}</span>
                      <span className="text-gray-500 text-sm"> — {f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
