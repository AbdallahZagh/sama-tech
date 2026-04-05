'use client';

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Hero from "./components/sections/home/Hero";
import About from "./components/sections/home/About";
import Services from "./components/sections/home/Services";
import CarbonFootprint from "./components/sections/home/CarbonFootprint";
import CRMSection from "./components/sections/home/CRMSection";
import Contact from "./components/sections/home/Contact";
import ZoomIntro from "./components/sections/home/ZoomIntro";
import Platforms from "./components/sections/home/Platforms";
import Certifications from "./components/sections/home/Certifications";

export default function Home() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname !== "/") return;

    // Let us control scroll position when returning to home
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const sectionId = window.sessionStorage.getItem("restoreSectionId");
    if (!sectionId) return;

    window.sessionStorage.removeItem("restoreSectionId");

    const scrollToSection = () => {
      const el = document.getElementById(sectionId);
      if (!el) return;

      const navbarOffset = 120;
      const rect = el.getBoundingClientRect();
      const targetY = rect.top + window.scrollY - navbarOffset;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    };

    // Defer a bit so we run after Next.js restores scroll
    setTimeout(scrollToSection, 50);
  }, [pathname]);

  return (
    <div className="w-full min-h-screen bg-[#EFF4FF]">

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="carbon-footprint">
        <CarbonFootprint />
      </section>

      <section id="crm">
        <CRMSection />
      </section>
      
      <section id="platforms">
        <ZoomIntro>
          <Platforms/>
        </ZoomIntro>
      </section>

      <section id="contact">
          <Contact />
        </section>

          <section id="certifications">
        <Certifications />
      </section>

    </div>
  );
}