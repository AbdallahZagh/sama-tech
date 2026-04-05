'use client';

import { Activity, Hourglass, Send, Reply, ThumbsUp, CircleDot, BadgeCheck, ArrowRight } from 'lucide-react';

const LIFECYCLE_STEPS = [
  {
    id: 1,
    title: "Pending",
    desc: "Initial state",
    icon: <Hourglass size={30} strokeWidth={2} fill='currentColor' />,
    bgColor: "bg-[#D7E01E]/50", // Yellow-green
  },
  {
    id: 2,
    title: "Sent",
    desc: "Dispatched",
    icon: <Send size={30} strokeWidth={2.5} />,
    bgColor: "bg-[#007D2E]/50", // Green
  },
  {
    id: 3,
    title: "Replied",
    desc: "Response received",
    icon: <Reply size={30} strokeWidth={2.5} />,
    bgColor: "bg-[#0050D4]/50", // Blue
  },
  {
    id: 4,
    title: "Approved",
    desc: "Authorization granted",
    icon: <ThumbsUp size={30} strokeWidth={2.5} />,
    bgColor: "bg-[#486581]/50", // Gray
  },
  {
    id: 5,
    title: "Active",
    desc: "In execution",
    icon: <CircleDot size={30} strokeWidth={2.5} />,
    bgColor: "bg-[#22C55E]/50", // Light Mint Green
  },
  {
    id: 6,
    title: "Completed",
    desc: "Finished",
    icon: <BadgeCheck size={30} strokeWidth={2.5} />,
    bgColor: "bg-[#2563EB]/50", // Light Blue
  }
];

export default function CrmLifecycle() {
  return (
    <section className="py-20 md:py-32 px-48 bg-[#EFF4FF] overflow-hidden">
      <div className=" mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-start text-left mb-16">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <Activity size={14} />
            <span>Lifecycle Engine</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
            Full Lifecycle Control
          </h2>

          {/* Description */}
          <p className="text-[#50717D] max-w-3xl font-roboto text-sm md:text-base">
            Every operation transitions through defined states with automated workflows, complete traceability, and governance at every stage
          </p>
        </div>


        {/* --- PROCESS FLOW --- */}
        {/* Added overflow-x-auto so it scrolls horizontally on mobile instead of stacking awkwardly */}
        <div className="w-full overflow-x-auto pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-start justify-between min-w-[800px] lg:min-w-full pt-4">
                
                {LIFECYCLE_STEPS.map((step, idx) => (
                    <div key={step.id} className="flex items-center">
                        
                        {/* Step Card */}
                        <div className="flex flex-col items-center group cursor-default">
                            {/* Colored Icon Box */}
                            <div className={`w-18 h-18 rounded-[16px] ${step.bgColor} text-white flex items-center justify-center mb-5 shadow-sm`}>
                                {step.icon}
                            </div>
                            
                            {/* Text Info */}
                            <h4 className="text-[#0A3645] font-bold font-lato text-lg leading-7 mb-1">
                                {step.title}
                            </h4>
                            <p className="text-[#62748E] font-roboto text-sm leading-5">
                                {step.desc}
                            </p>
                        </div>

                        {/* Arrow (Don't show after the last element) */}
                        {idx !== LIFECYCLE_STEPS.length - 1 && (
                            <div className="px-4 lg:px-8 ml-3 -mt-20">
                                <ArrowRight size={30} strokeWidth={2} />
                            </div>
                        )}

                    </div>
                ))}

            </div>
        </div>

      </div>
    </section>
  );
}