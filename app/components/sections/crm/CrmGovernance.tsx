'use client';

import { ShieldCheck, MessageSquareText, Database, FileChartColumn, GitCompare } from 'lucide-react';

const GOVERNANCE_CARDS = [
  {
    title: "Approval Control",
    description: "Multi-level authorization workflows with delegated authority and escalation paths",
    icon: <MessageSquareText  size={30} strokeWidth={2} />,
  },
  {
    title: "Reason Logging",
    description: "Mandatory justification capture for all critical decisions with contextual documentation",
    icon: <FileChartColumn size={30} strokeWidth={2} />,
  },
  {
    title: "Mandatory Attachments",
    description: "Policy-driven document requirements ensuring complete records for compliance verification",
    icon: <GitCompare size={30} strokeWidth={2} />,
  },
  {
    title: "Full Audit Readiness",
    description: "Immutable audit trails with comprehensive logging for regulatory compliance and oversight",
    icon: <Database size={30} strokeWidth={2} />,
  }
];

export default function CrmGovernance() {
  return (
    <section className="py-20 md:py-32 px-6 lg:px-12 bg-[#EFF4FF] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* Badge */}

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <ShieldCheck size={14} className="text-[#0A3645]" />
            <span>Governance & Compliance</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
            Enterprise-Grade Governance
          </h2>

          {/* Subtitle */}
          <p className="text-[#50717D] max-w-3xl font-roboto text-sm md:text-base">
            Built-in compliance controls and audit mechanisms ensuring organizational accountability and regulatory adherence
          </p>
        </div>


        {/* --- CARDS GRID (2x2) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
          {GOVERNANCE_CARDS.map((card, idx) => (
            <div 
              key={idx}
              className="group relative bg-linear-150 from-white/50 from-60% to-[#08D888]/10 rounded-[16px] p-8 lg:p-10 border border-[#FFFFFF]/10 flex flex-col sm:flex-row items-start gap-6 cursor-default overflow-hidden"
            >
              
              {/* Green Icon Container */}
              <div className="w-16 h-16 shrink-0 rounded-[14px] bg-[#08D888]/10 text-[#08D888] flex items-center justify-center">
                {card.icon}
              </div>
              
              {/* Text Content */}
              <div className="flex flex-col">
                <h3 className="text-lg font-bold font-lato text-[#0A3645] mb-2 leading-7">
                    {card.title}
                </h3>
                <p className="text-[#50717D] font-roboto">
                    {card.description}
                </p>
              </div>
              
            </div>
          ))}
        </div>

        {/* --- BOTTOM COMPLIANCE BANNER --- */}
        <div className='relative'>
          <div className='w-full h-px rounded-[16px] bg-linear-90 from-[#08D888]/0 via-[#08D888] to-[#08D888]/0 absolute top-0'/>
          <div className='w-full h-px rounded-[16px] bg-linear-90 from-[#08D888]/0 via-[#08D888] to-[#08D888]/0 absolute bottom-0'/>

        <div className="w-full bg-linear-150 from-white/50 from-60% to-[#08D888]/10 rounded-[16px] p-8 lg:p-12 text-center">
            
            <h3 className="text-xl md:text-2xl font-bold leading-7 font-lato text-[#0D4558] mb-3">
                ISO 27001 Ready <span className="mx-2">•</span> 
                SOC 2 Type II Compliant <span className="mx-2">•</span> 
                GDPR Aligned
            </h3>
            
            <p className="text-[#50717D] font-roboto max-w-xl mx-auto">
                Designed to meet the highest standards of data protection, security, and operational excellence required by government entities and regulated industries
            </p>
            
        </div> 
        </div>

      </div>
    </section>
  );
}