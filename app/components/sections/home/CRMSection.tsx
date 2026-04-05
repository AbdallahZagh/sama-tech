'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Settings } from 'lucide-react';
import SectionDivider from './SectionDivider';

// --- 1. DATA ---
const CRM_FEATURES = [
  {
    title: "Smart Resource Management",
    description: "Optimize drivers, suppliers, halls, and bookings with real-time data.",
    image: "/home-imgs/crm-img1.png" 
  },
  {
    title: "Enhanced Customer Experience",
    description: "Track requests and performance indicators with clarity.",
    image: "/home-imgs/crm-img2.png"
  },
  {
    title: "Intelligent Governance",
    description: "Ensure transparency through smart analytics and KPI-based insights.",
    image: "/home-imgs/crm-img3.png"
  },
  {
    title: "AI-Powered Optimization",
    description: "Automate and allocate resources efficiently, in real time.",
    image: "/home-imgs/crm-img4.png"
  },
  {
    title: "Full Integration",
    description: "Seamlessly connects with ERP, HRMS, ESG systems, and mobile apps.",
    image: "/home-imgs/crm-img5.png"
  },
  {
    title: "Complete Digitalization",
    description: "Supporting your path toward full digital transformation.",
    image: "/home-imgs/crm-img6.png"
  },
];

// --- 2. ANIMATION VARIANTS (FIXED) ---

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" as const } 
  }
};

const cardEntrance = {
  hidden: (index: number) => ({
    opacity: 0,
    y: 40,
    x: index % 2 === 0 ? -30 : 30,
    rotate: index % 2 === 0 ? -1 : 1,
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    transition: {
      type: "tween" as const,
      duration: 0.5,
      ease: "easeOut" as const
    }
  }
};

export default function CRMSection() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-[#EFF4FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeInUp}
          className="text-center mb-16 flex flex-col items-center relative z-10"
        >
          <div className="flex items-center gap-2 font-roboto text-[#0A3645] text-sm mb-4">
            <Settings size={16} className="text-[#1C9CBD]" /> 
            <span className="">Services</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold pb-1 font-lato bg-linear-90 from-[#0A3645] to-[#1986AB] text-transparent bg-clip-text mb-6">
            Customer Relationship Management (CRM)
          </h2>
          
          <p className="text-[#50717D] text-sm font-roboto mb-5 text-center">
            Our MRC CRM System is designed to transform the way you manage customers, resources, and operations. With complete digital automation and real-time optimization, it ensures transparency, efficiency, and a seamless experience for all users.
          </p>

          <div
            className="inline-flex rounded-[10px] p-px transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/crm"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.sessionStorage.setItem("restoreSectionId", "crm");
                }
              }}
              className="group font-roboto relative inline-flex items-center gap-2 rounded-[10px] bg-[#F5FAFF] px-8 py-2.5 text-xs text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
              Explore CRM
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* <motion.div 
             variants={floatAnimation}
             animate="animate"
             className="absolute -right-8 -bottom-12 md:right-10 md:bottom-0 text-[#1C9CBD] opacity-80 pointer-events-none"
          >
             <Send size={40} strokeWidth={1.5} className="-rotate-45" />
          </motion.div> */}
        </motion.div>


        {/* --- CRM CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
          {CRM_FEATURES.map((feature, index) => (
            <motion.div 
              key={index} 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={index} 
              variants={cardEntrance}
              layout={false}
            >
              <div className="rounded-[32px] font-roboto p-8 flex flex-col items-center text-center h-full">
                <div className="relative w-full h-[380px] mb-8 flex items-center justify-center">
                  <div className="absolute top-1/2 left-1/3 w-60 h-60 z-0 inset-0 bg-[#4ADE80CC]/50 blur-[250px] rounded-full" />
                  <div className="absolute top-1/3 left-1/4 w-60 h-60 z-0 inset-0 bg-[#22D3EECC]/50 blur-[250px] rounded-full" />
                  <div className="w-full h-full flex items-center justify-center z-10 bg-[#F7FBFF] rounded-2xl group-hover:bg-[#F1F5F9] transition-colors">
                    <Image 
                      src={feature.image}
                      alt={feature.title}
                      width={180}
                      height={180}
                      className="object-contain w-[65%] opacity-90"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-[#50717D] text-center text-sm">{feature.title}</h3>
                  <p className="text-[#0A3645] text-xl font-semibold text-center max-w-md">
                    {feature.description}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
      {/* Bottom Divider Component */}
      <div className="w-full mt-10">
                <SectionDivider />
            </div>
    </section>
  );
}