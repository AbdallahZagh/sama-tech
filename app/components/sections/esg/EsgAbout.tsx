'use client';

import { Leaf, Flame, Zap, PieChart, Check } from 'lucide-react';

export default function EsgAbout() {
  return (
    <section className="pb-24 px-6 lg:px-12 bg-[#FEFEFF] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          {/* Top Badge */}
          <div className="inline-flex justify-center items-center gap-1.5 w-22 h-9 rounded-full bg-[#F6F6F6] border border-white shadow-md text-sm leading-5 mb-6">
           <div className='bg-[#035220] text-white p-1.5 rounded-full shadow-lg'>
            <Leaf size={12} />
           </div>
            <span className='text-[#035220]'>Value</span>
          </div>

          <h2 className="text-3xl md:text-[56px] font-bold font-lato bg-linear-90 from-[#0A3645] to-[#184D3C] text-transparent bg-clip-text mb-6">
            All-in-one Carbon Footprint Management Platform
          </h2>

        <p className="text-[#50717D] font-roboto text-sm md:text-lg max-w-5xl mx-auto leading-relaxed">
            Sama Tech helps you track emissions, automate CO2 reporting, and drive meaningful reduction strategies to impress stakeholders and save the planet.
          </p>
        </div>

        {/* --- BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 bg-[#F6F6F6] border border-white p-3 rounded-2xl">
          
          {/* 1. Carbon Emissions Overview (Spans 3 columns on desktop) */}
          <div className="md:col-span-3 bg-[#F6F6F6] rounded-[16px] border border-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end">
            
            {/* CSS Graphic Mockup */}
            <div className="w-full max-w-[320px] bg-white rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 mx-auto mb-10 flex flex-col gap-3 transition-transform duration-500 hover:scale-105">
               <div className="flex gap-6 text-[11px] text-slate-400 font-bold border-b border-slate-100 pb-3">
                 <span className="text-[#0A3645] border-b-[2px] border-[#0A3645] pb-2 -mb-[13px]">Overview</span>
                 <span>Activity</span>
                 <span>Reports</span>
               </div>
               <div className="flex items-end justify-between mt-3">
                 <div>
                   <div className="text-3xl font-black text-[#0A3645] font-lato">
                     4,826 <span className="text-[11px] text-[#10B981] font-bold tracking-tighter align-middle ml-1">▼CO2</span>
                   </div>
                   <div className="text-[9px] text-slate-400 mt-2 max-w-[120px] leading-relaxed font-roboto">
                     +28% increase in tracked ESG metrics this month
                   </div>
                 </div>
                 <div className="flex items-end gap-2 h-16">
                   <div className="w-5 bg-slate-100 h-[40%] rounded-sm"></div>
                   <div className="w-5 bg-slate-100 h-[70%] rounded-sm"></div>
                   <div className="w-5 bg-[#10B981] h-[100%] rounded-sm shadow-sm"></div>
                 </div>
               </div>
            </div>

            <h3 className="text-2xl font-semibold font-lato text-[#002101] mb-3 text-center">
              Carbon Emissions Overview
            </h3>
            <p className="text-[#50717D] text-lg font-roboto leading-relaxed text-center px-4">
              Track CO2 trends and monthly changes with high-precision real-time metrics and dynamic visualizations.
            </p>
          </div>

          {/* 2. Carbon Footprint Analyzer (Spans 3 columns on desktop) */}
          <div className="md:col-span-3 bg-[#F6F6F6] rounded-[16px] border border-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end">
            
            {/* CSS Graphic Mockup */}
            <div className="w-full max-w-[320px] bg-white rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 mx-auto mb-10 transition-transform duration-500 hover:scale-105">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2 text-[12px] font-bold text-[#0A3645]">
                   <Leaf size={14} className="text-[#10B981]"/> Carbon Footprint Analyzer
                 </div>
                 <div className="text-[9px] border border-slate-200 px-2.5 py-1 rounded-md font-bold text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors">
                   Run AI
                 </div>
               </div>
               <div className="text-[13px] font-bold text-[#0A3645] mb-1 font-lato">
                 Your Footprint Score is <span className="text-[#10B981]">"Low Impact"</span>
               </div>
               <div className="text-[10px] text-slate-400 mb-4 font-roboto">
                 Your emissions are below industry average
               </div>
               <div className="flex items-center gap-1.5">
                  {[...Array(12)].map((_, i) => (
                     <div key={i} className={`flex-1 h-2.5 rounded-sm ${i < 8 ? 'bg-[#10B981]' : 'bg-slate-100'}`}></div>
                  ))}
                  <Check size={14} className="text-[#10B981] ml-2" />
               </div>
            </div>

            <h3 className="text-2xl font-semibold font-lato text-[#002101] mb-3 text-center">
              Carbon Footprint Analyzer
            </h3>
            <p className="text-[#50717D] text-lg font-roboto leading-relaxed text-center px-4">
              Get instant sustainability scores with AI-powered insights that identify specific areas for decarbonization.
            </p>
          </div>


          {/* 3. Scope 1 (Spans 2 columns) */}
          <div className="md:col-span-2 bg-[#F6F6F6] rounded-[16px] border border-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end">
             <div className="w-13 h-13 rounded-2xl bg-[#065F46] text-white flex items-center justify-center mb-6 shadow-xl">
                <Flame size={30} />
             </div>
             <h3 className="text-2xl font-semibold font-lato text-[#002101] mb-3">Scope 1 Tracking :</h3>
             <p className="text-[#50717D] font-roboto">
               Monitor direct emissions from fuel, vehicles, and on-site operations with real-time accuracy.
             </p>
          </div>

          {/* 4. Scope 2 (Spans 2 columns) */}
          <div className="md:col-span-2 bg-[#F6F6F6] rounded-[16px] border border-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end">
             <div className="w-13 h-13 rounded-2xl bg-[#065F46] text-white flex items-center justify-center mb-6 shadow-xl">
                <Zap size={30} />
             </div>
             <h3 className="text-2xl font-semibold font-lato text-[#002101] mb-3">Scope 2 Monitoring :</h3>
             <p className="text-[#50717D] font-roboto leading-relaxed">
               Investor-ready reports compliant with global standards like GHG Protocol and TCFD.
             </p>
          </div>

          {/* 5. Scope 3 (Spans 2 columns) */}
          <div className="md:col-span-2 bg-[#F6F6F6] rounded-[16px] border border-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end">
             <div className="w-13 h-13 rounded-2xl bg-[#065F46] text-white flex items-center justify-center mb-6 shadow-xl">
                <PieChart size={30} />
             </div>
             <h3 className="text-2xl font-semibold font-lato text-[#002101] mb-3">Scope 3 Insights :</h3>
             <p className="text-[#50717D] font-roboto leading-relaxed">
               Measure supply chain, travel, and indirect emissions throughout your value chain.
             </p>
          </div>

        </div>
      </div>
    </section>
  );
}