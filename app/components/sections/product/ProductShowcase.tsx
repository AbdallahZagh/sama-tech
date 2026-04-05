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
  Power,
  RefreshCw,
  Plug,  
  ArrowUpDown,
  ChartColumnBig,
  SeparatorHorizontal,
  RotateCw,
  TrendingDown,
  CircleAlert,
  Battery,
  Gauge,
  Radio,
  Clock,
  MapPin,
  TrendingUp,
  CheckCircle,
  Settings,
  ArrowRight,
  Building2,
  Factory,
  Server,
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
  power: Power,
  'refresh-cw': RefreshCw,
  plug: Plug,
  'bar-chart': ChartColumnBig,
  'arrow-up-down': ArrowUpDown,
  'separator-horizontal': SeparatorHorizontal,
  'rotate-cw': RotateCw,
  'trending-down': TrendingDown,
  'trending-up': TrendingUp,
  alert: CircleAlert,
  battery: Battery,
  gauge: Gauge,
  pin: MapPin,
  radio: Radio,
  clock: Clock,
  'check-circle': CheckCircle,
  settings: Settings,
  building: Building2,
  Industry: Factory,
  server: Server,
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
  monitoring?: {
    title: string;
      description: string;
      sensors: SensorItem[];
    };
    measurement?: {
      title: string;
      description: string;
      diagramCaption: string;
      primaryMetrics: {
        label: string;
        value: string;
        icon: string;
        color: string;
        bgColor: string;
      }[];
      systemStatus: {
        label: string;
        value: string;
        icon: string;
        isProgress: boolean;
      }[];
    };
  rating?: {
    title: string;
    description: string;
    paragraph?: string;
    levels: { label: string; range?: string; description: string; textColor: string; color: string; bgColor: string }[];
    score: number;
  };
  functionalities: {
    title: string;
    items: FeatureItem[];
  };
  dashboard: {
    title: string;
    description: string;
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

  // 1. Logic to determine active level
const getActiveLevel = (score: number, levels: any[]) => {
  if (!levels || levels.length === 0) return null;
  if (!score) return levels[0];
  if (score <= 50) return levels[0]; // Optimal
  if (score <= 75) return levels[1]; // Moderate Load
  if (score <= 90) return levels[2]; // High Load
  return levels[3]; // Critical / Overload
};

const activeLevel = data.rating ? getActiveLevel(data.rating.score, data.rating.levels) : null;

  return (
    <div className="w-full -mt-8 z-20 relative font-roboto text-[#16324F] ">
      
      {/* SECTION 1: PROBE */}
      <section className="rounded-t-[50px] md:rounded-t-[105px] mx-6 bg-gradient-to-b from-white from-5% to-[#EFF4FF] px-6 md:px-20 lg:px-40 pt-14 pb-32 min-h-[480px]">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-4">
            <div className="flex items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text">
              {data.probe.title}
            </h2>
            <p className="text-[#50717D] font-roboto leading-relaxed">
              {data.probe.description}
            </p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-6'></div>
            <ul className="space-y-4">
              {data.probe.features.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="shrink-0 bg-[#0A3645] rounded-full p-1">
                    <Check size={14} strokeWidth={5} className='text-[#1C9CBD]'/>
                  </div>
                  <span className="text-[#50717D]">{item}</span>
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

      {/* SECTION 2: MONITORING OR MEASUREMENT */}
      {data.monitoring && <section className="md:py-32 py-20 px-6 md:px-20 lg:px-40">
          <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.monitoring.title}</h2>
              <p className="text-[#50717D]">{data.monitoring.description} </p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
              {data.monitoring.sensors.map((sensor, idx) => (
                  <div key={idx} className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-2xl font-lato p-6 w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(25%-1.5rem)] flex flex-col items-center justify-center shadow-sm border border-slate-100 min-h-[180px]">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border-2 ${sensor.color} ${sensor.bgColor}`}> 
                          {renderIcon(sensor.icon, sensor.color, 26)}
                      </div>
                      <h3 className="font-bold text-[#0A3645]">{sensor.label}</h3>
                      <p className="text-[#176680] text-xs font-bold">{sensor.range}</p>
                  </div>
              ))}
          </div>
      </section>}

      {data.measurement && (
  <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto font-roboto">
    
    {/* --- HEADER --- */}
    <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
    <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
      
      <h2 className="text-3xl md:text-5xl font-bold font-lato text-[#0A3645] mb-4">
        {data.measurement.title}
      </h2>
      
      <p className="text-[#50717D] text-sm md:text-base">
        {data.measurement.description}
      </p>
      
      {/* Gradient Separator */}
      <div className="w-[80%] max-w-[600px] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full mt-6"></div>
    </div>


    {/* --- MAIN BENTO GRID --- */}
    <div className="flex flex-col gap-6">
      
      {/* Top Row: Large Image Card (Left) + 4 Sensor Cards (Right) */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT: Large Image Card */}
        <div className="w-full lg:w-1/2 bg-white rounded-[32px] border border-[#1C9CBD]/60 p-8 flex flex-col justify-center items-center gap-7 min-h-[400px]">
          
          {/* Inner Gray Container f or Image */}
        <div className="bg-[#DAE5F2] w-full rounded-3xl p-5 flex flex-col items-center justify-center mb-6 space-y-5 relative overflow-hidden border-4 border-[#0A3645]/50">
        <span className='w-full flex justify-start items-center gap-1 font-bold'>Flow <ArrowRight size={16}/> </span>
             {/* Replace with your actual pipe diagram image */}
             <div className="w-full max-w-[300px] h-[120px] border-t border-b border-[#196E8B] relative">
              {/* <div className='w-full h-px bg-[#196E8B]'/> */}
               <Image 
                 src="/products-imgs/water-flow-meter/pipe.svg" // Update this path!
                 alt="Ultrasonic Flow Measurement" 
                 fill 
                 className="object-contain" 
               />
              {/* <div className='w-full h-px bg-[#196E8B]'/> */}
             </div>
          </div>

          <div className="flex items-center gap-2 text-sm font-bold font-lato">
              {renderIcon('radio', 'text-[#1C9CBD]', 20)}
              
            <span className='text-[#50717D]'>{data.measurement.diagramCaption}</span>
          </div>
        </div>

        {/* RIGHT: 2x2 Grid for Top Metrics */}
        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Card 1: Flow Rate */}
          {data.measurement.primaryMetrics.map((metric, idx) => (
            <div key={idx} className="bg-white rounded-[24px] p-8 flex flex-col items-center justify-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 rounded-2xl ${metric.bgColor} ${metric.color} border-2 flex items-center justify-center mb-4`}>
              {renderIcon(metric.icon, metric.color, 26)}
            </div>
            <h3 className="font-bold font-lato text-[#0A3645]">{metric.label}</h3>
            <p className="text-[#176680] text-sm font-bold mt-1">{metric.value}</p>
          </div>
          ))}
         
        </div>
      </div>

      {/* --- Bottom Row: 4 Wide Status Cards --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Signal Quality (With Progress Bar) */}
        {data.measurement.systemStatus.map((status, idx) => (
        <div key={idx} className="bg-white/60 backdrop-blur-md rounded-[20px] p-5 border border-[#1C9CBD]/40 flex flex-col justify-between h-[100px] shadow-sm hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-2 text-[#0A3645] font-bold text-sm">
            {renderIcon(status.icon, 'text-[#22D3EE]', 18)}
            {status.label}
          </div>
          <div className="flex items-center gap-3">
            {status.isProgress && <div className="flex-1 h-2 bg-[#BBC2D2] rounded-full overflow-hidden">
               {/* Progress Fill */}
               <div className="h-full bg-gradient-to-r from-[#83FFCF] to-[#10B173] rounded-full" style={{ width: '92%' }}></div>
            </div>}
            <span className="text-xs font-bold text-[#50717D]">{status.value}</span>
          </div>
        </div>
        ))}
      </div>
    </div>
  </section>
)}

      {/* SECTION 3: RATING (optional) */}
      {data.rating && activeLevel && (
      <section className="py-20 md:py-32 px-6 md:px-20 lg:px-40">
          <div className="bg-[#EFF4FF] rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="flex items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.rating.title}</h2>
                  <p className="text-[#50717D]">{data.rating.description}</p>
            <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
            {data.rating.paragraph && (
              <p className='text-[#50717D] text-sm'>{data.rating.paragraph}</p>
            )}
            </div>
                  <div className="space-y-5 pt-4 w-full lg:w-1/2">
                      {data.rating.levels.map((level, idx) => (
                          <div key={idx} className={`flex items-center gap-4 p-2 rounded-lg ${level.bgColor}`}>
                              <div className={`w-3 h-12 rounded-full shadow-sm ${level.color}`}></div>
                              <div className='w-full'>
                                  <div className={`${level.textColor} w-full flex justify-between items-center font-bold text-sm leading-6`}>{level.label} <span className="text-[#6B7280] text-xs leading-4">{level.range}</span></div>
                                  <div className="text-[#868B95] text-sm leading-5">{level.description}</div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
             
      </section>
      )}

      {/* SECTION 4: FUNCTIONALITIES */}
      <section className="py-20 md:py-32 px-16 max-w-7xl mx-auto">
          <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.functionalities.title}</h2>
              <p className='text-[#50717D] text-sm'>Beyond simple monitoring—a complete ecosystem for environmental management.</p>
              <div className='w-[55%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.functionalities.items.map((item, idx) => (
                  <div key={idx} className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white p-12 rounded-2xl shadow-sm hover:border-[#1C9CBD]/30 transition-all group">
                      <div className="w-14 h-14 bg-[#06B6D4]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1C9CBD] transition-colors">
                          {renderIcon(item.icon, "text-[#22D3EE] group-hover:text-white transition-colors", 26)}
                      </div>
                      <h3 className="font-bold text-[#0A3645] leading-7">{item.title}</h3>
                      <p className="text-[#50717D] text-sm">{item.desc}</p>
                  </div>
              ))}
          </div>
      </section>

      {/* SECTION 5: DASHBOARD */}
      <section className="relative md:py-32 py-20 px-6 md:px-20 lg:px-40 text-center bg-linear-180 from-[#EFF4FF] to-[#FEFFFF]">
      <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
              <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">{data.dashboard.title}</h2>
              <p className='text-[#50717D] text-sm'>{data.dashboard.description}</p>
              <div className='w-[40%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
          </div>
          {/* <h2 className="text-3xl md:text-4xl font-bold text-[#0A3645] mb-12">{data.dashboard.title}</h2> */}
          <div className="relative max-w-7xl mx-auto w-full h-[700px] p-3 rounded-4xl aspect-[16/9] md:aspect-[21/9] bg-linear-180 from-[#25426D]/60 to-[#1986AB]/60 overflow-hidden">
          <div className="relative w-full h-full rounded-[20px] bg-[#FEFFFF]">
            <Image src={data.dashboard.image} alt="Dashboard" fill className="object-cover z-0" />
          </div>
          </div>
            <div className='absolute z-50 top-180 h-80 w-full inset-0 bg-linear-180 from-[#FEFFFF]/0 to-50% to-[#FEFFFF]'></div>
      </section>

      {/* SECTION 6: SPECS */}
      <section className="relative md:py-32 py-20 px-6 md:px-20 lg:px-40 bg-linear-180 from-[#FEFFFF] to-[#EFF4FF]">
      <div className="absolute -left-96 top-1/2 -translate-y-1/2 w-[618px] h-[618px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-116 top-1/2 -translate-y-1/2 w-[791px] h-[791px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-136 top-1/2 -translate-y-1/2 w-[960px] h-[960px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
          <div className="flex flex-col lg:flex-row gap-10">
              <div className="w-full lg:w-1/2">
              <div className="sticky top-28">
              <div className="flex items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>New Generation Sensor Technology</span>
            </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4 mt-1.5">{data.specs.title}</h2>
                  <p className="text-[#50717D]">Detailed technical specifications ensuring industrial-grade performance and reliability.</p>
                  <div className='w-[90%] h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
                  </div>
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
      <section className="py-20 md:py-32 px-6 md:px-20 lg:px-40 bg-[#EFF4FF]">
          <div className="text-center flex justify-center items-center flex-col mb-16">
          <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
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
      <section className="px-6">
      <CTA/>
      </section>

    </div>
  );
}