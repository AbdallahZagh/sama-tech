'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, GraduationCap, HeartPulse, Sprout, HardHat, Settings, Wind, Droplets, MapPin, Waves, Zap } from 'lucide-react';
import Image from 'next/image';
import SectionDivider from './SectionDivider'; // Make sure this path matches your project
import { useEffect, useState, useRef, type MouseEvent as ReactMouseEvent } from 'react';

// --- 1. DATA ---
const SERVICES = [
  {
    title: "Smart Buildings & FM",
    description: "Faster response. Lower costs. Healthier spaces.",
    icon: <Building2 size={80} strokeWidth={1.3} />, 
  },
  {
    title: "Education",
    description: "Healthy crops. Clear water. Less waste.",
    icon: <GraduationCap size={80} strokeWidth={1.3} />,
  },
  {
    title: "Healthcare",
    description: "Safer environments. Better outcomes. Less hassle.",
    icon: <HeartPulse size={80} strokeWidth={1.3} />,
  },
  {
    title: "Agriculture",
    description: "Healthy crops. Clear water. Less waste.",
    icon: <Sprout size={80} strokeWidth={1.3} />,
  },
  {
    title: "Oil & Gas & Industrial",
    description: "Safer people. Higher uptime. Lower cost.",
    icon: <HardHat size={80} strokeWidth={1.3} />,
  },
];

