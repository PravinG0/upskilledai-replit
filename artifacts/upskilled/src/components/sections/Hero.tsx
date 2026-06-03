import { useEffect, useRef } from "react";
import { gsap } from "@/gsap-setup";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Neural Network Animation
      const lines = gsap.utils.toArray(".nn-line");
      const nodes = gsap.utils.toArray(".nn-node");

      lines.forEach((line: any) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: gsap.utils.random(1.5, 3),
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
          delay: gsap.utils.random(0, 1)
        });
      });

      gsap.to(nodes, {
        scale: 1.15,
        transformOrigin: "center center",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.1,
          from: "random"
        }
      });

      // 2. Mouse Parallax
      const onMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 40;
        const y = (e.clientY / window.innerHeight - 0.5) * 40;
        gsap.to(svgRef.current, {
          x,
          y,
          duration: 1,
          ease: "power2.out"
        });
      };
      window.addEventListener("mousemove", onMouseMove);

      // 3. Headline Stagger
      if (titleRef.current) {
        const spans = titleRef.current.querySelectorAll("span");
        gsap.from(spans, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.2
        });
      }

      // 4. Fade up rest
      gsap.from(".hero-fade-up", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 1.2
      });

      return () => window.removeEventListener("mousemove", onMouseMove);
    }, container);

    return () => ctx.revert();
  }, []);

  const headline = "The Platform Where Learning Becomes Capability.";

  return (
    <section ref={container} className="relative min-h-[100dvh] flex flex-col justify-center items-center px-6 md:px-12 pt-24 pb-12 overflow-hidden bg-white">
      {/* Background Neural Network SVG */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#0a0a0a" strokeWidth="1.5" fill="none">
          {/* Left column → center column */}
          <line className="nn-line" x1="120" y1="160" x2="360" y2="240" />
          <line className="nn-line" x1="120" y1="320" x2="360" y2="240" />
          <line className="nn-line" x1="120" y1="480" x2="360" y2="400" />
          <line className="nn-line" x1="120" y1="640" x2="360" y2="560" />
          <line className="nn-line" x1="120" y1="160" x2="360" y2="400" />
          <line className="nn-line" x1="120" y1="320" x2="360" y2="560" />
          <line className="nn-line" x1="120" y1="480" x2="360" y2="240" />
          <line className="nn-line" x1="120" y1="640" x2="360" y2="400" />
          {/* Center column → right column */}
          <line className="nn-line" x1="360" y1="240" x2="600" y2="160" />
          <line className="nn-line" x1="360" y1="240" x2="600" y2="400" />
          <line className="nn-line" x1="360" y1="400" x2="600" y2="320" />
          <line className="nn-line" x1="360" y1="400" x2="600" y2="560" />
          <line className="nn-line" x1="360" y1="560" x2="600" y2="400" />
          <line className="nn-line" x1="360" y1="560" x2="600" y2="640" />
          {/* Right column → far right */}
          <line className="nn-line" x1="600" y1="160" x2="840" y2="240" />
          <line className="nn-line" x1="600" y1="320" x2="840" y2="240" />
          <line className="nn-line" x1="600" y1="400" x2="840" y2="400" />
          <line className="nn-line" x1="600" y1="560" x2="840" y2="400" />
          <line className="nn-line" x1="600" y1="640" x2="840" y2="560" />
          <line className="nn-line" x1="840" y1="240" x2="1080" y2="320" />
          <line className="nn-line" x1="840" y1="400" x2="1080" y2="320" />
          <line className="nn-line" x1="840" y1="560" x2="1080" y2="480" />
        </g>
        <g fill="#F5C518">
          {/* Left column nodes */}
          <circle className="nn-node" cx="120" cy="160" r="5" />
          <circle className="nn-node" cx="120" cy="320" r="5" />
          <circle className="nn-node" cx="120" cy="480" r="5" />
          <circle className="nn-node" cx="120" cy="640" r="5" />
          {/* Center-left nodes */}
          <circle className="nn-node" cx="360" cy="240" r="7" />
          <circle className="nn-node" cx="360" cy="400" r="7" />
          <circle className="nn-node" cx="360" cy="560" r="7" />
          {/* Center nodes */}
          <circle className="nn-node" cx="600" cy="160" r="6" />
          <circle className="nn-node" cx="600" cy="320" r="6" />
          <circle className="nn-node" cx="600" cy="400" r="6" />
          <circle className="nn-node" cx="600" cy="560" r="6" />
          <circle className="nn-node" cx="600" cy="640" r="6" />
          {/* Right nodes */}
          <circle className="nn-node" cx="840" cy="240" r="7" />
          <circle className="nn-node" cx="840" cy="400" r="7" />
          <circle className="nn-node" cx="840" cy="560" r="7" />
          {/* Far right */}
          <circle className="nn-node" cx="1080" cy="320" r="8" opacity="0.8" />
          <circle className="nn-node" cx="1080" cy="480" r="8" opacity="0.8" />
        </g>
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <div className="hero-fade-up inline-block mb-6 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 uppercase border border-gray-200">
          AI-POWERED LEARNING PLATFORM
        </div>
        
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#0a0a0a] mb-8 leading-[1.05]">
          {headline.split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-3 lg:mr-4">{word}</span>
          ))}
        </h1>

        <p className="hero-fade-up text-xl md:text-2xl font-medium text-gray-800 mb-4 max-w-3xl">
          Learning isn't measured by course completions. It's measured by what people can do after they learn.
        </p>

        <p className="hero-fade-up text-lg text-gray-500 mb-10 max-w-4xl">
          Upskilled combines AI tutors, integrated coding labs, automated assessments, career pathways, and learning intelligence to build real-world skills — and prove real-world outcomes.
        </p>

        <div className="hero-fade-up flex flex-col sm:flex-row gap-4 mb-16">
          <Button className="bg-[#F5C518] hover:bg-[#d4aa15] text-[#0a0a0a] rounded-full px-8 py-6 text-lg font-semibold shadow-lg transition-transform hover:scale-105">
            Start Free Trial &rarr;
          </Button>
          <Button variant="outline" className="border-2 border-gray-200 hover:border-gray-300 text-[#0a0a0a] rounded-full px-8 py-6 text-lg font-semibold bg-white transition-transform hover:scale-105">
            <Play className="w-5 h-5 mr-2" /> Book a Demo
          </Button>
        </div>

        <div className="hero-fade-up flex flex-col items-center text-sm font-medium text-gray-400 mt-auto">
          <span className="uppercase tracking-widest text-xs mb-3 text-gray-400">Trusted Learning Infrastructure</span>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 max-w-3xl text-gray-500">
            AI-Powered Learning &middot; Integrated Jupyter Labs &middot; Automated Assessments &middot; Career Development &middot; Measurable Outcomes &middot; SOC 2 &middot; HIPAA &middot; ISO 27001
          </div>
        </div>
      </div>
    </section>
  );
}
