import { useEffect, useRef } from "react";
import { gsap } from "@/gsap-setup";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TheLearningGap from "@/components/sections/TheLearningGap";
import TheLearningExperience from "@/components/sections/TheLearningExperience";
import JupyterLabs from "@/components/sections/JupyterLabs";
import AiPoweredTools from "@/components/sections/AiPoweredTools";
import MeasurableImpact from "@/components/sections/MeasurableImpact";
import TrainingTypes from "@/components/sections/TrainingTypes";
import CareerDevelopment from "@/components/sections/CareerDevelopment";
import Integrations from "@/components/sections/Integrations";
import Security from "@/components/sections/Security";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Add global page animations if any here
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="relative bg-white text-[#0a0a0a] min-h-screen overflow-hidden font-sans">
      <Navbar />
      <main>
        <Hero />
        <TheLearningGap />
        <TheLearningExperience />
        <JupyterLabs />
        <AiPoweredTools />
        <MeasurableImpact />
        <TrainingTypes />
        <CareerDevelopment />
        <Integrations />
        <Security />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
