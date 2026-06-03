import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/gsap-setup";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in on page load
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Smart hide/show on scroll
      let lastScrollY = window.scrollY;
      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          if (self.scrollY > 50) {
            if (self.direction === 1) { // scrolling down
              gsap.to(navRef.current, { yPercent: -100, duration: 0.3, ease: "power2.out" });
            } else { // scrolling up
              gsap.to(navRef.current, { yPercent: 0, duration: 0.3, ease: "power2.out" });
            }
          } else {
            gsap.to(navRef.current, { yPercent: 0, duration: 0.3, ease: "power2.out" });
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header 
      ref={navRef} 
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="font-bold text-2xl tracking-tight text-[#0a0a0a]">
        Upskilled
      </div>
      <Button className="bg-[#F5C518] hover:bg-[#d4aa15] text-[#0a0a0a] rounded-full px-6 font-semibold shadow-sm transition-all hover:scale-105">
        Start Free Trial
      </Button>
    </header>
  );
}
