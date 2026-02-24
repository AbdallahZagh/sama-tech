'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center bg-[#1C9CBD4D]/10 overflow-hidden pt-32 pb-20">
      
      {/* 1. GRID IN CENTER ONLY – circular/elliptical, fades toward edges */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        <div 
          className="w-[min(120vw,900px)] aspect-[4/3] max-h-[85vh] rounded-full opacity-[0.06]"
          style={{ 
            backgroundImage: 'linear-gradient(#0A3645 1px, transparent 1px), linear-gradient(90deg, #0A3645 1px, transparent 1px)', 
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
          }} 
        />
      </div>
      
      {/* 2. MAIN CONTAINER */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 h-full flex flex-col items-center justify-center">
        
        {/* --- FLOATING CARD 1: TOP LEFT (Smart Buildings) --- */}
        {/* Positioned absolute on desktop, stacked on mobile */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex absolute -top-28 left-0 xl:-left-32 max-w-[500x]"
        >
          <div className="bg-[#196E8B1A] text-[#0A3645] p-4 pr-6 rounded-[56px] backdrop-blur-xs flex items-center gap-4">
            {/* Icon/Image Circle */}
            <div className="relative w-28 h-28 shrink-0 rounded-[43px] overflow-hidden bg-[#0A3645]">
               {/* Replace with your 'blue chip' icon */}
               <Image src="/home-imgs/hero-img.jpg" alt="Smart Building" fill className="object-cover opacity-65" />
            </div>
            {/* Text */}
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-bold font-lato">Smart Buildings & Facility Management</h3>
              <p className="text-xs text-[#50717D] max-w-[350px] font-roboto">
                Intelligent automation systems that reduce energy costs by up to 40% while improving operational efficiency and tenant satisfaction
              </p>
              {/* Gradient button: gradient layer under, button on top */}
              <div className="relative inline-flex">
                {/* Gradient border layer – behind button, same size + 1px so it shows as border */}
                <div
                  className="absolute inset-[-1px] w-[149px] opacity-70  z-0 rounded-lg"
                  style={{ background: 'linear-gradient(90deg, #0A3645, #ffffff , #0A3645)' }}
                />
                <button
                  className="relative z-10 font-roboto flex items-center gap-1 rounded-lg text-white bg-linear-90 from-[#1C9CBD]/40 via-[#0A3645]/75 to-[#1C9CBD]/40 text-xs px-3 py-1.5  hover:brightness-120 transition-all"
                //   style={{ background: 'linear-gradient(90deg, #1C9CBD, #0A3645, #1C9CBD)' }}
                >
                  Explore IoT Solution <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>


        {/* --- CENTER CONTENT: HEADLINES & CTA --- */}
        <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center z-20 mt-10 lg:mt-0">
          
          {/* Glow behind heading – soft ellipse behind text */}
          <div 
            className="absolute top-4 left-1/2 -translate-x-1/2 w-[130%] max-w-[680px] h-[200px] md:h-[240px] rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{
              background: 'rgba(28, 156, 189, 0.30)' 
            //   'radial-gradient(ellipse 70% 100% at 50% 30%, rgba(255,255,255,0.9) 0%, rgba(232,240,254,0.45) 35%, transparent 70%)',
            }}
            aria-hidden
          />

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative font-lato text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[135%] tracking-tight text-[#0A3645] mb-6"
          >
            Implement Sustainability Standards Powered by IoT
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-base md:text-lg text-[#50717D] font-roboto font-extrabold leading-[135%] tracking-[0.54px] mb-10"
          >
            We design your sustainability strategy, operationalize it through ESG, and cut your carbon footprint with automated data capture, verified reporting, and actionable insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link 
              href="#assessment" 
              className="bg-linear-120 font-roboto from-[#234956] via-[#234956] to-[#234956] text-white text-lg font-semibold px-10 py-4 rounded-[10px] drop-shadow-xl drop-shadow-[#0A3645]/20 hover:drop-shadow-[#0A3645]/75 hover:from-[#234956] from-40% hover:via-[#1986AB]/90 hover:to-[#234956] to-60% transition duration-300"
            >
              Request Sustainability Assessment
            </Link>
          </motion.div>
        </div>

<motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex absolute -bottom-36 right-0 xl:-right-48 max-w-[500x]"
        >
          <div className="bg-[#196E8B1A] text-[#0A3645] p-6 pr-6 rounded-[56px] backdrop-blur-xs flex flex-col gap-4">
            <div className='flex justify-start items-center gap-4'>

            {/* Icon/Image Circle */}
            <div className="relative w-14 h-14 shrink-0 rounded-[43px] overflow-hidden bg-[#0A3645]">
               {/* Replace with your 'blue chip' icon */}
               <Image src="/home-imgs/eng-mazen.jpg" alt="Smart Building" fill className="object-cover" />
            </div>
            {/* Text */}
            <div className="flex flex-col gap-1">
              <div className="flex flex-col">
                <span className="font-bold font-lato text-[#0A3645]">ENG. Mazen</span>
                <span className="text-[10px] font-roboto text-[#50717D]">Founder of JSR AL SAMA</span>
              </div>
            </div>
            </div>
              <p className="text-sm text-[#50717D] font-roboto mt-1 max-w-[500px] px-4 ">
                At JSR AL SAMA, we understand the critical role that technology plays in today's business environment. That's why we are constantly striving to push the boundaries...
              </p>
          </div>
        </motion.div>


      </div>
    </section>
  );
}