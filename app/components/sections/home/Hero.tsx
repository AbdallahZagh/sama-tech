'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';

// Replace these with your actual logo image paths in the public folder
const SPONSOR_LOGOS = [
  "/sponsors-imgs/sponsor1.png",
  "/sponsors-imgs/sponsor2.png",
  "/sponsors-imgs/sponsor3.png",
  "/sponsors-imgs/sponsor4.png",
  "/sponsors-imgs/sponsor5.png",
  "/sponsors-imgs/sponsor6.png",
  "/sponsors-imgs/sponsor7.png",
  "/sponsors-imgs/sponsor8.png",
  // "/iot-imgs/one-health.png"
];

export default function Hero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const logos = useMemo(() => SPONSOR_LOGOS, []);

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      // first child is one "full" logo set; we animate by exactly its width
      const first = el.querySelector<HTMLElement>('[data-marquee-track="one"]');
      if (!first) return;
      setTrackWidth(first.scrollWidth);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // px per second (higher = faster)
  const speed = 75;
  const duration = trackWidth > 0 ? trackWidth / speed : 20;

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center bg-[#1C9CBD4D]/10 overflow-hidden py-60">
      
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
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 h-full flex flex-col items-center justify-center pb-40  ">
        
        {/* --- FLOATING CARD 1: TOP LEFT (Smart Buildings) --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex absolute -top-26 left-0 xl:-left-20 max-w-[350x]"
        >
          <div className="bg-[#196E8B1A] text-[#0A3645] p-4 pr-6 rounded-[56px] backdrop-blur-xs flex items-center gap-4">
            {/* Icon/Image Circle */}
            <div className="relative w-24 h-24 shrink-0 rounded-[43px] overflow-hidden bg-[#0A3645]">
               <Image src="/home-imgs/hero-img.jpg" alt="Smart Building" fill className="object-cover opacity-65" />
            </div>
            {/* Text */}
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-bold font-lato">Smart Buildings & Facility Management</h3>
              <p className="text-xs text-[#50717D] max-w-[350px] font-roboto">
                Intelligent automation systems that reduce energy costs by up to 40% while improving operational efficiency and tenant satisfaction
              </p>
              <div className="relative inline-flex">
                <div
                  className="absolute inset-[-1px] w-[149px] opacity-70  z-0 rounded-lg"
                  style={{ background: 'linear-gradient(90deg, #0A3645, #ffffff , #0A3645)' }}
                />
                <Link
                  href="/iot"
                  className="relative z-10 font-roboto flex items-center gap-1 rounded-lg text-white bg-linear-90 from-[#1C9CBD]/40 via-[#0A3645]/75 to-[#1C9CBD]/40 text-xs px-3 py-1.5  hover:brightness-120 transition-all"
                >
                  Explore IoT Solution <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- CENTER CONTENT: HEADLINES & CTA --- */}
        <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center z-20 mt-10 lg:mt-0">
          
          {/* Glow behind heading */}
          <div 
            className="absolute top-4 left-1/2 -translate-x-1/2 w-[130%] max-w-[680px] h-[200px] md:h-[240px] rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: 'rgba(28, 156, 189, 0.30)' }}
            aria-hidden
          />

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative font-lato text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[135%] tracking-tight text-[#0A3645] mb-6"
          >
            Implement Sustainability Standards Powered by IoT
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-sm md:text-base text-[#50717D] font-roboto font-extrabold leading-[135%] tracking-[0.54px] mb-10"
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
              className="bg-linear-120 font-roboto from-[#234956] via-[#234956] to-[#234956] text-white font-semibold px-10 py-4 rounded-[10px] drop-shadow-xl drop-shadow-[#0A3645]/20 hover:drop-shadow-[#0A3645]/75 hover:from-[#234956] from-40% hover:via-[#1986AB]/90 hover:to-[#234956] to-60% transition duration-300"
            >
              Request Sustainability Assessment
            </Link>
          </motion.div>
        </div>

        {/* --- FLOATING CARD 2: BOTTOM RIGHT (Founder Quote) --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex absolute bottom-5 right-0 xl:-right-28 max-w-[350x]"
        >
          <div className="bg-[#196E8B1A] text-[#0A3645] p-6 pr-6 rounded-[56px] backdrop-blur-xs flex flex-col gap-2.5">
            <div className='flex justify-start items-center gap-4'>
              <div className="relative w-12 h-12 shrink-0 rounded-[43px] overflow-hidden bg-[#0A3645]">
                 <Image src="/home-imgs/eng-mazen.jpg" alt="Smart Building" fill className="object-cover" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-col">
                  <span className="text-sm font-bold font-lato text-[#0A3645]">ENG. Mazen</span>
                  <span className="text-[10px] font-roboto text-[#50717D]">Founder of JSR AL SAMA</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#50717D] font-roboto mt-1 max-w-[500px] px-4 ">
            At JSR AL SAMA, we understand the critical role that technology plays in today&apos;s business environment. That&apos;s why we are constantly striving to push the boundaries of what is possible, leveraging the latest advancements in IT to help our
            clients stay ahead of the curve. Whether you&apos;re a small startup or a large enterprise, we are here to partner with you on your journey to success            </p>
          </div>
        </motion.div>

      </div>

      {/* =========================================
          3. AUTO-SCROLLING LOGO MARQUEE
      ========================================= */}
      <div 
        className="absolute bottom-14  w-[75%] mx-auto py-6 pointer-events-none z-30"
        style={{
          // This mask creates the transparent fading edges on the left and right
          maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
        }}
      >
        <div className="overflow-hidden">
          <motion.div
            ref={trackRef}
            className="flex items-center w-max"
            initial={{ x: 0 }}
            animate={trackWidth > 0 ? { x: -trackWidth } : { x: 0 }}
            transition={{
              ease: 'linear',
              duration,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{ willChange: 'transform' }}
          >
            {/* Track 1 */}
            <div
              data-marquee-track="one"
              className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24"
            >
              {logos.map((logo, idx) => (
                <div key={`a-${idx}`} className="relative w-32 h-10 md:h-12 shrink-0">
                  <Image
                    src={logo}
                    alt={`Sponsor Logo ${idx}`}
                    fill
                    className="object-contain opacity-40 mix-blend-multiply"
                  />
                </div>
              ))}
            </div>

            {/* Track 2 (duplicate, so there is never a gap) */}
            <div aria-hidden className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24">
              {logos.map((logo, idx) => (
                <div key={`b-${idx}`} className="relative w-32 h-10 md:h-12 shrink-0">
                  <Image
                    src={logo}
                    alt=""
                    fill
                    className="object-contain opacity-40 mix-blend-multiply"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}