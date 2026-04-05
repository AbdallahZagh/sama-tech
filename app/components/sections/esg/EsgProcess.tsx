'use client';

import { Settings, ShieldCheck, Calculator, Target } from 'lucide-react';

const BACKGROUND_COLUMNS = ['Setup', 'Validate', 'Analyze', 'Refine', 'Export'];

const PROCESS_STEPS = [
  {
    title: "Connect Your Data",
    description: "Integrate with your existing systems, IoT devices, and energy meters for seamless data collection.",
    icon: <ShieldCheck size={27} />,
    // Margin left creates the staggered waterfall effect on desktop
    offsetClass: "md:ml-0", 
  },
  {
    title: "Calculate Emissions",
    description: "Our platform automatically converts your operational data into accurate CO₂ equivalent values.",
    icon: <Calculator size={27} />,
    offsetClass: "md:ml-[20%]",
  },
  {
    title: "Track & Reduce",
    description: "Monitor progress, identify opportunities, and implement data-driven reduction strategies.",
    icon: <Target size={27} />,
    offsetClass: "md:ml-[40%]",
  }
];

export default function EsgProcess() {
  return (
    <section className="relative py-20 md:py-32 px-6 lg:px-12 bg-[#FEFEFF] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-24 relative z-20">
          
          {/* Badge */}
          <div className="inline-flex justify-center items-center gap-1.5 px-1.5 h-9 rounded-full bg-[#F6F6F6] border border-white shadow-md text-sm leading-5 mb-6">
           <div className='bg-[#035220] text-white p-1.5 rounded-full shadow-lg'>
            <Settings size={14} />
           </div>
            <span className='text-[#035220]'>Process</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-[#184D3C] text-transparent bg-clip-text mb-6">
            How Sama Carbon Footprint Works
          </h2>

          <p className="text-[#636363] font-roboto text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Our automated platform simplifies complex carbon accounting into three simple steps, helping you move from data ingestion to actionable reporting in record time.
          </p>
        </div>


        {/* --- TIMELINE AREA --- */}
        <div className="relative w-full py-10">
            
            {/* 1. Background Dashed Lines & Labels */}
            <div className="absolute inset-0 flex justify-between px-2 md:px-0 z-0 pointer-events-none">
                {BACKGROUND_COLUMNS.map((col, idx) => (
                    <div key={idx} className="flex flex-col items-center h-full">
                        {/* Column Label */}
                        <span className="text-[10px] md:text-sm font-medium text-[#CCCCCC] mb-4 bg-white px-1">
                            {col}
                        </span>
                        {/* Dashed Line */}
                        <div className="w-px h-full border-l border-dashed border-[#CCCCCC]"></div>
                    </div>
                ))}
            </div>

            {/* 2. Staggered Cards */}
            <div className="relative z-10 flex flex-col gap-6 md:gap-8 mt-12 md:mt-0">
                {PROCESS_STEPS.map((step, idx) => (
                    <div 
                        key={idx} 
                        className={`
                            w-full md:w-[60%] ${step.offsetClass}
                            bg-[#F6F6F6] rounded-[16px] border border-white p-6 md:p-8 
                            shadow-lg hover:shadow-xl 
                            hover:-translate-y-1 transition-all duration-300
                            flex flex-col gap-6 items-start
                        `}
                    >
                        {/* Icon */}
                        <div className="flex items-center gap-4">
                            <div className="w-13 h-13 shrink-0 rounded-xl bg-[#035220] text-white flex items-center justify-center shadow-md">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-semibold font-lato text-[#002101] mb-2">
                                {step.title}
                            </h3>  
                        </div>

                        {/* Text Content */}
                        <div>
                            <p className="text-[#636363] font-roboto">
                                {step.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

        </div>

      </div>
    </section>
  );
}