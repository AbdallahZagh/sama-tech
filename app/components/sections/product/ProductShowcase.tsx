// 'use client';

// import { useState } from 'react';
// import Image from 'next/image';
// import { Check, CheckCircle2, Zap } from 'lucide-react';

// // Define the shape of data this component needs
// interface ShowcaseProps {
//   category: string;
//   title: string;
//   description: string;
//   features: string[];
//   images: string[];
// }

// export default function ProductShowcase({ data }: { data: ShowcaseProps }) {
//   // State to track which image is currently selected in the gallery
//   const [activeImageIndex, setActiveImageIndex] = useState(0);

//   return (
//     <section className="w-full -mt-8 z-20 relative">
//       <div className="flex flex-col lg:flex-row justify-between items-center rounded-t-[105px] space-y-10 bg-linear-180 from-white from-5% to-[#EFF4FF] px-40 py-14 min-h-[480px]">
        
//         {/* --- LEFT COLUMN: Text Content --- */}
//         <div className="w-1/2 space-y-3">
            
//             {/* Top Label */}
//             <div className="flex items-center gap-2 text-[#0A3645] text-sm md:text-base">
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
//   <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
// </svg>
//                 <span>
//                     {/* {data.category} */}
//                     New Generation Sensor Technology

//                 </span>
//             </div>

//             {/* Title */}
//             <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text">
//                 {data.title}
//             </h2>

//             {/* Description */}
//             <p className="text-[#50717D] text-lg font-roboto">
//                 {data.description}
//             </p>

//             <div className='w-full h-1 bg-linear-90 from-[#1986AB] to-95% to-[#EFF4FF] rounded-full'></div>

//             {/* Feature List */}
//             <ul className="space-y-5">
//                 {data.features.map((item, idx) => (
//                     <li key={idx} className="flex items-center gap-3 mt-5">
//                         <div className="shrink-0 bg-radial from-[#0A3645] to-[#105268] rounded-full p-1.5 ">
//                             <Check size={18} strokeWidth={4} className='text-[#1C9CBD]'/>
//                         </div>
//                         <span className="text-[#50717D] text-lg font-roboto">{item}</span>
//                     </li>
//                 ))}
//             </ul>
//         </div>

//         {/* --- RIGHT COLUMN: Image Gallery --- */}
//         <div className=" w-1/2 flex justify-end items-center">
            
//             {/* Main Image Display */}
//             <div className="relative w-[75%] aspect-[4/3] bg-[#E9F4FF] rounded-xl mb-4 flex items-center justify-center p-8 overflow-hidden shadow-sm border border-[#E9F4FF]">
//                 <div className="relative w-full h-full">
//                     <Image
//                     src='/nav-imgs/power-metter.png' 
//                         // src={data.images[activeImageIndex]} 
//                         alt="Product View" 
//                         fill
//                         className="object-contain transition-all duration-500 animate-in fade-in zoom-in-95"
//                     />
//                 </div>
//             </div>

//             {/* Thumbnails Row */}
//             {/* <div className="grid grid-cols-4 gap-4">
//                 {data.images.map((img, idx) => (
//                     <button 
//                         key={idx}
//                         onClick={() => setActiveImageIndex(idx)}
//                         className={`relative aspect-square rounded-xl bg-[#E9F4FF] overflow-hidden border-2 transition-all duration-200 
//                             ${activeImageIndex === idx ? 'border-[#16324F] ring-2 ring-[#16324F]/20' : 'border-transparent hover:border-[#1C9CBD]/50'}
//                         `}
//                     >
//                         <div className="relative w-full h-full p-2">
//                              <Image 
//                                 src={img} 
//                                 alt={`Thumbnail ${idx}`} 
//                                 fill 
//                                 className="object-contain"
//                             />
//                         </div>
//                     </button>
//                 ))}
//             </div> */}

//         </div>

//       </div>
//     </section>
//   );
// }

'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { 
  Check, Zap, Wind, CloudFog, Activity, Flame, Thermometer, Droplet, 
  Smartphone, ShieldCheck, ChevronLeft, ChevronRight,
  LayoutDashboard,
  Bell,
  Database,
  Layers,
  Code,
  Calendar,
  Sliders,
  CloudLightning,
  Headset,
} from 'lucide-react';
import CTA from '../../layout/CTA';

// --- 1. ICON MAPPING ---
// We map string keys to the actual components here in the Client Component
const ICON_MAP: Record<string, any> = {
  wind: Wind,
  cloud: CloudFog,
  activity: Activity,
  flame: Flame,
  thermometer: Thermometer,
  droplet: Droplet,
  zap: Zap,
  bell: Bell,
  database: Database,
  calendar: Calendar,
  layers: Layers,
  code: Code,
  phone: Smartphone,
  shield: ShieldCheck,
  sliders: Sliders,
  cloudLightning: CloudLightning,
  dashboard: LayoutDashboard,
  headset: Headset,
};

