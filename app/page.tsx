import Hero from "./components/sections/home/Hero";
import About from "./components/sections/home/About";
import Services from "./components/sections/home/Services";
import CarbonFootprint from "./components/sections/home/CarbonFootprint";
import CRMSection from "./components/sections/home/CRMSection";
import Contact from "./components/sections/home/Contact";
import ZoomIntro from "./components/sections/home/ZoomIntro";
import Platforms from "./components/sections/home/Platforms";

export default function Home() {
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
      
          <ZoomIntro>
            <Platforms/>
          </ZoomIntro>

      <section id="contact">
          <Contact />
        </section>

    </div>
  );
}