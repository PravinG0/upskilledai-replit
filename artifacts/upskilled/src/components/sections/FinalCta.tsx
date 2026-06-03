import { useEffect, useRef } from "react";
import { gsap } from "@/gsap-setup";
import { Button } from "@/components/ui/button";

const PARTICLE_COUNT = 60;

export default function FinalCta() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLButtonElement>(null);
  const secondaryBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-label", { opacity: 0, y: -20, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } });
      gsap.from(".cta-headline", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        delay: 0.2,
      });
      gsap.from(".cta-body", { opacity: 0, y: 30, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 60%" }, delay: 0.5 });
      gsap.from(".cta-btns", { opacity: 0, y: 20, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 55%" }, delay: 0.7 });

      gsap.utils.toArray<HTMLElement>(".particle").forEach((p) => {
        gsap.to(p, {
          y: `-=${gsap.utils.random(60, 200)}`,
          x: `+=${gsap.utils.random(-40, 40)}`,
          opacity: 0,
          duration: gsap.utils.random(3, 7),
          repeat: -1,
          ease: "none",
          delay: gsap.utils.random(0, 4),
        });
      });

      gsap.to(".cta-glow", { scale: 1.3, opacity: 0.5, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });

      const magneticMouse = (e: MouseEvent, el: HTMLElement | null) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.25;
        const dy = (e.clientY - cy) * 0.25;
        gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
      };

      const resetMagnetic = (el: HTMLElement | null) => {
        if (!el) return;
        gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "power2.out" });
      };

      const onMove = (e: MouseEvent) => {
        magneticMouse(e, primaryBtnRef.current);
        magneticMouse(e, secondaryBtnRef.current);
      };
      const onLeave = () => {
        resetMagnetic(primaryBtnRef.current);
        resetMagnetic(secondaryBtnRef.current);
      };

      const section = sectionRef.current;
      section?.addEventListener("mousemove", onMove);
      section?.addEventListener("mouseleave", onLeave);

      return () => {
        section?.removeEventListener("mousemove", onMove);
        section?.removeEventListener("mouseleave", onLeave);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 bg-[#0a0a0a] text-white overflow-hidden">
      {[...Array(PARTICLE_COUNT)].map((_, i) => (
        <div
          key={i}
          className="particle absolute rounded-full pointer-events-none"
          style={{
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            background: Math.random() > 0.6 ? "#F5C518" : "rgba(255,255,255,0.3)",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.6 + 0.1,
          }}
        />
      ))}

      <div className="absolute inset-0 pointer-events-none">
        <svg viewBox="0 0 1200 600" className="w-full h-full opacity-5">
          {[...Array(8)].map((_, i) => {
            const cx = 100 + i * 150;
            const cy = 300 + Math.sin(i * 1.2) * 100;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="30" fill="none" stroke="#F5C518" strokeWidth="1" />
                {i < 7 && <line x1={cx + 30} y1={cy} x2={cx + 120} y2={300 + Math.sin((i + 1) * 1.2) * 100} stroke="#F5C518" strokeWidth="0.5" />}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <div className="cta-label inline-block mb-6 px-4 py-1 bg-white/10 rounded-full text-xs font-bold tracking-widest text-[#F5C518] uppercase border border-white/10">
          GET STARTED TODAY
        </div>

        <h2 className="cta-headline text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-8 leading-tight">
          Ready to Transform Learning Into Measurable Outcomes?
        </h2>

        <p className="cta-body text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
          Whether you are training employees, educating students, or developing future talent, Upskilled provides the tools to create engaging learning experiences, validate skills, and deliver measurable success.
        </p>

        <div className="cta-btns flex flex-col sm:flex-row gap-5 items-center">
          <div className="relative">
            <div className="cta-glow absolute inset-0 bg-[#F5C518] rounded-full blur-xl opacity-40 scale-110 pointer-events-none" />
            <button
              ref={primaryBtnRef}
              className="relative bg-[#F5C518] hover:bg-[#d4aa15] text-[#0a0a0a] rounded-full px-10 py-5 text-lg font-bold shadow-2xl hover:shadow-[0_0_40px_rgba(245,197,24,0.4)] transition-colors"
              data-testid="button-book-personalized-demo"
            >
              Book a Personalized Demo &rarr;
            </button>
          </div>
          <button
            ref={secondaryBtnRef}
            className="text-gray-400 hover:text-white font-semibold underline underline-offset-4 transition-colors px-4 py-2"
            data-testid="button-talk-to-specialist"
          >
            Talk to a Learning Specialist
          </button>
        </div>
      </div>
    </section>
  );
}
