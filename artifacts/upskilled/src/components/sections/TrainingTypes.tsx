import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const types = [
  {
    title: "Employee Onboarding",
    desc: "Accelerate readiness through structured onboarding journeys and guided learning experiences. 40% faster time-to-productivity.",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    color: "#F5C518",
  },
  {
    title: "Corporate Training",
    desc: "Deliver scalable learning programs that support workforce development and employee growth across any size organization.",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    color: "#0a0a0a",
  },
  {
    title: "Compliance Training",
    desc: "Maintain audit readiness through certifications, assessments, automated reporting, and compliance tracking.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    color: "#F5C518",
  },
  {
    title: "Workforce Upskilling",
    desc: "Develop future-ready teams through practical learning experiences and skill-based development pathways.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    color: "#0a0a0a",
  },
  {
    title: "Higher Education",
    desc: "Deliver engaging academic learning experiences that combine theory with hands-on coding lab practice.",
    icon: "M12 14l9-5-9-5-9 5 9 5zm0 7l-9-5 9 5 9-5-9 5zM12 14l-9-5 9-5 9 5-9 5z",
    color: "#F5C518",
  },
  {
    title: "Technical Training",
    desc: "Enable learners to develop programming, data science, AI, cloud, and tech skills through integrated coding labs.",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    color: "#0a0a0a",
  },
  {
    title: "Certification Programs",
    desc: "Create structured certification pathways with assessments, competency validation, and credential management.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    color: "#F5C518",
  },
  {
    title: "Data Science Labs",
    desc: "Live Jupyter notebooks, in-notebook AI tutor, auto-graded code review — scale to thousands without manual effort.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    color: "#0a0a0a",
  },
];

export default function TrainingTypes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tt-header", {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

      const track = trackRef.current;
      if (!track) return;

      const cards = gsap.utils.toArray<HTMLElement>(".tt-card");

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 96),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          ease: "power2.out",
          delay: i * 0.05,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#f9f9f9] overflow-hidden">
      <div className="sticky top-0 pt-16 pb-0 overflow-hidden" style={{ height: "100svh" }}>
        <div className="text-center px-6 mb-10">
          <div className="tt-header inline-block mb-3 px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200 shadow-sm">
            By Training Type
          </div>
          <h2 className="tt-header text-3xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-3">
            Flexible Solutions Designed for Modern Learning Environments.
          </h2>
          <p className="tt-header text-base text-gray-500 max-w-2xl mx-auto">
            From employee onboarding to university bootcamps — Upskilled adapts to every training context and learning need.
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 px-12 items-center"
          style={{ width: `max-content`, paddingRight: "5rem" }}
        >
          {types.map((type, i) => (
            <div
              key={i}
              className="tt-card flex-shrink-0 w-72 rounded-2xl p-7 border border-gray-200 shadow-sm bg-white hover:shadow-lg hover:border-[#F5C518]/40 transition-all hover:-translate-y-1 cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: type.color === "#F5C518" ? "rgba(245,197,24,0.12)" : "rgba(10,10,10,0.06)" }}
              >
                <svg className="w-6 h-6" fill="none" stroke={type.color} strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={type.icon} />
                </svg>
              </div>
              <div
                className="text-xs font-black tracking-widest uppercase mb-2"
                style={{ color: type.color }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-bold text-[#0a0a0a] mb-3">{type.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{type.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
