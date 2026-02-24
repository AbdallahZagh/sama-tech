import { LeafyGreen, Lock } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export const IotHero = () => {
  return (
    <section className="relative w-full  font-roboto pt-40 pb-12 overflow-hidden text-[#0A3645] bg-linear-180 from-[#EFF4FF] to-[#FEFEFF]">
      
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
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center mb-24 gap-5">
            <div className='flex justify-center items-center gap-1.5 bg-[#99B2FE]/20 shadow-sm rounded-[100px] px-2.5 py-1'>
                {/* <LeafyGreen fill='#00CA4E' size={15} color='#50717D'/> */}
                <div className='w-4 h-full relative'>
                <div className='relative w-4 h-4 rounded-full bg-[#196E8B]/40 blur-xs'></div>
                    <div className='absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-[#196E8B]'></div>
                </div>
                <p className='text-xs font-medium leading-5 tracking-tight'>IOT Solution</p>
            </div>

          {/* Main Headline */}
          <h1 
            className="text-5xl font-lato md:text-[82px] font-bold text-[#0A3645]"
          >
            Empowering Smart Solutions with IoT Integration
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg text-[#50717D] md:text-2xl"
          >
Real-time monitoring, predictive analytics, and seamless device management at your fingertips. Connect, analyze, and optimize your operations with enterprise-grade IoT infrastructure             </p>
             <button className='bg-[#196E8B] hover:bg-[#196E8B]/80 transition-all duration-200 text-white px-9 py-4 rounded-[10px] font-bold'>Get Started</button>
             <div className='relative w-full h-[600px] p-3.5 space-y-2 mt-5 rounded-2xl'>
            <div className='w-full h-full flex justify-center items-center'>
            <Image src="/home-imgs/iot-platform.png" alt="Esg Hero Image" width={1000} height={1000} />
            </div>
            <div className='absolute z-50 top-96 -left-10 h-80 w-[120%] inset-0 bg-linear-180 from-[#FEFFFF]/0 to-50% to-[#FEFEFF]'></div>
        </div>
        </div>
      </div>
    </section>
  )
}
