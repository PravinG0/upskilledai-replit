import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "What is Upskilled?",
    a: "Upskilled is an AI-powered learning platform that combines learning management, integrated Jupyter labs, automated assessments, career development tools, and learning analytics to support workforce development and education. It is built on open-source Frappe Framework and is available via self-hosted, managed cloud, or private cloud deployment.",
  },
  {
    q: "How is Upskilled different from traditional LMS platforms?",
    a: "Unlike traditional LMS platforms that primarily focus on content delivery, Upskilled enables learners to practice skills through integrated Jupyter labs, receive AI-powered guidance in real time, and demonstrate competency through practical learning experiences. Instructors save up to 80% of their grading time through AI auto-grading.",
  },
  {
    q: "Does Upskilled support hands-on technical learning?",
    a: "Yes. Upskilled includes integrated Jupyter-powered coding labs that allow learners to write code, execute programs, analyze data, and complete practical exercises directly within the platform. An AI tutor is embedded in every notebook to provide hints, explain errors, and guide learners without them needing to leave the lesson.",
  },
  {
    q: "Can organizations post job opportunities on Upskilled?",
    a: "Yes. Upskilled includes a built-in Jobs module where organizations, colleges, universities, and training providers can publish job opportunities. Learners can discover relevant openings aligned with their skills, certifications, and learning progress — creating a complete learning-to-career pathway.",
  },
  {
    q: "Can educational institutions use Upskilled?",
    a: "Yes. Colleges, universities, bootcamps, and training providers can use Upskilled to deliver academic learning, technical training, certification programs, and blended learning experiences. The integrated Jupyter labs are especially well-suited for STEM and computer science programs.",
  },
  {
    q: "What deployment options are available?",
    a: "Organizations can choose from three deployment models: Cloud (managed on Frappe Cloud), Private Cloud (fully managed in your own environment), or Self-Hosted (free Community Edition on your own infrastructure). Enterprise customers can also deploy on-premises for strict data residency and compliance requirements.",
  },
  {
    q: "Is Upskilled secure?",
    a: "Yes. Upskilled supports enterprise-grade security controls and compliance standards including SOC 2, HIPAA, and ISO 27001 alignment. Security features include role-based access control, audit logging, MFA, SSO, data encryption, multi-tenant architecture, and private cloud deployment options.",
  },
];

function FaqItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!bodyRef.current) return;
    if (!initialized.current) {
      gsap.set(bodyRef.current, { height: 0, overflow: "hidden" });
      initialized.current = true;
    }

    if (isOpen) {
      gsap.set(bodyRef.current, { height: "auto" });
      const h = bodyRef.current.offsetHeight;
      gsap.from(bodyRef.current, { height: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(chevronRef.current, { rotation: 180, duration: 0.3, ease: "power2.out" });
    } else {
      gsap.to(bodyRef.current, { height: 0, duration: 0.3, ease: "power2.in" });
      gsap.to(chevronRef.current, { rotation: 0, duration: 0.3, ease: "power2.in" });
    }
  }, [isOpen]);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left hover:bg-gray-50 px-4 -mx-4 rounded-xl transition-colors group"
        data-testid={`faq-item-${q.slice(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
      >
        <span className="font-semibold text-[#0a0a0a] text-base md:text-lg pr-2 group-hover:text-[#0a0a0a]">{q}</span>
        <svg
          ref={chevronRef}
          className="w-5 h-5 flex-shrink-0 text-gray-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div ref={bodyRef} style={{ overflow: "hidden", height: 0 }}>
        <p className="pb-5 px-0 text-gray-500 leading-relaxed text-base">{a}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-text", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });
      gsap.from(".faq-item", { opacity: 0, y: 20, stagger: 0.08, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: ".faq-list", start: "top 75%", once: true } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 bg-[#f9f9f9] overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="faq-text text-4xl md:text-5xl font-black tracking-tight text-[#0a0a0a] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="faq-text text-xl font-medium text-gray-700 mb-2">Have questions? We have answers.</p>
          <p className="faq-text text-gray-500 mb-8 max-w-xl mx-auto">
            Everything you need to know about Upskilled — platform capabilities, AI features, deployment options, and integrations.
          </p>
          <Button className="faq-text bg-[#F5C518] hover:bg-[#d4aa15] text-[#0a0a0a] rounded-full px-8 py-5 font-bold shadow-md hover:scale-105 transition-transform" data-testid="button-book-demo">
            Book a 20-min Demo
          </Button>
        </div>

        <div className="faq-list bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <FaqItem
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
