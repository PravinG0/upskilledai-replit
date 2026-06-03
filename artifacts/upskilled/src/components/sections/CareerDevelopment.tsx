import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";

const learnerItems = [
  "Explore jobs aligned with acquired skills",
  "Discover internships and full-time roles",
  "Connect certifications with career growth",
  "Build stronger career pathways",
  "Move from learning to employment faster",
];

const orgItems = [
  "Post opportunities within the platform",
  "Connect trained learners with openings",
  "Support student placement initiatives",
  "Promote internal career mobility",
  "Strengthen learning-to-employment outcomes",
];

const waypoints = [
  { label: "Learning", x: 60, y: 200 },
  { label: "Practice", x: 200, y: 120 },
  { label: "Certify", x: 380, y: 160 },
  { label: "Apply", x: 540, y: 100 },
  { label: "Employment", x: 700, y: 200 },
];

export default function CareerDevelopment() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cd-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });
      gsap.from(".cd-list-l", { opacity: 0, x: -30, stagger: 0.1, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 50%" } });
      gsap.from(".cd-list-r", { opacity: 0, x: 30, stagger: 0.1, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 50%" } });

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ".cd-path-wrap", start: "top 70%", once: true },
        });
      }

      gsap.from(".cd-waypoint", {
        scale: 0,
        opacity: 0,
        transformOrigin: "center center",
        stagger: 0.25,
        duration: 0.5,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".cd-path-wrap", start: "top 70%", once: true },
        delay: 0.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="cd-text inline-block mb-4 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200">
            CAREER DEVELOPMENT
          </div>
          <h2 className="cd-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Connect Learning with Career Growth.
          </h2>
          <p className="cd-text text-lg text-gray-500 max-w-2xl mx-auto">
            Learning should lead to opportunity. Upskilled enables organizations, colleges, universities, and training providers to publish job opportunities directly within the platform.
          </p>
        </div>

        <div className="cd-path-wrap mb-16 overflow-hidden rounded-2xl bg-[#f9f9f9] p-8">
          <svg viewBox="0 0 760 320" className="w-full" preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#F5C518" />
              </marker>
            </defs>

            <path
              ref={pathRef}
              d="M60,200 C120,200 150,120 200,120 C260,120 320,160 380,160 C440,160 490,100 540,100 C610,100 650,200 700,200"
              stroke="#F5C518"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              markerEnd="url(#arrowhead)"
            />

            {waypoints.map((wp, i) => (
              <g key={i} className="cd-waypoint">
                <circle cx={wp.x} cy={wp.y} r={i === 0 || i === 4 ? 20 : 14} fill={i === 0 || i === 4 ? "#F5C518" : "white"} stroke={i === 0 || i === 4 ? "#F5C518" : "#e5e5e5"} strokeWidth="2" />
                <text
                  x={wp.x}
                  y={wp.y + (i === 0 || i === 4 ? 38 : 32)}
                  textAnchor="middle"
                  fontSize={i === 0 || i === 4 ? "13" : "11"}
                  fontWeight={i === 0 || i === 4 ? "bold" : "600"}
                  fill={i === 0 || i === 4 ? "#0a0a0a" : "#6b7280"}
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {wp.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-[#f9f9f9] rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#F5C518] flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="#0a0a0a" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a0a0a]">For Learners</h3>
            </div>
            <ul className="space-y-3">
              {learnerItems.map((item, i) => (
                <li key={i} className="cd-list-l flex items-start gap-3 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-[#F5C518]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F5C518]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0a0a0a] rounded-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#F5C518] flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="#0a0a0a" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">For Organizations</h3>
            </div>
            <ul className="space-y-3">
              {orgItems.map((item, i) => (
                <li key={i} className="cd-list-r flex items-start gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-[#F5C518]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F5C518]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
