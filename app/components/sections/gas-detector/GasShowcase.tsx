'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Zap, Flame, Thermometer, Droplet, 
  Bell,
  Radio,
  Clock,
  CheckCircle,
  Building2,
  Server,
  LayoutGrid,
  LaptopMinimal,
  ArrowUpRight,
  SquareDashed,
  Waves,
  Leaf,
  Cross,
  GraduationCap,
  HardHat,
} from 'lucide-react';
import CTA from '../../layout/CTA';

// --- 1. ICON MAPPING ---
// We map string keys to the actual components here in the Client Component
const ICON_MAP: Record<string, any> = {
  flame: Flame,
  bell: Bell,
  thermometer: Thermometer,
  droplet: Droplet,
  zap: Zap,
  radio: Radio,
  clock: Clock,
  'check-circle': CheckCircle,
  building: Building2,
  server: Server,
  grid: LayoutGrid,
  laptop: LaptopMinimal,
  'dashed-square': SquareDashed,
  waves: Waves,
  leaf: Leaf,
  cross: Cross,
  'graduation-cap': GraduationCap,
  industry: HardHat
};

// --- INTERFACES ---
interface SensorItem {
  label: string;
  range: string;
  icon: string;
  color: string;
  bgColor: string;
}

interface GasDetectedItem {
  title: string;
  desc: string;
  icon: string;
}

interface GasCapabilityTab {
  tabName: string;
  subtitle: string;
  themeColor: string; // Dynamic header color for each tab
  headers: string[];
  data: string[][];   // Generic array of arrays to handle different column counts
}

interface AdvancedSpecCard {
  label: string;
  value: string;
  icon: string;
  iconColor: string;
  iconBg: string;
}

interface AdvancedSpecOutput {
  title: string;
  desc: string;
}

interface AdvancedSpecs {
  tag: string;
  title: string;
  cards: AdvancedSpecCard[];
  outputTitle: string;
  outputs: AdvancedSpecOutput[];
  disclaimer: string;
}

interface IndustryAppItem {
  id: string;
  title: string;
  badge: string;
  icon: string;
  colorTheme: string;
  description: string;
  tags: string[];
  image: string;
}

interface IndustryApplications {
  tag: string;
  title: string;
  subtitle: string;
  items: IndustryAppItem[];
}

interface ShowcaseData {
  probe: {
    title: string;
    description: string;
    features?: string[];
    image: string;
  };
  monitoring?: {
    title: string;
    description: string;
    sensors: SensorItem[];
  };
  alarms: {
    label: string;
    description: string;
    circleStyles: string;
  }[];
  // --- NEW SECTIONS ---
  gasesDetected?: {
    tag: string;
    title: string;
    items: GasDetectedItem[];
  };
  gasCapabilities?: {
    tag: string;
    title: string;
    tabsContent: GasCapabilityTab[];
  };
  advancedSpecs?: AdvancedSpecs;
  industryApplications?: IndustryApplications;
}

