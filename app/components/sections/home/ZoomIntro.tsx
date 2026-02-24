'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function ZoomIntro({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<SVGGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const fadeInDown = {
    hidden: { opacity: 0, y: 0 },
    visible: { opacity: 1, y: -80, transition: { duration: 0.8 } }
  };

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%", 
        scrub: 1,
        pin: true,     
        invalidateOnRefresh: true,
      }
    });

    // 1. Zoom Text Out
    tl.fromTo(textGroupRef.current, 
      { scale: 1, opacity: 1, transformOrigin: "center center" }, 
      { scale: 30, force3D: false, duration: 1, ease: "power2.in" }
    );

    // 2. Fade Overlay Out
    tl.to(overlayRef.current, 
      { opacity: 0, duration: 0.8, ease: "power1.out" }, 
      "<"
    );

    // 3. Fade Content In
    tl.fromTo(contentRef.current,
      { opacity: 0, scale: 0.95, filter: "blur(10px)" }, 
      { 
        opacity: 1, 
        scale: 1, 
        filter: "blur(0px)",
        duration: 0.8, 
        ease: "power2.out" 
      },
      "<+=0.1"
    );

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#020816]">
      
      {/* --- LAYER 1: ZOOM OVERLAY --- */}
      {/* FIX: Changed from 'inset-0' to 'top-0 left-0 h-screen' */}
      {/* This forces the overlay to be exactly the size of the viewport, not the long content */}
      <div 
          className="absolute top-0 left-0 w-full h-screen z-50 bg-[#EFF4FF] flex items-center justify-center pointer-events-none overflow-hidden"
            ref={overlayRef}
          >

      <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInDown} 
          className='w-full h-full'
          >
        <svg 
            width="100%" 
            height="100%" 
            viewBox="0 0 1920 1080" 
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            >
            <defs>
                <linearGradient id="zoomTextGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0A3645" />
                    <stop offset="50%" stopColor="#115E78" />
                    <stop offset="100%" stopColor="#0A3645" />
                </linearGradient>
            </defs>

            <g ref={textGroupRef}>
                <text 
                    x="50%" 
                    y="50%" 
                    dy=".35em" 
                    textAnchor="middle" 
                    fontSize="180" 
                    fontWeight="bold" 
                    fill="url(#zoomTextGradient)" 
                    style={{ fontFamily: 'var(--font-lato), sans-serif' }}
                    >
                    Sama Tech Platforms
                </text>
            </g>
        </svg>
      </motion.div>
                  </div>

      {/* --- LAYER 2: CONTENT --- */}
      {/* This holds your long list of platforms */}
      <div ref={contentRef} className="relative z-0 w-full">
          {children}
      </div>

    </div>
  );
}