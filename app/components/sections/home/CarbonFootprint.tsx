'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Settings } from 'lucide-react';
import SectionDivider from './SectionDivider';

const SCOPES = [
  {
    id: "1",
    title: "Scope 1 — Direct Emissions",
    description: "Emissions from sources that your organization owns or controls directly — such as fuel combustion, company vehicles, or on-site manufacturing activities."
  },
  {
    id: "2",
    title: "Scope 2 — Indirect Energy Emissions",
    description: "Emissions from the generation of purchased electricity, steam, heating, or cooling consumed by your organization."
  },
  {
    id: "3",
    title: "Scope 3 — Value Chain Emissions",
    description: "All other indirect emissions that occur in your value chain — including supplier operations, product transportation, business travel, and product use."
  }
];

// --- 2. ANIMATION VARIANTS ---
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };
  
  const fadeInDown = {
      hidden: { opacity: 0, y: -30 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
    };

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

export default function CarbonFootprint() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-[#EFF4FF] overflow-hidden">
      <div className="mx-auto px-52 flex flex-col items-center">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInDown}
          className="text-center max-w-4xl flex flex-col items-center"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 font-roboto text-[#0A3645] text-sm mb-4">
            <Settings size={16} className="text-[#1C9CBD]" /> 
            <span className="">Services</span>
          </div>

          <h2 className="text-4xl lg:text-5xl pb-1 font-bold font-lato bg-linear-90 from-[#0A3645] to-[#1986AB] text-transparent bg-clip-text mb-6">
            Carbon Footprint Services
          </h2>
          
          <p className="text-[#50717D] text-sm font-roboto md:text-base mb-5 text-center">
            Understand, measure, and reduce your organization’s environmental impact through data-driven ESG analytics.
          </p>

          {/* Explore Button */}
          <div
            className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/esg"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.sessionStorage.setItem("restoreSectionId", "carbon-footprint");
                }
              }}
              className="group relative font-roboto inline-flex items-center gap-2 rounded-[10px] bg-[#F8F9FA] px-8 py-2.5 text-xs text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
              Explore Carbon Footprint
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>


        {/* --- SCOPES GRID --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-18 w-full"
        >
          {SCOPES.map((scope) => (
            <motion.div 
              key={scope.id} 
              variants={fadeInUp}
              className="relative group p-6 flex flex-col"
            >
              {/* Large Background Number */}
              <div className="absolute top-8 -right-14 font-roboto text-[275px] leading-none font-bold select-none pointer-events-none z-0">
                <span className="bg-gradient-to-b from-[#1C9CBD]/75  to-90% to-[#4ADEB74D]/50 text-transparent bg-clip-text">
                    {scope.id}
                </span>
              </div>

              {/* Content (Sits on top of number) */}
              <div className="relative z-10 mt-16 lg:mt-24">
                  <h3 className="text-xl font-medium leading-[150%] text-[#0A3645] mb-4">
                    {scope.title}
                  </h3>
                  <p className="text-[#0A3645B2] text-sm">
                    {scope.description}
                  </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
      {/* Bottom Divider Component */}
      <div className="w-full mt-10">
                <SectionDivider />
            </div>
    </section>
  );
}