// --- INTERFACES ---
interface SensorItem {
  label: string;
  range: string;
  icon: string; // CHANGED to string
  color: string;
  bgColor: string;
}

interface FeatureItem {
  title: string;
  desc: string;
  icon: string; // CHANGED to string
}

interface SpecRow {
  label: string;
  value: string;
}

interface WhyChooseItem {
    title: string;
    desc: string;
    icon: string; // CHANGED to string
}

interface ShowcaseData {
  probe: {
    title: string;
    description: string;
    features: string[];
    images: string[];
  };
  monitoring: {
    title: string;
    description: string;
    sensors: SensorItem[];
  };
  rating: {
    title: string;
    description: string;
    levels: { label: string; description: string; range: string; color: string, bgColor: string }[];
    score: number;
  };
  functionalities: {
    title: string;
    items: FeatureItem[];
  };
  dashboard: {
    title: string;
    image: string;
  };
  specs: {
    title: string;
    rows: SpecRow[];
  };
  whyChoose: {
    title: string;
    items: WhyChooseItem[];
  };
}

export default function ProductShowcase({ data }: { data: ShowcaseData }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Helper to render icon safely
  const renderIcon = (iconName: string, className?: string, size: number = 24) => {
    const IconComponent = ICON_MAP[iconName] || Zap; // Default to Zap if not found
    return <IconComponent size={size} className={className} />;
  };

  const [activeIndex, setActiveIndex] = useState(0);
  
  // New state for the thumbnail window
  const [thumbStartIndex, setThumbStartIndex] = useState(0);
  const THUMBS_VISIBLE = 5;

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- Auto-Play Logic ---
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev === data.probe.images.length - 1 ? 0 : prev + 1));
    }, 4000); 
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [data.probe.images.length, activeIndex]); // Add activeIndex dependency to ensure fresh state

  // --- Sync Thumbnail Window with Active Image ---
  // If the active image goes out of view, scroll the thumbnails
  useEffect(() => {
    if (activeIndex < thumbStartIndex) {
      setThumbStartIndex(activeIndex);
    } else if (activeIndex >= thumbStartIndex + THUMBS_VISIBLE) {
      setThumbStartIndex(activeIndex - THUMBS_VISIBLE + 1);
    }
  }, [activeIndex]);


  // --- Main Navigation Handlers ---
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? data.probe.images.length - 1 : prev - 1));
    resetTimer();
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === data.probe.images.length - 1 ? 0 : prev + 1));
    resetTimer();
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
    resetTimer();
  };

  // --- Thumbnail Strip Navigation ---
  const scrollThumbsLeft = () => {
    setThumbStartIndex((prev) => Math.max(0, prev - 1));
  };

  const scrollThumbsRight = () => {
    setThumbStartIndex((prev) => Math.min(data.probe.images.length - THUMBS_VISIBLE, prev + 1));
  };

  const visibleThumbs = data.probe.images.slice(thumbStartIndex, thumbStartIndex + THUMBS_VISIBLE);

  return (
    <div className="w-full -mt-8 z-20 relative font-roboto text-[#16324F] ">
      
      {/* SECTION 1: PROBE */}
      <section className="rounded-t-[50px] md:rounded-t-[105px] mx-6 bg-gradient-to-b from-white from-5% to-[#EFF4FF] px-6 md:px-20 lg:px-40 pt-14 pb-32 min-h-[480px]">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-4">
            <div className="flex items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text">
              {data.probe.title}
            </h2>
            <p className="text-[#50717D] text-lg font-roboto leading-relaxed">
              {data.probe.description}
            </p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-6'></div>
            <ul className="space-y-4">
              {data.probe.features.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="shrink-0 bg-[#0A3645] rounded-full p-1">
                    <Check size={14} strokeWidth={5} className='text-[#1C9CBD]'/>
                  </div>
                  <span className="text-[#50717D] text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-1/2 flex flex-col items-center">
      
      {/* --- MAIN IMAGE DISPLAY --- */}
      <div 
        className="relative w-full aspect-[4/3] bg-[#DDE5F7] rounded-2xl flex items-center justify-center p-6 mb-6 overflow-hidden group shadow-sm border border-slate-200"
        onMouseEnter={() => { if(timerRef.current) clearInterval(timerRef.current) }} 
        onMouseLeave={startTimer}
      >
        
        {/* Main Image */}
        <div className="relative w-[85%] h-[85%] transition-all duration-500 ease-in-out">
          <Image 
            src={data.probe.images[activeIndex]} 
            alt={`Product View ${activeIndex + 1}`} 
            fill 
            className="object-contain drop-shadow-md" 
            priority
          />
        </div>

        {/* Main Left Arrow */}
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 text-[#0A3645] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-[#0A3645] hover:text-white z-10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Main Right Arrow */}
        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 text-[#0A3645] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-[#0A3645] hover:text-white z-10"
        >
          <ChevronRight size={24} />
        </button>

        {/* Badge */}
        <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-[#0A3645] shadow-sm">
           {activeIndex + 1} / {data.probe.images.length}
        </div>
      </div>


      {/* --- THUMBNAIL SLIDER --- */}
      <div className="flex items-center justify-center gap-2 w-full">
        
        {/* Thumb Left Arrow */}
        <button 
            onClick={scrollThumbsLeft}
            disabled={thumbStartIndex === 0}
            className="p-1 rounded-full text-[#0A3645] hover:bg-[#DDE5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
            <ChevronLeft size={20} />
        </button>


        {/* Thumb Container */}
        <div className="flex gap-3 p-2 overflow-hidden">
          {visibleThumbs.map((img, idx) => {
            // Calculate actual index in original array
            const actualIndex = thumbStartIndex + idx;
            
            return (
                <button 
                  key={actualIndex} 
                  onClick={() => handleThumbnailClick(actualIndex)} 
                  className={`
                    relative flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300
                    ${activeIndex === actualIndex 
                      ? 'border-[#0A3645] opacity-100 scale-105' 
                      : 'border-transparent bg-[#DDE5F7] opacity-50 hover:opacity-100 hover:border-[#0A3645]/50'}
                  `}
                >
                  <Image 
                    src={img} 
                    alt={`Thumbnail ${actualIndex}`} 
                    fill 
                    className="object-contain p-2"
                  />
                </button>
            );
          })}
        </div>


        {/* Thumb Right Arrow */}
        <button 
            onClick={scrollThumbsRight}
            disabled={thumbStartIndex + THUMBS_VISIBLE >= data.probe.images.length}
            className="p-1 rounded-full text-[#0A3645] hover:bg-[#DDE5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
            <ChevronRight size={20} />
        </button>

      </div>

    </div>
        </div>
      </section>

      {/* SECTION 2: MONITORING */}
      <section className="py-20 px-6 md:px-20 lg:px-40">
          <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.monitoring.title}</h2>
              <p className="text-[#50717D] text-lg ">{data.monitoring.description} </p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
              {data.monitoring.sensors.map((sensor, idx) => (
                  <div key={idx} className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-2xl font-lato p-6 w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(25%-1.5rem)] flex flex-col items-center justify-center shadow-sm border border-slate-100 min-h-[180px]">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border-2 ${sensor.color} ${sensor.bgColor}`}> 
                          {renderIcon(sensor.icon, sensor.color, 28)}
                      </div>
                      <h3 className="font-bold text-[#0A3645]">{sensor.label}</h3>
                      <p className="text-[#176680] text-sm font-bold">{sensor.range}</p>
                  </div>
              ))}
          </div>
      </section>

      {/* SECTION 3: RATING */}
      <section className="py-20 px-6 md:px-20 lg:px-40">
          <div className="bg-[#EFF4FF] rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16">
              <div className="w-full lg:w-1/2 space-y-2">
              <div className="flex items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
                  <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.rating.title}</h2>
                  <p className="text-[#50717D] text-lg ">{data.rating.description}</p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
            <p className='text-[#50717D]'>The Sama-AirGuard Pro uses advanced sensor fusion to calculate an aggregate Air Quality Index (AQI) in real-time. Visual indicators on the device and dashboard allow for immediate assessment of environmental safety.</p>

                  <div className="space-y-4 pt-4">
                      {data.rating.levels.map((level, idx) => (
                          <div key={idx} className="flex items-center gap-4">
                              <div className={`w-3 h-12 rounded-full shadow-sm ${level.bgColor}`}></div>
                              <div className='w-full'>
                                  <div className={`${level.color} w-full flex justify-between items-center font-bold text-sm leading-6`}>{level.label} <span className="text-[#6B7280] text-xs leading-4">{level.range}</span></div>
                                  <div className="text-[#868B95] text-sm leading-5">{level.description}</div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
              <div className="w-full lg:w-1/2 flex justify-center bg-[#DAE5F2] rounded-4xl font-lato py-24 px-8">
                  <div className="relative w-64 h-64 bg-[#2C3E50] rounded-full shadow-lg flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-[12px] border-[#10B981] rotate-45"></div>
                      <div className="text-center z-10">
                          <div className="text-[51px] font-bold leading-[60px] text-white">{data.rating.score}</div>
                          <div className="text-[#34D399] font-medium text-sm leading-5 mt-5">Good</div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* SECTION 4: FUNCTIONALITIES */}
      <section className="py-20 px-16 max-w-7xl mx-auto">
          <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.functionalities.title}</h2>
              <p className='text-[#50717D]'>Beyond simple monitoring—a complete ecosystem for environmental management.</p>
              <div className='w-[55%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.functionalities.items.map((item, idx) => (
                  <div key={idx} className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white p-12 rounded-2xl shadow-sm hover:border-[#1C9CBD]/30 transition-all group">
                      <div className="w-14 h-14 bg-[#06B6D4]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1C9CBD] transition-colors">
                          {renderIcon(item.icon, "text-[#22D3EE] group-hover:text-white transition-colors", 26)}
                      </div>
                      <h3 className="font-bold text-[#0A3645] leading-7 text-lg mb-2">{item.title}</h3>
                      <p className="text-[#50717D]">{item.desc}</p>
                  </div>
              ))}
          </div>
      </section>

      {/* SECTION 5: DASHBOARD */}
      <section className="relative py-32 px-6 md:px-20 lg:px-40 text-center bg-linear-180 from-[#EFF4FF] to-[#FEFFFF]">
      <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.dashboard.title}</h2>
              <p className='text-[#50717D]'>Seamless integration with our powerful cloud platform for centralized management.</p>
              <div className='w-[40%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          {/* <h2 className="text-3xl md:text-4xl font-bold text-[#0A3645] mb-12">{data.dashboard.title}</h2> */}
          <div className="relative w-full h-[700px] p-3 rounded-4xl aspect-[16/9] md:aspect-[21/9] bg-linear-180 from-[#25426D]/60 to-[#1986AB]/60 overflow-hidden">
          <div className="relative w-full h-full rounded-[20px] bg-[#FEFFFF]">
            <Image src={data.dashboard.image} alt="Dashboard" fill className="object-cover z-0" />
          </div>
          </div>
            <div className='absolute z-50 top-180 h-80 w-full inset-0 bg-linear-180 from-[#FEFFFF]/0 to-50% to-[#FEFFFF]'></div>
      </section>

      {/* SECTION 6: SPECS */}
      <section className="relative py-72 px-6 md:px-20 lg:px-40 bg-linear-180 from-[#FEFFFF] to-[#EFF4FF]">
      <div className="absolute -left-96 top-1/2 -translate-y-1/2 w-[618px] h-[618px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-116 top-1/2 -translate-y-1/2 w-[791px] h-[791px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-136 top-1/2 -translate-y-1/2 w-[960px] h-[960px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
          <div className="flex flex-col lg:flex-row gap-10">
              <div className="w-full lg:w-1/2">
              <div className="flex items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
                  <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4 mt-1.5">{data.specs.title}</h2>
                  <p className="text-[#50717D] text-lg">Detailed technical specifications ensuring industrial-grade performance and reliability.</p>
                  <div className='w-[90%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
                  </div>
              <div className="w-full lg:w-1/2">
                  <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#D9D9D9]">
                      {data.specs.rows.map((row, idx) => (
                          <div key={idx} className={`flex flex-col md:flex-row p-5 ${idx % 2 === 0 ? 'bg-[#1986AB]/40' : 'bg-[#F7F9FE]/90'}`}>
                              <div className="w-full md:w-1/3 text-sm font-bold leading-5 font-lato text-[#071939] mb-1 md:mb-0">{row.label}</div>
                              <div className="w-full md:w-2/3 text-xs font-semibold leading-5 font-roboto text-[#6A707A]">{row.value}</div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      </section>

      {/* SECTION 7: WHY CHOOSE */}
      <section className="py-24 px-6 md:px-20 lg:px-40 bg-[#EFF4FF]">
          <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4 mt-2">{data.whyChoose.title}</h2>
              <div className='w-[50%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>

          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {data.whyChoose.items.map((item, idx) => (
                  <div key={idx} className="font-lato flex flex-col items-center py-14 bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-[20px]">
                      <div className="w-16 h-16 bg-linear-120 from-[#06B6D4] to-[#3B82F6] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#0A3645]/20">
                          {renderIcon(item.icon, "text-white", 32)}
                      </div>
                      <h3 className="font-bold text-[#0D4558] text-lg mb-3">{item.title}</h3>
                      <p className="text-[#50717D] max-w-xs">{item.desc}</p>
                  </div>
              ))}
          </div>
      </section>
      <section className="py-24 px-6">
      <CTA/>
      </section>

    </div>
  );
}