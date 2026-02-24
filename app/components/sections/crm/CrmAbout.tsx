'use client';

import { Settings, GitBranch, Shield, Network, BrainCircuit } from 'lucide-react';

const CAPABILITIES = [
  {
    title: "Lifecycle-Driven Architecture",
    description: "Every operation flows through defined states—from initiation to completion with full traceability.",
    icon: <GitBranch size={27} strokeWidth={2.5} />,
  },
  {
    title: "Role-Based Access Control",
    description: "Granular permissions system ensuring data integrity and secure operational boundaries.",
    icon: <Shield size={27} strokeWidth={2.5} />,
  },
  {
    title: "Multi-Domain Integration",
    description: "Unified platform connecting meetings, logistics, fleet management, and supplier networks.",
    icon: <Network size={27} strokeWidth={2.5} />,
  },
  {
    title: "AI-Assisted Decision Support",
    description: "Intelligent matching algorithms and predictive analytics for operational optimization.",
    icon: <BrainCircuit size={27} strokeWidth={2.5} />,
  }
];

export default function CrmAbout() {
  return (
    <section className="pb-24 pt-28 px-6 lg:px-12 bg-linear-180 from-[#FFFFFF] to-40% to-[#EFF4FF] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16 relative z-20">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <Settings size={14} />
            <span>Platform Capabilities</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-[56px] font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
            Built for Operational Excellence
          </h2>

          {/* Description */}
          <p className="text-[#50717D] font-roboto text-sm md:text-base mx-auto">
            Enterprise-grade architecture designed for government and large-scale organizational workflows
          </p>
        </div>


        {/* --- CAPABILITIES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CAPABILITIES.map((card, idx) => (
            <div 
              key={idx}
              className="bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-[32px] p-8 lg:p-10 shadow-sm flex flex-col cursor-default"
            >
              
              {/* Icon Box */}
              <div className="w-14 h-14 rounded-lg bg-[#196E8B]/10 text-[#196E8B] flex items-center justify-center mb-8">
                {card.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-bold font-lato text-[#0D4558] mb-3 leading-7">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-[#50717D] font-roboto">
                {card.description}
              </p>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}