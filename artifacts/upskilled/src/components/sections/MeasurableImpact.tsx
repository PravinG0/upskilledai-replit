import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const metrics = [
  { value: 80, suffix: "%", label: "Grading Time Reduced", desc: "From 60% of instructor time on grading to under 10%" },
  { value: 40, suffix: "%", label: "Faster Onboarding", desc: "New hires reach productivity faster with AI-guided onboarding" },
  { value: 3, suffix: "x", label: "Faster Time-to-Skill", desc: "Hands-on labs drive 3x faster skill acquisition than video-only learning" },
  { value: 5, suffix: " min", label: "Doubt Resolution", desc: "Down from 8 hours — AI answers learner questions in under 5 minutes" },
  { value: 5, prefix: "<$", suffix: "", label: "Per Learner Per Month", desc: "Open-source base + predictable cloud pricing. Compare to $15–$60 on Coursera or LinkedIn Learning." },
];

const outcomes = [
  { title: "Track Skill Development", desc: "Understand how learners progress from foundational knowledge to practical competency." },
  { title: "Monitor Workforce Readiness", desc: "Measure preparedness across teams, departments, classrooms, and learning programs." },
  { title: "Improve Learning Effectiveness", desc: "Identify which learning experiences deliver the strongest outcomes — and optimize spend." },
  { title: "Support Compliance Readiness", desc: "Track certifications, completions, and regulatory requirements with audit-ready logs." },
];

const CIRCUMFERENCE = 2 * Math.PI * 40;

export default function MeasurableImpact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const arcRefs = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".mi-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });
      gsap.from(".mi-outcome", { opacity: 0, x: -30, stagger: 0.1, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: ".mi-outcomes", start: "top 75%" } });
      gsap.from(".mi-card", { opacity: 0, y: 40, scale: 0.95, stagger: 0.1, duration: 0.6, ease: "back.out(1.5)", scrollTrigger: { trigger: ".mi-metrics", start: "top 75%" } });

      metrics.forEach((metric, i) => {
        const el = counterRefs.current[i];
        const arc = arcRefs.current[i];
        if (!el || !arc) return;

        const obj = { val: 0 };
        const percent = Math.min(metric.value, 100) / 100;
        const offset = CIRCUMFERENCE * (1 - percent);

        gsap.set(arc, { strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE });

        gsap.to(obj, {
          val: metric.value,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = (metric.prefix || "") + (Number.isInteger(metric.value) ? Math.round(obj.val) : obj.val.toFixed(1)) + metric.suffix;
          },
          scrollTrigger: { trigger: ".mi-metrics", start: "top 80%", once: true },
        });

        gsap.to(arc, {
          strokeDashoffset: offset,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: ".mi-metrics", start: "top 80%", once: true },
        });
      });

      const floaters = gsap.utils.toArray<HTMLElement>(".floater-dot");
      floaters.forEach((dot) => {
        gsap.to(dot, {
          y: -40,
          opacity: 0,
          duration: gsap.utils.random(2, 4),
          repeat: -1,
          ease: "none",
          delay: gsap.utils.random(0, 3),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-white overflow-hidden relative">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="floater-dot absolute w-1.5 h-1.5 rounded-full bg-[#F5C518] opacity-40 pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <div className="mi-text inline-block mb-4 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200">
            MEASURABLE IMPACT
          </div>
          <h2 className="mi-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Measure What Matters.
          </h2>
          <p className="mi-text text-lg text-gray-500 max-w-2xl mx-auto">
            Learning initiatives should deliver more than course completions. They should improve capability, readiness, performance, and growth.
          </p>
        </div>

        <div className="mi-outcomes grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
          {outcomes.map((o, i) => (
            <div key={i} className="mi-outcome flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-[#f9f9f9]">
              <div className="w-2 h-2 rounded-full bg-[#F5C518] mt-2 flex-shrink-0" />
              <div>
                <p className="font-bold text-[#0a0a0a] mb-1">{o.title}</p>
                <p className="text-gray-500 text-sm">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mi-metrics grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {metrics.map((metric, i) => (
            <div key={i} className="mi-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center hover:shadow-md hover:border-[#F5C518]/30 transition-all">
              <div className="relative mb-4">
                <svg width="96" height="96" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#f0f0f0" strokeWidth="6" />
                  <circle
                    ref={(el) => { arcRefs.current[i] = el; }}
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="#F5C518"
                    strokeWidth="6"
                    strokeLinecap="round"
                    transform="rotate(-90 48 48)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    ref={(el) => { counterRefs.current[i] = el; }}
                    className="text-lg font-black text-[#0a0a0a]"
                  >
                    {metric.prefix || ""}{0}{metric.suffix}
                  </span>
                </div>
              </div>
              <p className="font-bold text-[#0a0a0a] text-sm mb-1">{metric.label}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{metric.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
