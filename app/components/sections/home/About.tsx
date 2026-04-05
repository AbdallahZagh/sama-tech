'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import SectionDivider from './SectionDivider';
// import SectionDivider from '@/components/ui/SectionDivider';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delays each child by 0.2s
      delayChildren: 0.3
    }
  }
};
 
export default function About() {
  return (
    <section className="relative w-full py-20 lg:py-32 bg-linear-180 from-[#1C9CBD4D]/10 from-10% to-[#EFF4FF] overflow-hidden">
      <div className="mx-auto px-52 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        
        {/* --- LEFT COLUMN: HEADLINE & DESCRIPTION --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          {/* Label */}
          <div className="flex items-center gap-2 text-[#0A3645] mb-4">
            {/* <CornerDownRight size={20} className='text-[#1C9CBD]'/> */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>

            <span className="font-roboto">About us</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl lg:text-5xl font-lato font-bold bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] text-transparent bg-clip-text mb-6">
            Who We Are
          </h2>

          {/* Paragraph */}
          <p className="text-[#50717D] text-sm font-roboto mb-8">
            Sama-Tech is a leading IoT solutions provider specializing in real-time monitoring, control, and sustainability intelligence.
          </p>

          {/* Button */}
          {/* <Link 
            href="/about" 
            className="group inline-flex items-center gap-2 bg-[#E5F0FE] text-[#0A3645] font-semibold px-6 py-3 rounded-xl transition-all hover:bg-[#0A3645] hover:text-white"
          >
            Learn more 
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link> */}

              {/* Soft glassy pill button, like the reference */}
              <div
  className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
  style={{
    background: "linear-gradient(90deg,  #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
  }}
>
  <Link
    href="/about"
    // 1. bg-[#F8F9FA] matches your section background, making it look transparent
    // 2. hover:bg-white creates a nice "fill" effect on hover
    className="group relative inline-flex items-center font-roboto gap-2 rounded-[10px] bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-[#0A3645] transition duration-500 hover:bg-[#0A3645] hover:text-white "
  >
    Learn more
    <ArrowRight
      size={16}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </Link>
</div>
        </motion.div>


        {/* --- RIGHT COLUMN: MISSION & APPROACH --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col font-roboto"
        >
          
          {/* 1. Our Mission */}
          <motion.div variants={fadeInUp} className="group">
          <div className="flex items-center gap-2 text-[#0A3645] mb-2">
            {/* <CornerDownRight size={20} className='text-[#1C9CBD]'/> */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>

            <span className="text-xl font-bold">Our Mission</span>
          </div>
             <p className="text-[#50717D] text-sm">
               To empower businesses and cities with smart, data-driven tools that reduce energy waste, improve air and water quality, and ensure environmental safety — all while achieving audit-ready ESG performance.
             </p>
          </motion.div>

          {/* 2. The Reusable Divider */}
          <motion.div variants={fadeInUp}>

          <div className="mx-auto px-6 my-8 flex justify-evenly items-center">
         <div className="h-px w-[45%] bg-[#5B697D]" />
         <div className="flex items-center justify-center w-6 h-6 rounded-full border border-[#5B697D] text-[#5B697D]">
        <ArrowDown size={15} />
      </div>
         <div className="h-px w-[45%] bg-[#5B697D]" />
      </div>

          </motion.div>

          {/* 3. Our Approach */}
          <motion.div variants={fadeInUp} className="group">
          <div className="flex items-center gap-2 text-[#0A3645] mb-2">
            {/* <CornerDownRight size={20} className='text-[#1C9CBD]'/> */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>

            <span className="text-xl font-bold">Our Approach</span>
          </div>
             <p className="text-[#50717D] text-sm">
               We integrate IoT devices, analytics platforms, and carbon intelligence into one connected ecosystem enabling continuous control of energy, water, air quality, and safety with real-time reporting and automated actions.
             </p>
          </motion.div>

        </motion.div>

      </div>
      
      <SectionDivider/>

    </section>
  );
}