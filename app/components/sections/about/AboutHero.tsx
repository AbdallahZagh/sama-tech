'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutHero() {
  return (
    <section className="relative w-full pt-40 pb-20 px-6 lg:px-12 overflow-hidden text-[#0A3645]">
      
      {/* --- BACKGROUND DECORATION (LAYER 0) --- */}
      {/* These elements are absolutely positioned and have z-0 to sit behind everything */}
      <div className="absolute left-1/2 -translate-x-1/2 inset-0 z-0 pointer-events-none">
          {/* Subtle Grid Lines */}
          <div 
              className="absolute inset-0 aspect-[16/9] max-h-[85vh] w-full opacity-25 rounded-full"
              style={{ 
                backgroundImage: 'linear-gradient(#8C8C8C 2px, transparent 2px), linear-gradient(90deg, #8C8C8C 2px, transparent 2px)', 
                backgroundSize: '50px 50px',
                maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
              }} 
            />
            {/* Blue Glow Blob */}
            <div 
                className="absolute top-40 left-1/2 -translate-x-1/2 w-[75%] h-[200px] md:h-[250px] rounded-full blur-3xl opacity-25"
                style={{
                  background: 'rgba(28, 156, 189, 0.30)' 
                }}
              />
      </div>


      {/* --- MAIN CONTENT (LAYER 10) --- */}
      {/* relative z-10 ensures this content sits ON TOP of the background decoration */}
      <div className="relative z-10">
        
        {/* --- 1. PAGE HEADER --- */}
        <div className="flex flex-col items-center text-center mb-24">
          {/* Top Pill Tag */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-10 py-2 font-roboto rounded-full bg-[#25426D] text-sm text-white font-bold mb-6 -rotate-15"
          >
            About us
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-lato font-bold text-[#0A3645] mb-6"
          >
            Building Intelligent Systems for a Connected Future
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-5xl font-roboto"
          >
            Design secure, scalable, and sustainable IoT solutions tailored to your business needs.
          </motion.p>
        </div>


        {/* --- 2. "WHO WE ARE" SECTION --- */}
        {/* This div has the gradient background and sits on top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center font-roboto rounded-t-[108px] bg-linear-180 from-white from-5% to-[#EFF4FF] p-32">
          
          {/* LEFT: TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start text-left"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 text-[#1C9CBD] font-semibold mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
              <span className="text-[#0A3645]">Who we are</span>
            </div>
            <div className='flex justify-between items-center flex-col h-36 mb-4'>
            <h2 className="text-3xl md:text-5xl pb-5 font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text">
              Architects of high-fidelity data intelligence.
            </h2>
            <div className='w-full h-1 bg-linear-90 from-[#1986AB] to-95% to-[#EFF4FF] rounded-full'></div>
            </div>

            <p className="text-[#50717D]">
              Welcome to JSR AL SAMA TECHNICAL INFORMATION, a pioneer in delivering sustainable solutions that are reshaping the future of energy management, water quality, and asset tracking. With a strong commitment to innovation, efficiency, and sustainability, our diverse range of services and products is designed to meet the evolving needs of our global clientele. Leveraging cutting-edge technology and in-depth expertise, we empower businesses and communities to achieve their operational and environmental goals.
            </p>
          </motion.div>


          {/* RIGHT: IMAGE WITH DECORATION */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative Border Line (Top Right corner bracket) */}
            <div className="absolute -bottom-12 -right-12 w-80 h-105 border-b-2 border-r-2 border-[#8FB3F2] z-0" />
            
            {/* Dots Decoration (Top Right) */}
            <div className="absolute -top-10 -right-14">
                <svg width="100" height="100" fill="none" viewBox="0 0 100 100">
                    <pattern id="dots" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse">
                        <circle cx="3" cy="3" r="3" className="text-[#7EA68C]" fill="currentColor" />
                    </pattern>
                    <rect width="100" height="100" fill="url(#dots)" />
                </svg>
            </div>

            {/* Main Image Container */}
            <div className="relative z-10  overflow-hidden shadow-2xl">
               <Image 
                 src="/about-imgs/hero-img.jpg" // Replace with your actual image path
                 alt="Data Intelligence"
                 width={800} 
                 height={600}
                 className="object-cover w-full h-full"
               />
               
               {/* Optional overlay gradient to match the blue tint in the design */}
               <div className="absolute inset-0 bg-[#0A3645]/20 mix-blend-overlay" />
            </div>

            {/* Bottom Left Decoration (Optional subtle line) */}
            <div className="absolute -top-12 -left-12 w-80 h-105 border-t-2 border-l-2 border-[#8FB3F2] z-0" />

          </motion.div>

        </div>
      </div>
    </section>
  );
}