'use client';

import { Activity, LineChart, Radio, RefreshCw, Building2 } from 'lucide-react';

const INSIGHT_CARDS = [
  { 
    title: "Real-Time Monitoring:", 
    desc: "Get live dashboarding and instant alerts for every emission source in your network.", 
    icon: <LineChart size={25} /> 
  },
  { 
    title: "Smart Data Collection:", 
    desc: "Hardware-agnostic integration for seamless IoT connectivity across all your devices.", 
    icon: <Radio size={25} /> 
  },
  { 
    title: "Carbon Analytics:", 
    desc: "AI-driven insights and trend forecasting to help you reach net-zero goals faster.", 
    icon: <RefreshCw size={25} /> 
  },
  { 
    title: "Multi-Facility Visibility:", 
    desc: "Enterprise-wide monitoring across different geographical locations from one console.", 
    icon: <Building2 size={25} /> 
  },
];

const BULLET_POINTS = [
  "Automated Data Sync",
  "Precision Tracking",
  "Compliance Ready",
  "Scalable Architecture"
];

export default function EsgInsights() {
  return (
    <section className="py-20 md:py-32 px-6 lg:px-12 bg-[#FEFEFF] overflow-hidden">
      <div className="px-36 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* --- LEFT COLUMN: TEXT & BULLETS --- */}
        <div className="max-w-lg">
          
          {/* Badge */}
          <div className="inline-flex justify-center items-center gap-1.5 px-2 h-9 rounded-full bg-[#F6F6F6] border border-white shadow-md text-sm leading-5 mb-6">
           <div className='bg-[#035220] text-white p-1.5 rounded-full shadow-lg'>
            {/* <Leaf size={12} /> */}
            <Activity size={14} strokeWidth={3}/>
           </div>
            <span className='text-[#035220]'>
                
            Real-Time Intelligence
                </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-[#184D3C] text-transparent bg-clip-text mb-6">
            IoT-Powered Carbon Insights
          </h2>

          {/* Description */}
          <p className="text-[#50717D] text-lg font-roboto mb-10">
            Our real-time sensors eliminate guesswork in carbon reporting, providing you with high-precision data directly from your infrastructure. Bridge the gap between operations and sustainability with automated tracking.
          </p>

          {/* Glowing Bullet Points Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {BULLET_POINTS.map((point, idx) => (
              <div key={idx} className="flex items-center gap-4">
                  <div className="w-4.5 h-4.5 rounded-full bg-[#035220] shadow-lg shadow-gray-700"></div>
                <span className="text-[#50717D] font-roboto">
                  {point}
                </span>
              </div>
            ))}
          </div>

        </div>


        {/* --- RIGHT COLUMN: CARDS GRID --- */}
        {/* Added a subtle large background shadow behind the grid to match the image's unified depth */}
        <div className="relative">
          {/* <div className="absolute inset-0 bg-[#F3F3F3] rounded-[40px] blur-3xl -z-10 transform scale-95"></div> */}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#F3F3F3] p-4 rounded-4xl relative z-10">
            {INSIGHT_CARDS.map((card, idx) => (
              <div 
                key={idx} 
                className="bg-[#F6F6F6] rounded-[16px] p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Icon Box */}
                <div className="w-13 h-13 rounded-xl bg-[#035220] text-white flex items-center justify-center mb-6 shadow-lg shadow-[#065F46]/20">
                  {card.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold font-lato text-[#002101] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#636363] font-roboto">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}