export default function GasShowcase({ data }: { data: ShowcaseData }) {

  // Helper to render icon safely
  const renderIcon = (iconName: string, className?: string, size: number = 24) => {
    const IconComponent = ICON_MAP[iconName] || Zap; // Default to Zap if not found
    return <IconComponent size={size} className={className} />;
  };

  const [activeTab, setActiveTab] = useState(0);
  // Section 6 accordion: default open Agriculture ("agri")
  const [activeIndustryId, setActiveIndustryId] = useState<string | null>('agri');

  // Helper to get Tailwind color classes based on the theme
  const getThemeStyles = (theme: string) => {
    switch(theme) {
        case 'green': return { text: 'text-[#2E7D4F]', bg: 'bg-[#2E7D4F]/10', border: 'border-[#2E7D4F]', tagText: 'text-[#2E7D4F]' };
        case 'blue': return { text: 'text-[#1976D2]', bg: 'bg-[#1976D2]/10', border: 'border-[#1976D2]', tagText: 'text-[#1976D2]' };
        case 'purple': return { text: 'text-[#7B3FA0]', bg: 'bg-[#7B3FA0]/10', border: 'border-[#7B3FA0]', tagText: 'text-[#7B3FA0]' };
        case 'orange': return { text: 'text-[#C2410C]', bg: 'bg-[#C2410C]/10', border: 'border-[#C2410C]', tagText: 'text-[#C2410C]' };
        default: return { text: 'text-[#0A3645]', bg: 'bg-[#0A3645]/10', border: 'border-[#0A3645]', tagText: 'text-[#0A3645]' };
    }
};

const activeItemData = data.industryApplications?.items.find((item: any) => item.id === activeIndustryId);

  return (
    <div className="w-full -mt-8 z-20 relative font-roboto text-[#16324F] ">
      
      {/* SECTION 1: PROBE */}
      <section className="rounded-t-[50px] md:rounded-t-[105px] mx-6 bg-gradient-to-b from-white from-5% to-[#EFF4FF] px-6 md:px-20 lg:px-40 pt-14 pb-32 min-h-[480px]">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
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
          </div>
          <div className="w-1/2 flex flex-col items-center">
      
      {/* --- MAIN IMAGE DISPLAY --- */}
      <div 
        className="relative w-full aspect-[4/3] bg-[#DDE5F7] rounded-2xl flex items-center justify-center p-6 mb-6 overflow-hidden group shadow-sm border border-slate-200"
      > 
        
        {/* Main Image */}
        <div className="relative w-[85%] h-[85%] transition-all duration-500 ease-in-out">
          <Image 
            src={data.probe.image} 
            alt={`Product View`} 
            fill 
            className="object-contain drop-shadow-md" 
            priority
          />
        </div>

      </div>
    </div>
        </div>
      </section>

      {/* SECTION 2: MONITORING */}
      {data.monitoring ? (
        <section className="pt-20 pb-7 px-6 lg:px-40">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
              </svg>
              <span>New Generation Sensor Technology</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">
              {data.monitoring.title}
            </h2>
            <p className="text-[#50717D]">{data.monitoring.description} </p>
            <div className="w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {data.monitoring.sensors.map((sensor, idx) => (
              <div
                key={idx}
                className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-2xl p-6 w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(30%-1.5rem)] flex flex-col items-start justify-center shadow-sm min-h-[200px]"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${sensor.color} ${sensor.bgColor}`}>
                  {renderIcon(sensor.icon, sensor.color, 22)}
                </div>
                <h3 className="font-bold text-[#0A3645]">{sensor.label}</h3>
                <p className="text-[#176680] text-xs font-bold">{sensor.range}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION 3: ALARM */}
      <section className="pt-7 pb-6 px-6 lg:px-12 max-w-6xl mx-auto">
      <div className="font-lato bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white shadow-sm rounded-2xl p-6 text-center relative overflow-hidden">

        <h3 className="font-bold font-lato text-[#0D4558] text-2xl mb-12">
          Triple Alarm Indication System
        </h3>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 lg:gap-32">
          {data.alarms.map((alarm, idx) => (
            <div key={idx} className="flex flex-col items-center">
              
              {/* Indicator Circle */}
              <div 
                className={`w-[72px] h-[72px] rounded-full mb-5 ${alarm.circleStyles}`}
              ></div>
              
              {/* Text Content */}
              <h4 className="font-bold text-[#0A3645] text-base mb-1">
                {alarm.label}
              </h4>
              <p className="text-sm text-slate-500 font-medium">
                {alarm.description}
              </p>
              
            </div>
          ))}
        </div>

      </div>
    </section>

      {/* SECTION 4: CAPABILITIES */}
      <section className="py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-roboto w-full">
            
            {/* ==========================================
                PART 1: Gases Detected by ES10B
            ========================================== */}
            {data.gasesDetected && (
                <div className="mb-24 flex flex-col items-center">
                    {/* Header */}
                    <div className="text-center mb-10">
                    <div className="flex justify-center items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>{data.gasesDetected.tag}</span>
            </div>
                        <h2 className="text-3xl md:text-4xl font-bold font-lato text-[#0A3645] mb-2">
                            {data.gasesDetected.title}
                        </h2>
                        {/* Gradient Divider line matching the design */}
                        <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
                        </div>

                    {/* 4 Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                        {data.gasesDetected.items.map((item: any, idx: number) => (
                            <div key={idx} className="font-lato bg-linear-120 from-[#EFF4FF]/35 to-[#ffffff]/30 border border-white rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:-translate-y-1 transition-transform">
                                <div className="w-14 h-14 rounded-full bg-linear-120 from-[#06B6D4] to-[#3B82F6] text-white flex items-center justify-center mb-5 shadow-md">
                                    {renderIcon(item.icon)}
                                </div>
                                <h3 className="font-bold font-lato text-[#0A3645] text-sm mb-1 leading-tight">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

           {/* ==========================================
                PART 2: Technical Gas Detection Capabilities
            ========================================== */}
            {data.gasCapabilities && data.gasCapabilities.tabsContent && (
                <div className="flex flex-col items-start w-full">
                    {/* Header */}
                    <div className="mb-8 w-fit">
                        <div className="flex items-center text-sm gap-2 text-[#0A3645]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
                            </svg>
                            <span>{data.gasCapabilities.tag}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold font-lato text-[#0A3645] mb-2">
                            {data.gasCapabilities.title}
                        </h2>
                        <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-8 bg-[#3B82F6]/20 p-1.5 rounded-full">
                        {data.gasCapabilities.tabsContent.map((tab: any, idx: number) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                                    activeTab === idx 
                                    ? 'bg-[#3B82F6]/50 text-white shadow-sm' 
                                    : 'text-[#0D4558] hover:text-[#0D4558]/75'
                                }`}
                            >
                                {tab.tabName}
                            </button>
                        ))}
                    </div>

                    {/* Subtitle mapping dynamically based on activeTab */}
                    <p className="text-sm text-[#45556C] mb-4">
                        {data.gasCapabilities.tabsContent[activeTab].subtitle}
                    </p>

                    {/* Table */}
                    <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                        <table className="w-full min-w-[700px] text-left border-collapse">
                            <thead>
                                {/* Theme color maps dynamically based on activeTab */}
                                <tr className={`text-white ${data.gasCapabilities.tabsContent[activeTab].themeColor}`}>
                                    {data.gasCapabilities.tabsContent[activeTab].headers.map((header: string, idx: number) => (
                                        <th key={idx} className="py-4 px-6 text-xs font-bold">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {/* Data mapping dynamically based on activeTab */}
                                {data.gasCapabilities.tabsContent[activeTab].data.map((row: string[], idx: number) => (
                                    <tr key={idx} className={`border-b border-slate-100 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}`}>
                                        {row.map((cell: string, cellIdx: number) => (
                                            <td 
                                                key={cellIdx} 
                                                className={`py-4 px-6 text-sm ${cellIdx === 0 ? 'font-bold text-[#0A3645]' : 'text-slate-500 font-medium'}`}
                                            >
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>

      {/* SECTION 5: ADVANCED SPECS */}
      <section className="py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-roboto w-full">
            
            {/* Header */}
            <div className="w-fit mx-auto mb-12 flex flex-col items-center text-center">
            <div className="flex items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>{data.advancedSpecs?.tag}</span>
            </div>
                <h2 className="text-3xl md:text-4xl font-bold font-lato text-[#0A3645] mb-2">
                    {data.advancedSpecs?.title}
                </h2>
                {/* Gradient Divider */}
                <div className='w-full h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
                </div>

            {/* Top 4 Spec Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {data.advancedSpecs?.cards.map((card: any, idx: number) => (
                    <div key={idx} className="font-lato bg-linear-120 from-[#E9F4FF]/50 to-[#ffffff]/50 border border-white rounded-2xl p-8 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                        {/* Icon Container */}
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${card.iconBg} ${card.iconColor} border shadow-sm`}>
                            {renderIcon(card.icon, card.iconColor)}
                        </div>
                        {/* Text */}
                        <h3 className="font-bold font-lato text-[#0A3645] text-sm mb-1">
                            {card.label}
                        </h3>
                        <p className="text-xs font-bold text-[#176680]">
                            {card.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Output Options Box */}
            <div className="font-lato bg-linear-120 from-[#E9F4FF]/50 to-[#ffffff]/50 border border-[#E2E8F0] rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-6 px-2">
                    <Radio size={20} className="text-[#F54900]" strokeWidth={2.5} />
                    <h4 className="font-bold text-[#0F172B] text-base font-lato">
                        {data.advancedSpecs?.outputTitle}
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {data.advancedSpecs?.outputs.map((out: any, idx: number) => (
                        <div key={idx} className="bg-white rounded-lg p-5 border border-[#E2E8F0]">
                            <h5 className="font-bold text-[#0F172B] text-sm mb-2">
                                {out.title}
                            </h5>
                            <p className="text-xs text-[#45556C] leading-relaxed">
                                {out.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-center gap-2 px-2">
                <div className="bg-[#D40505] rounded-full flex items-center justify-center w-4 h-4 shrink-0">
                    <span className="text-white text-[10px] font-bold font-serif">!</span>
                </div>
                <p className="text-xs text-[#6A788D] font-medium">
                    {data.advancedSpecs?.disclaimer}
                </p>
            </div>

        </section>

      {/* SECTION 6: APPS */}
      <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-roboto w-full overflow-hidden">
            
            {/* Header */}
            <div className="mb-12">
            <div className="flex items-center text-sm gap-2 text-[#0A3645]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>{data.industryApplications?.tag}</span>
            </div>
                <h2 className="text-3xl md:text-4xl font-bold font-lato text-[#0A3645] mb-2">
                    {data.industryApplications?.title}
                </h2>
                <p className="text-sm font-medium text-[#50717D] mb-4">
                    {data.industryApplications?.subtitle}
                </p>
                {/* Gradient Divider */}
                <div className='max-w-xl h-1 bg-gradient-to-r from-[#1986AB] to-[#EFF4FF] rounded-full my-2'></div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
                
                {/* LEFT: Accordion List */}
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                    {data.industryApplications?.items.map((item: any) => {
                        const isActive = activeIndustryId === item.id;
                        const theme = getThemeStyles(item.colorTheme);

                        return (
                            <div
                                key={item.id}
                                className="w-full rounded-2xl overflow-hidden bg-linear-150 from-[#EFF4FF]/50 from-50% to-[#1C9CBD]/25 border border-black/5 hover:shadow-md transition-all duration-300"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveIndustryId((prev) => (prev === item.id ? null : item.id))}
                                    className="w-full text-left p-4.5"
                                >
                                    <div className="flex justify-between items-center group">
                                        <h3 className={`font-bold font-lato ${isActive ? 'text-xl text-[#0D4558]' : 'text-lg text-[#0A3645]'}`}>
                                            {item.title}
                                        </h3>
                                            <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-sm flex justify-center items-center gap-1 ${theme.text}`}>
                                                    {isActive && item.badge} 
                                            <ArrowUpRight size={17} />
                                                </span>                                    </div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isActive && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: 'easeOut' }}
                                            className="px-4.5 pb-5"
                                        >
                                            <div className="flex justify-between items-start mb-6">
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${theme.bg} ${theme.text}`}>
                                                    {renderIcon(item.icon)}
                                                </div>
                                            </div>
                                            <p className="text-sm text-[#50717D] leading-relaxed mb-6">
                                                {item.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {item.tags.map((tag: string, i: number) => (
                                                    <span key={i} className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${theme.border} ${theme.tagText}`}>
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                {/* RIGHT: Image Frame */}
                <div className="w-full lg:w-1/2 mt-10 flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-[500px] aspect-[4/3]">
                        
                        {/* Dotted Grid Pattern (Top Right) */}
                        <div className="absolute -top-8 -right-8 w-32 h-32 bg-[radial-gradient(#7EA68C_2.5px,transparent_2.5px)] [background-size:12px_12px] opacity-60 z-0"></div>
                        
                        {/* Offset Blue Outline Frame */}
                        <div className="absolute -bottom-8 -right-8 w-80 h-72 border-b-2 border-r-2 border-[#8FB3F2] z-0" />
                        <div className="absolute -top-8 -left-8 w-80 h-80 border-t-2 border-l-2 border-[#8FB3F2] z-0" />

                        {/* Image Container */}
                        <div className="relative z-10 w-full h-full bg-slate-100 border-8 border-white shadow-xl overflow-hidden">
                            {activeItemData && (
                                <Image 
                                    key={activeItemData.id} // Forces re-render/animation on change
                                    src={activeItemData.image} 
                                    alt={activeItemData.title} 
                                    fill 
                                    className="object-cover animate-in fade-in duration-700"
                                />
                            )}
                        </div>
                        
                    </div>
                </div>

            </div>
        </section>
      <section className="py-24 px-6">
      <CTA/>
      </section>

    </div>
  );
}