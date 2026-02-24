'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';

// ... (Keep PLATFORMS data array same as before) ...
const PLATFORMS = [
  {
    id: "iot",
    tag: "Sama IOT",
    title: "Smart Control for Connected Systems",
    description: "Monitor, analyze, and automate real-time data points from sensors and devices to drive decisions and cut costs.",
    image: "/home-imgs/iot-platform.png", 
    align: "left", 
    color: "from-[#1C9CBD] to-[#55B6C4]",
  },
  {
    id: "esg",
    tag: "Carbon Footprint Platform",
    title: "Carbon Footprint, Measured with Precision",
    description: "Track, calculate, and report carbon emissions through a central ESG enterprise dashboard compliant with global standards.",
    image: "/home-imgs/esg-platform.png", 
    align: "right",
    color: "from-[#10B981] to-[#34D399]",
  },
  {
    id: "crm",
    tag: "CRM Solution",
    title: "One System for Every Customer Interaction",
    description: "Manage customer data, workflows, and insights through one robust platform designed to streamline operations.",
    image: "/home-imgs/crm-platfom.png", 
    align: "left", 
    color: "from-[#3B82F6] to-[#60A5FA]",
  }
];

// Keep slide animations for the list items below the hero
const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};
const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

export default function Platforms() {
  return (
    // Removed overflow-hidden here to let parent handle it
    <section className="relative w-full bg-[#020816] overflow-hidden"> 
      
      {/* --- HERO SECTION --- */}
      {/* This section will be revealed by GSAP in the parent */}
      <div className="relative w-full h-screen pb-24 bg-[#020816] flex flex-col items-center justify-center">
        
        {/* Background Effects */}
        <div className="absolute top-[-32%] left-1/2 -translate-x-1/2 w-[100%] h-[500px] bg-[#4a75ac] blur-[160px] rounded-full pointer-events-none" />
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 2px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 2px, transparent 1px)`,
              backgroundSize: '60px 60px'
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020816_100%)] pointer-events-none" />

        {/* Hero Content - Removed Framer Motion Entrance Animations here */}
        {/* We want this to be visible immediately so GSAP can fade the whole container in */}
        <div className="relative z-10 text-center px-6 md:px-52 mx-auto flex flex-col items-center">
          <h1 className="text-5xl md:text-[88px] font-lato font-bold text-white mb-8">
            Powering Intelligent Operations with IoT, CRM & ESG
          </h1>
          
          <p className="text-white text-lg font-medium font-roboto mx-auto leading-relaxed opacity-90">
            A next-generation platform that transforms data into actionable insights—connecting devices, customers, and sustainability goals.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
           <div className="w-[26px] h-[42px] rounded-full border-2 border-white/30 flex justify-center p-2 box-content">
             <motion.div 
               animate={{ y: [0, 12, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               className="w-1.5 h-1.5 bg-white rounded-full"
             />
           </div>
        </div>
      </div>

      {/* --- PLATFORMS LIST SECTION --- */}
      {/* This is the content that appears AFTER the hero. */}
      {/* Since the parent pins the hero for the zoom, this content will naturally exist below the fold */}
      <div className="mx-auto relative z-10 flex flex-col gap-32 py-56 bg-[#020816]">
        
        {PLATFORMS.map((platform) => {
          const isRightAligned = platform.align === "right";
          const textVariant = isRightAligned ? slideInRight : slideInLeft;
          const imageVariant = isRightAligned ? slideInLeft : slideInRight;

          return (
            <motion.div 
              key={platform.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 ${
                isRightAligned ? "lg:flex-row-reverse px-6 lg:px-0 lg:pr-24" : "px-6 lg:px-0 lg:pl-24"
              }`}
            >
              {/* TEXT SIDE */}
              <motion.div variants={textVariant} className="flex-1 flex flex-col items-start text-left">
                <div className={`inline-flex items-center gap-2 font-roboto px-3 py-1 rounded-full border-t border-r border-t-[#1C9CBD] border-r-[#2AE29C] border-white/10 mb-6 `}>
                  <span className="text-[#1C9CBD]"><Cpu size={20} /></span>
                  <span className='bg-gradient-to-r from-[#1C9CBD] to-[#2AE29C] bg-clip-text text-transparent'>{platform.tag}</span>
                </div>

                <h2 className="text-3xl lg:text-5xl font-semibold font-lato text-[#90C8F5] mb-6">
                  {platform.title}
                </h2>
                
                <p className="text-[#C5D2DC] text-xl font-roboto leading-relaxed mb-8">
                  {platform.description}
                </p>

                <Link href={`/${platform.id}`} className="group relative px-6 py-2 rounded-xl border-2 border-transparent bg-clip-border bg-linear-180 from-[#ffffff]/60 via-[#1C9CBD]/60 to-[#ffffff]/60 shadow-[0_0_15px_#1C9CBD] transition-all flex items-center gap-2 overflow-hidden">
                   <span className="relative z-10 text-white font-medium font-roboto">Asset Dashboard</span>
                   <ArrowRight size={18} className="relative z-10 text-white transition-transform group-hover:translate-x-1" />
                   <div className={`absolute inset-0 group-hover:opacity-20 bg-linear-90 from-[#DEF8FF]/40 via-[#1C9CBD]/40 to-[#DEF8FF]/40 transition-opacity duration-500`} />
                </Link>
              </motion.div>

              {/* IMAGE SIDE */}
              <motion.div variants={imageVariant} className={`flex-1 flex items-center justify-center ${isRightAligned ? "lg:justify-start" : "lg:justify-end"}`}>
                <div className="relative w-full max-w-2xl flex items-end justify-center gap-0">
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-gradient-to-r ${platform.color} blur-[120px] opacity-15 pointer-events-none`} />
                  <div className="relative z-10 flex-1">
                    <div className="relative rounded-lg">
                      <div className="relative overflow-hidden">
                        <Image
                          src={platform.image} // Use dynamic image from data
                          width={900}
                          height={600}
                          className=""
                          alt={`${platform.title} - Dashboard`}
                        />
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: isRightAligned 
                              ? "linear-gradient(to right, #020816 2%, #02081699 15%, #02081625 25%, transparent 45%)" 
                              : "linear-gradient(to left, #020816 2%, #02081699 15%, #02081625 25%, transparent 45%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
}