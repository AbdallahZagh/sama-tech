'use client';

import { BrainCircuit, Brain, Zap, TrendingUp } from 'lucide-react';

const PROGRESS_BARS = [
  {
    label: "Location Proximity",
    percentage: 95,
    gradient: "bg-[#AD46FF]", // Purple gradient
  },
  {
    label: "Vehicle Suitability",
    percentage: 88,
    gradient: "bg-[#F6339A]", // Pink gradient
  },
  {
    label: "Driver Availability",
    percentage: 95,
    gradient: "bg-[#615FFF]", // Blue gradient
  }
];

export default function CrmIntelligence() {
  return (
    <section className="relative py-20 md:py-32 px-6 lg:px-12 bg-[#EFF4FF] overflow-hidden">
      
      {/* --- FAINT BACKGROUND GRID --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#CBD5E1_3px,transparent_3px),linear-gradient(to_bottom,#CBD5E1_3px,transparent_3px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_100%_at_50%_50%,#000_10%,transparent_95%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <BrainCircuit size={14} className="text-[#0A3645]" />
            <span>AI & Smart Automation</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
            Intelligence at the Core
          </h2>

          {/* Subtitle */}
          <p className="text-[#50717D] max-w-3xl font-roboto text-sm md:text-base">
            Advanced AI algorithms optimize resource allocation, predict operational needs, and automate complex decision-making processes
          </p>
        </div>


        {/* --- GRID LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* --- LEFT CARD (Large, Spans 2 Columns) --- */}
            <div className="lg:col-span-2 bg-linear-150 from-[#ffffff]/50 to-[#ffffff] rounded-[16px] p-8 lg:p-12 border border-white/10 flex flex-col gap-20 group cursor-default">
                
                <div>
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-13 h-13 rounded-md bg-[#693FAD]/10 text-[#693FAD] flex items-center justify-center">
                            <Brain size={30} strokeWidth={2} />
                        </div>
                        <h3 className="text-2xl font-bold leading-7 font-lato text-[#0D4558]">
                            AI Driver & Vehicle Matching
                        </h3>
                    </div>
                    
                    <p className="text-[#50717D] font-roboto max-w-2xl">
                        Machine learning algorithms analyze driver availability, vehicle capacity, route optimization, and historical performance to make intelligent assignment decisions in real-time.
                    </p>
                </div>

                {/* Progress Bars */}
                <div className="space-y-6">
                    {PROGRESS_BARS.map((bar, idx) => (
                        <div key={idx}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="leading-5 font-roboto text-[#575D64]">
                                    {bar.label}
                                </span>
                                <span className="font-bold leading-5 font-roboto text-[#ABABAB]">
                                    {bar.percentage}%
                                </span>
                            </div>
                            {/* Bar Track */}
                            <div className="w-full h-2 bg-[#808792] rounded-full overflow-hidden">
                                {/* Bar Fill */}
                                <div 
                                    className={`h-full bg-gradient-to-r ${bar.gradient} rounded-full transition-all duration-1000 ease-out`}
                                    style={{ width: `${bar.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>


            {/* --- RIGHT COLUMN (2 Stacked Cards) --- */}
            <div className="flex flex-col gap-6 lg:gap-8 lg:col-span-1">
                
                {/* Top Right Card */}
                <div className="bg-linear-150 from-[#ffffff]/50 to-[#ffffff] rounded-[16px] space-y-2 p-8 lg:p-10 border border-white/10 flex-1 flex flex-col justify-center group cursor-default">
                    <div className="w-13 h-13 rounded-md bg-[#EF9700]/10 text-[#EF9700] flex items-center justify-center">
                        <Zap size={30} strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-bold font-lato text-[#0A3645] mb-2">
                        Timing Classification
                    </h3>
                    <p className="text-slate-500 text-sm font-roboto leading-relaxed">
                        Automated categorization of requests by urgency, priority, and operational constraints with predictive scheduling
                    </p>
                </div>

                {/* Bottom Right Card */}
                <div className="bg-linear-150 from-[#ffffff]/50 to-[#ffffff] rounded-[16px] space-y-2 p-8 lg:p-10 border border-white/10 flex-1 flex flex-col justify-center group cursor-default">
                    <div className="w-13 h-13 rounded-md bg-[#08D888]/10 text-[#08D888] flex items-center justify-center">
                        <TrendingUp size={30} strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl font-bold leading-7 font-lato text-[#0D4558]">
                        Operational Optimization
                    </h3>
                    <p className="text-[#50717D] font-roboto max-w-2xl">
                        Continuous learning from historical data to improve resource utilization, reduce costs, and enhance service quality
                    </p>
                </div>

            </div>

        </div>

      </div>
    </section>
  );
}