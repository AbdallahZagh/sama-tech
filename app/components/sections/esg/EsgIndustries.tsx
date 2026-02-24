'use client';

import { Activity, Building2, GraduationCap, Sprout, HeartPulse } from 'lucide-react';

const INDUSTRIES = [
  { name: "Smart Building", icon: <Building2 size={28} /> },
  { name: "Education", icon: <GraduationCap size={28} /> },
  { name: "Agriculture", icon: <Sprout size={28} /> },
  { name: "Healthcare", icon: <HeartPulse size={28} /> },
];

export default function EsgIndustries() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* Badge */}
          <div className="inline-flex justify-center items-center gap-1.5 px-1.5 h-9 rounded-full bg-[#F6F6F6] border border-white shadow-md text-sm leading-5 mb-6">
           <div className='bg-[#035220] text-white p-1.5 rounded-full shadow-lg'>
            <Activity size={14} />
           </div>
            <span className='text-[#035220]'>Solutions</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-[56px] font-bold font-lato bg-linear-90 from-[#0A3645] to-[#184D3C] text-transparent bg-clip-text mb-6">
            Built for Every Industry
          </h2>

          {/* Description */}
          <p className="text-[#50717D] font-roboto text-sm md:text-lg max-w-xl mx-auto leading-relaxed">
            Our modular IoT and carbon tracking platform adapts to the specific operational demands of your sector, providing actionable insights where they matter most.
          </p>
        </div>


        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {INDUSTRIES.map((industry, idx) => (
            <div 
              key={idx}
              className="group flex flex-col items-center justify-center text-center bg-[#F6F6F6] rounded-[16px] p-10 shadow-xl border border-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              
              {/* Icon Container */}
              <div className="w-13 h-13 rounded-[16px] bg-[#035220]/20 text-[#035220] flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 group-hover:bg-[#065F46] group-hover:text-white transition-all duration-300">
                {industry.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-[22px] font-semibold leading-9 tracking-tight font-lato text-[#002101]  transition-colors">
                {industry.name}
              </h3>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}