import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const steps = [
  {
    number: "01",
    title: "Learn",
    subtitle: "Build Foundational Knowledge",
    body: "Structured learning experiences that build understanding from the ground up — at the learner's pace, with AI support available throughout.",
    color: "#F5C518",
  },
  {
    number: "02",
    title: "Practice",
    subtitle: "Apply Concepts Immediately",
    body: "Hands-on exercises and interactive Jupyter Labs let learners apply what they just learned — without switching tools or setting up environments.",
    color: "#0a0a0a",
  },
  {
    number: "03",
    title: "Apply",
    subtitle: "Solve Real-World Challenges",
    body: "Practical projects and guided activities that mirror real job tasks — building the muscle memory that makes skills stick and transfer.",
    color: "#F5C518",
  },
  {
    number: "04",
    title: "Succeed",
    subtitle: "Demonstrate Competency",
    body: "Measurable outcomes, certifications, and career opportunities confirm what learners have built — not just what they watched or clicked through.",
    color: "#0a0a0a",
  },
];

const StepIllustration = ({ step }: { step: number }) => {
  if (step === 0)
    return (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 md:w-64 md:h-64">
        {[...Array(5)].map((_, row) =>
          [...Array(5)].map((_, col) => (
            <circle key={`${row}-${col}`} cx={30 + col * 35} cy={30 + row * 35} r="5" fill="#F5C518" opacity={0.3 + (row + col) * 0.07} />
          ))
        )}
        <circle cx="100" cy="100" r="18" fill="#F5C518" opacity="0.9" />
        <circle cx="100" cy="100" r="8" fill="#0a0a0a" />
      </svg>
    );
  if (step === 1)
    return (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 md:w-64 md:h-64">
        <rect x="20" y="20" width="160" height="120" rx="8" stroke="#0a0a0a" strokeWidth="2" fill="#f9f9f9" />
        <text x="35" y="55" fontFamily="monospace" fontSize="12" fill="#F5C518">{"import pandas as pd"}</text>
        <text x="35" y="75" fontFamily="monospace" fontSize="12" fill="#0a0a0a">{"df.head()"}</text>
        <rect x="35" y="95" width="130" height="2" fill="#e5e5e5" />
        <rect x="35" y="105" width="40" height="16" rx="3" fill="#F5C518" opacity="0.8" />
        <text x="41" y="117" fontFamily="monospace" fontSize="9" fill="#0a0a0a">{"Run"}</text>
        <circle cx="170" cy="30" r="5" fill="#F5C518" />
      </svg>
    );
  if (step === 2)
    return (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 md:w-64 md:h-64">
        <circle cx="50" cy="100" r="20" fill="#F5C518" opacity="0.8" />
        <circle cx="150" cy="100" r="20" fill="#0a0a0a" opacity="0.8" />
        <path d="M72 100 L128 100" stroke="#F5C518" strokeWidth="3" strokeDasharray="6 4" />
        <polygon points="128,95 140,100 128,105" fill="#F5C518" />
        <text x="44" y="105" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#0a0a0a">Task</text>
        <text x="140" y="90" fontFamily="sans-serif" fontSize="8" fill="#0a0a0a">Real</text>
        <text x="139" y="100" fontFamily="sans-serif" fontSize="8" fill="#F5C518">World</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 md:w-64 md:h-64">
      <polygon points="100,20 130,80 195,80 145,120 165,180 100,145 35,180 55,120 5,80 70,80" fill="#F5C518" opacity="0.9" />
      <polygon points="100,45 120,85 165,85 130,108 143,150 100,128 57,150 70,108 35,85 80,85" fill="white" opacity="0.6" />
      <circle cx="100" cy="100" r="12" fill="#0a0a0a" />
    </svg>
  );
};

export default function TheLearningExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const panels = gsap.utils.toArray<HTMLElement>(".exp-panel");
      const totalPanels = panels.length;

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth + window.innerWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      panels.forEach((panel) => {
        gsap.from(panel.querySelectorAll(".step-anim"), {
          opacity: 0,
          y: 40,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: ScrollTrigger.getById("exp-scroll") as any,
            start: "left center",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white overflow-hidden">
      <div className="sticky top-0 h-screen flex flex-col justify-start pt-8 overflow-hidden">
        <div className="text-center px-6 mb-8">
          <div className="inline-block mb-3 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200">
            THE LEARNING EXPERIENCE
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-3">
            Built for Real Skill Development.
          </h2>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Real learning doesn't happen when someone watches a video. It happens when they practice, experiment, fail, improve — and eventually master a skill.
          </p>
        </div>

        <div ref={trackRef} className="flex" style={{ width: `${steps.length * 100}vw` }}>
          {steps.map((step, i) => (
            <div
              key={i}
              className="exp-panel flex-shrink-0 w-screen h-[calc(100vh-220px)] flex flex-col md:flex-row items-center justify-center px-8 md:px-20 gap-12"
              style={{ background: i % 2 === 0 ? "#ffffff" : "#f9f9f9" }}
            >
              <div className="flex-1 max-w-lg">
                <div className="step-anim text-[120px] md:text-[180px] font-black leading-none text-gray-100 select-none mb-2">
                  {step.number}
                </div>
                <div className="step-anim flex items-center gap-3 mb-4">
                  <div className="w-8 h-1 rounded-full" style={{ background: step.color }} />
                  <span className="text-sm font-bold tracking-widest uppercase text-gray-500">
                    {step.title}
                  </span>
                </div>
                <h3 className="step-anim text-2xl md:text-4xl font-bold text-[#0a0a0a] mb-4">
                  {step.subtitle}
                </h3>
                <p className="step-anim text-lg text-gray-500 leading-relaxed">{step.body}</p>
              </div>
              <div className="step-anim flex-shrink-0 flex items-center justify-center">
                <StepIllustration step={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
