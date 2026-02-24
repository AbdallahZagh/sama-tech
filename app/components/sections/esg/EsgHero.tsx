import { LeafyGreen, Lock } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export const EsgHero = () => {
  return (
    <section className="relative w-full  font-roboto pt-40 pb-12 overflow-hidden text-[#0A3645] bg-linear-180 from-[#F5F5F5] to-[#FEFEFF]">
      
     {/* --- BACKGROUND DECORATION (LAYER 0) --- */}
      {/* These elements are absolutely positioned and have z-0 to sit behind everything */}
      <div className="absolute left-1/2 -translate-x-1/2 inset-0 z-0 pointer-events-none">
          {/* Subtle Grid Lines */}
          <div 
              className="absolute inset-0 aspect-[16/9] max-h-[85vh] w-full opacity-25 rounded-full"
              style={{ 
                backgroundImage: 'linear-gradient(#8C8C8C 2px, transparent 2px), linear-gradient(90deg, #8C8C8C 2px, transparent 2px)', 
                backgroundSize: '50px 50px',
                maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)',
              }} 
            />
            {/* Blue Glow Blob */}
            <div 
                className="absolute top-40 left-1/2 -translate-x-1/2 w-[75%] h-[200px] md:h-[250px] rounded-full blur-3xl opacity-25"
                style={{
                  background: 'rgba(28, 156, 189, 0.30)' 
                }}
              />
      </div>


      {/* --- MAIN CONTENT (LAYER 10) --- */}
      {/* relative z-10 ensures this content sits ON TOP of the background decoration */}
      <div className="relative z-10">
        
        {/* --- 1. PAGE HEADER --- */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center mb-24 gap-5">
            <div className='flex justify-center items-center gap-1.5 bg-[#FCFDFF] shadow-sm rounded-[100px] px-2.5 py-1'>
                <LeafyGreen fill='#00CA4E' size={15} color='#50717D'/>
                <p className='text-xs font-medium leading-5 tracking-tight'>30% fewer reporting errors</p>
            </div>

          {/* Main Headline */}
          <h1 
            className="text-[82px] font-lato md:text-6xl font-bold text-[#0A3645]"
          >
            Measure Your Carbon Footprint. Start Reducing Today.
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg text-[#50717D] md:text-2xl"
          >
            Track, analyze, and reduce emissions across Scope 1, 2, and 3 with a smart carbon management 
             </p>
             <button className='bg-[#0F2F25] hover:bg-[#0F2F25]/80 transition-all duration-200 text-white px-9 py-4 rounded-[10px] font-bold'>Get Started</button>
        <div className='relative border border-white bg-[#FCFDFF] shadow-md w-full h-[600px] p-3.5 space-y-2 rounded-2xl'>
            <div className='w-full h-8 flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 rounded-full bg-[#FF605C]'></div>
                    <div className='w-3 h-3 rounded-full bg-[#FFBD44]'></div>
                    <div className='w-3 h-3 rounded-full bg-[#00CA4E]'></div>
                </div>
                <div className='flex items-center gap-2 py-1.5 px-4 rounded-lg text-[#636363] border border-white bg-[#F6F6F6] shadow-sm'>
                    <Lock size={12}/>
                    <p className='text-[10px] font-medium leading-4' >Designed for GreenTech teams</p>
                </div>

                <div className='flex items-center gap-2 py-1.5 px-4 rounded-lg'>
                </div>
            </div>
            <div className='w-full h-full'>
            <Image src="/home-imgs/esg-platform.png" alt="Esg Hero Image" width={1000} height={1000} />
            </div>
            <div className='absolute z-50 top-96 -left-10 h-80 w-[120%] inset-0 bg-linear-180 from-[#FEFFFF]/0 to-50% to-[#FEFEFF]'></div>
        </div>
        </div>
      </div>
    </section>
  )
}
