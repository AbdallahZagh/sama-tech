'use client';

import Image from 'next/image';
import { ArrowRight, Leaf, GraduationCap, ShieldHalf, Check, HouseHeart, HardHat } from 'lucide-react';
import Link from 'next/link';

const APPLICATIONS = [
  {
    id: 'agri',
    title: 'Agricultural Labs',
    badge: 'AGRICULTURE',
    badgeColor: 'text-[#2E7D4F] bg-[#EDF7F1]',
    icon: <Leaf className="text-[#2E7D4F]" size={25} />,
    description: 'Monitors greenhouse gas levels, storage facility atmospheres, and pesticide vapors. Detects ammonia from fertilizers and CO₂ build-up in enclosed grow spaces to protect crops and workers.',
    tags: ['NH₃ Ammonia', 'CO₂', 'H₂S', 'CH₄ Methane', 'VOCs'],
    tagsColor: 'text-[#2E7D4F] bg-[#EDF7F1] border border-[#2E7D4F]',
  },
  {
    id: 'medical',
    title: 'Medical Laboratories',
    badge: 'HEALTHCARE',
    badgeColor: 'text-[#1976D2] bg-[#EFF4FF]',
    icon: <HouseHeart className="text-[#1976D2]" size={25} />,
    description: 'Ensures safe O₂ levels in operating rooms and lab environments. Detects anesthetic gas leaks, sterilization agents, and hazardous chemical vapors in pathology and research facilities.',
    // tags: ['O₂ Oxygen', 'CO Carbon Monoxide', 'C₂H₄O Ethylene Oxide', 'H₂O₂', 'Cl₂ Chlorine'],
    // tagsColor: 'text-[#1976D2] bg-[#EFF4FF] border border-[#1976D2]',
  },
  {
    id: 'edu',
    title: 'University & School Labs',
    badge: 'EDUCATION',
    badgeColor: 'text-[#7B3FA0] bg-[#7B3FA0]/10',
    icon: <GraduationCap className="text-[#7B3FA0]" size={25} />,
    description: 'Protects students and researchers in chemistry and biology labs. Detects solvent vapors, combustible gases from experiments, and toxic byproducts before concentrations reach dangerous levels.',
    // tags: ['C₆H₆ Benzene', 'C₇H₈ Toluene', 'HCl', 'HCN', 'Acetone', 'SO₂'],
    // tagsColor: 'text-[#7B3FA0] bg-[#7B3FA0]/10 border border-[#7B3FA0]',
  },
  {
    id: 'petro',
    title: 'Petroleum Facilities',
    badge: 'Oil & Gas',
    badgeColor: 'text-[#C05A0A] bg-[#C05A0A]/10',
    icon: <HardHat className="text-[#C05A0A]" size={25} />,
    description: 'Critical early-warning for refineries, pipelines, and offshore platforms. Detects flammable hydrocarbon leaks, H₂S in crude oil operations, and VOC emissions for regulatory compliance.',
    // tags: ['CH₄ Methane', 'C₄H₁₀ Butane', 'H₂S', 'C₃H₈ Propane', 'LEL %', 'BTX'],
    // tagsColor: 'text-[#C05A0A] bg-[#C05A0A]/10 border border-[#C05A0A]',
  }
];

export default function IotFixedGasDetection() {
  return (
    <section className="relative w-full min-h-screen bg-linear-180 from-[#FEFFFF] from-1% via-10% via-[#EFF4FF] to-[#EFF4FF] py-20 md:py-32 overflow-hidden font-roboto text-[#0A3645]">
        {/* <div className='w-full h-40 bg-[#FEFFFF] blur-3xl absolute top-0'></div> */}
      
      {/* --- BACKGROUND FAINT GRID --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#CBD5E1_1px,transparent_1px),linear-gradient(to_bottom,#CBD5E1_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_80%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <ShieldHalf size={14} />
            <span>Platform Capabilities</span>
          </div>
                <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
          Fixed Gas Detection System
          </h2>
        </div>

        {/* --- TOP PRODUCT FEATURE BLOCK --- */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-24">
          
          {/* Left: Product Image Card */}
          <div className="w-full lg:w-1/2 bg-white rounded-[32px] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square drop-shadow-xl hover:scale-105 transition-transform duration-500">
               {/* Replace this src with your actual yellow gas detector image */}
              <Image 
                src="/products-imgs/gas-detector/img-1.png" 
                alt="Fixed Gas Detector" 
                fill 
                className="object-contain"
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="w-full lg:w-1/2">
            <p className="font-bold font-roboto text-[#50717D] leading-relaxed mb-8">
              A smart fixed gas detector designed to monitor combustible, toxic gases and VOCs in industrial and laboratory environments. The device continuously measures gas concentration and sends signals to the control system to trigger alarms and ensure workplace safety.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "High accuracy gas detector with fast response time",
                "LCD display with real-time concentration monitoring",
                "Multiple output signals (4-20mA / RS485) for industrial integration",
                "Durable aluminum housing with IP65 protection"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#50717D] text-sm">
                  <div className="shrink-0 bg-[#0A3645] rounded-full p-1">
                    <Check size={14} strokeWidth={5} className='text-[#1C9CBD]'/>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div
            className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/products/gas-detector"
              className="group relative font-roboto inline-flex items-center gap-2 rounded-[10px] bg-[#F8F9FA] px-4 py-2.5 text-xs text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
                Learn More
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
          </div>

        </div>

        {/* --- APPLICATIONS SECTION --- */}
        <div className="flex flex-col items-center">
            <div className='w-fit mb-10'>

        <h3 className="text-2xl md:text-4xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent">
        Applications
          </h3>
          <div className='w-full h-1 bg-linear-90 from-[#1986AB] to-95% to-[#EFF4FF] rounded-full'></div>
            </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {APPLICATIONS.map((app) => (
              <div 
                key={app.id}
                className="bg-linear-150 from-[#ffffff]/50 to-[#ffffff]  rounded-[24px] px-6 pt-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 relative overflow-hidden group hover:shadow-lg transition-all"
              >
                
                {/* Top Right Label Badge */}
                <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-lato uppercase ${app.badgeColor}`}>
                  {app.badge}
                </div>

                {/* Icon & Title */}
                <div className="flex flex-col mb-4">
                  <div className={`w-12 h-12 rounded-xl ${app.badgeColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    {app.icon}
                  </div>
                  <h4 className="text-2xl font-bold leading-7 font-lato text-[#0D4558]">
                    {app.title}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-[#50717D] leading-5 mb-8 h-20">
                  {app.description}
                </p>

                {/* Tags / Pills at the bottom */}
                {/* <div className="flex flex-wrap gap-2">
                  {app.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className={`px-3 py-1 rounded-lg text-[11px] font-medium ${app.tagsColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div> */}

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}