const SOLUTIONS = [
  { 
    title: "Asset Tagging / Tracking", 
    description: "Monitor and locate critical assets real-time using samrt tag and Iot tracking - ensuring visiblity, control, and reduced loss.",
    image: "/home-imgs/solution-img1.png",
    icon: <MapPin size={60} />
  }, 
  { 
    title: "Water Level", 
    description: "Measure and monitor tank and reservoir levels accurately to optimize usage, prevent overflows, and ensure water availability.",
    image: "/home-imgs/solution-img2.png",
    icon: <Droplets size={60} />
  },
  { 
    title: "Air Quality", 
    description: "Track indoor and outdoor air quality parameters like CO2, humidity, and particulates — supporting healthier environments.",
    image: "/home-imgs/solution-img3.png",
    icon: <Wind size={60} />
  },
  { 
    title: "Water Leak Detection", 
    description: "Detect leaks early through continuous monitoring to prevent water loss and infrastructure damage.",
    image: "/home-imgs/solution-img4.png",
    icon: <Waves size={60} />
  },
  { 
    title: "Utilities / Smart Metering", 
    description: "Automate and visualize energy, water, and gas consumption with smart metering and real-time insights.",
    image: "/home-imgs/solution-img5.png",
    icon: <Zap size={60} />
  },
  { 
    title: "HVAC", 
    description: "Control and optimize heating, and conditioning systems for comfort and energy efficiency.",
    image: "/home-imgs/solution-img6.png",
    icon: <Settings size={60} />
  },
  { 
    title: "Soil", 
    description: "Analyze soil moisture and environmental conditions for efficient irrigation and healthier crops.",
    image: "/home-imgs/solution-img7.png",
    icon: <Settings size={60} />
  },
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
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

export default function Services() {
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // --- STATE ---
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  
  // NEW: Track which card is active (dragged or hovered) to force the style
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  // --- AUTO SCROLL LOGIC ---
  useEffect(() => {
    let interval: NodeJS.Timeout;

    // Only auto-scroll if we are NOT dragging and NOT hovering/interacting
    if (isAutoScrolling && !isDown && activeCardIndex === null) {
      interval = setInterval(() => {
        if (sliderRef.current) {
          const cardWidth = 300; 
          const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
          
          if (sliderRef.current.scrollLeft >= maxScroll - 10) {
             sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
             sliderRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
          }
        }
      }, 3000); 
    }

    return () => clearInterval(interval);
  }, [isAutoScrolling, isDown, activeCardIndex]); // Depend on activeCardIndex too


  // --- MOUSE HANDLERS ---

  const startDragging = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    setIsDown(true);
    setIsAutoScrolling(false);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const stopDragging = () => {
    setIsDown(false);
    setIsAutoScrolling(true);
    // We do NOT clear activeCardIndex here immediately to prevent flickering
    // It will be cleared by onMouseLeave on the card itself
  };

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDown || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; 
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#EFF4FF] flex flex-col justify-center overflow-hidden">
      
      {/* --- BACKGROUND DECORATION (Curved Grid Lines) --- */}
      <div className='absolute top-0 right-0 left-0 px-20 pointer-events-none'>
        <Image
            src="/home-imgs/services-bg.svg"
            alt="Services Background"
            width={1000}
            height={1000}
            className='w-full h-full object-cover'
        />
      </div>

      <div className="mx-auto px-6 relative z-10 flex flex-col items-center w-full">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInDown}
          className="text-center max-w-3xl mb-20 flex flex-col items-center"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 text-[#0A3645] text-sm font-roboto mb-4">
            <Settings size={16} className="text-[#1C9CBD]" /> 
            <span>Services</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-lato font-bold bg-linear-90 from-[#0A3645] to-[#1986AB] text-transparent bg-clip-text mb-6">
            IOT-Services
          </h2>
          
          <p className="text-[#50717D] font-roboto text-sm md:text-base max-w-7xl mb-10 text-center">
            Sama-Tech connects sensors, devices, and analytics into one smart ecosystem — allowing you to monitor and control energy, water, air quality, and safety from anywhere, anytime.
          </p>

          {/* Explore Button */}
          <div
            className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/iot"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.sessionStorage.setItem("restoreSectionId", "services");
                }
              }}
              className="group relative font-roboto inline-flex items-center gap-2 rounded-[10px] bg-[#F5FAFF] px-8 py-2.5 text-xs text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
              Explore Solutions
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>


        {/* --- ICONS LAYOUT --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-x-10 gap-y-20 w-full mb-32"
        >
          {SERVICES.map((service, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp}
              className="flex flex-col items-center text-center w-full font-roboto sm:w-[45%] lg:w-[30%] group cursor-default"
            >
              <div className="mb-6 text-[#1C9CBD] transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2 drop-shadow-sm">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-medium leading-[150%] text-[#115E78] mb-3">
                {service.title}
              </h3>
              
              <p className="text-[#177DA0] text-sm max-w-3xs font-medium">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>


        {/* ========================================================= */}
        {/* === NEW ADDITION: SOLUTION CAROUSEL & DIVIDER === */}
        {/* ========================================================= */}
        
        <div className="w-full flex flex-col mt-24 gap-10 px-52">
            {/* Header Area */}
            <div className="px-4">
                <div className="flex items-center gap-2 font-lato text-[#1C9CBD] mb-2">
                    <Settings size={30} className="" />
                    <h3 className="text-4xl font-medium bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] text-transparent bg-clip-text">Solution</h3>
                </div>
                <p className="text-[#0A3645] font-roboto mb-4">
                    Discover our comprehensive suite of intelligent solutions designed to transform your operations with cutting-edge IoT technology.
                </p>
                <Link href="/solutions" className="inline-flex items-center gap-1 font-roboto font-semibold text-[#0A3645] group transition duration-500">
                    View All
                    <span className='group-hover:scale-120 group-hover:rotate-0 -rotate-45 transition-transform duration-500'>
                         <ArrowRight size={18} />
                    </span>
                </Link>
            </div>

            {/* Carousel Container */}
            <div 
            ref={sliderRef}
            className={`
                flex overflow-x-auto gap-6 pb-12 px-6 
                cursor-grab active:cursor-grabbing 
                [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
                ${isDown ? 'snap-none' : 'snap-x snap-mandatory'} 
            `}
            style={{ scrollBehavior: isDown ? 'auto' : 'smooth' }}
            onMouseDown={startDragging}
            onMouseLeave={() => { stopDragging(); setActiveCardIndex(null); }} // Clear everything on leave
            onMouseUp={stopDragging}
            onMouseMove={handleMouseMove}
        >
            {SOLUTIONS.map((sol, i) => {
                // Determine if this specific card should show its "Hover State"
                // It shows if: 
                // 1. It is currently being hovered (group-hover logic handled by CSS)
                // 2. OR it is the card we started clicking/dragging on (activeCardIndex === i)
                const isActive = activeCardIndex === i;

                return (
                    <div 
                        key={i} 
                        // Mouse Enter/Leave sets the active index state
                        onMouseEnter={() => setActiveCardIndex(i)}
                        onMouseDown={() => setActiveCardIndex(i)}
                        
                        className={`
                            group relative flex-shrink-0 snap-center w-[275px] h-[260px] 
                            bg-linear-150 from-[#E9F4FF] via-[#E9F4FF4F] to-90% to-[#ffffff] 
                            rounded-[20px] border border-white p-6 flex flex-col items-center 
                            shadow-sm hover:shadow-md transition-all hover:-translate-y-1 select-none overflow-hidden
                            ${isDown ? 'pointer-events-auto' : ''} 
                        `}
                    >
                        
                        {/* --- TITLE --- */}
                        <h4 className={`
                            text-center font-bold font-lato text-[#0A3645] mb-4 min-h-[40px] flex items-center justify-center transition-transform duration-300 z-10
                            ${isActive ? '-translate-y-2' : 'group-hover:-translate-y-2'}
                        `}>
                            {sol.title}
                        </h4>

                        {/* --- CONTENT AREA --- */}
                        <div className="relative w-full h-full flex items-center justify-center">
                            
                            {/* 1. ICON */}
                            <div className={`
                                absolute inset-0 flex items-center justify-center text-[#1C9CBD] transition-all duration-500 transform
                                ${isActive 
                                    ? 'translate-y-[50px] scale-75' 
                                    : 'group-hover:translate-y-[50px] group-hover:scale-75'}
                            `}>
                                {/* {sol.icon}  */}
                                <Image src={sol.image} alt={sol.title} width={900} height={700} className="w-[60%] h-[70%] object-cover" />
                            </div>

                            {/* 2. DESCRIPTION */}
                            <div className={`
                                absolute inset-0 flex items-center justify-center transition-all duration-500 delay-75
                                ${isActive 
                                    ? 'opacity-100 translate-y-[-50px]' 
                                    : 'opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-[-20px]'}
                            `}>
                                <p className="text-center text-sm font-roboto text-slate-600 leading-relaxed px-1">
                                    {sol.description}
                                </p>
                            </div>

                        </div>

                    </div>
                );
            })}
        </div>

            {/* Bottom Divider Component */}
            <div className="w-full mt-10">
                <SectionDivider />
            </div>
        </div>

      </div>
    </section>
  );
}