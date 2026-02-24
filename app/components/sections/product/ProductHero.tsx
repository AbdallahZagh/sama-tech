'use client';

import { ShieldCheck, Activity, Award } from 'lucide-react';

interface HeaderProps {
  title: string;
  description: string;
  features: string[]; 
}

export default function ProductHeader({ title, description, features }: HeaderProps) {
  return (
    // Added pt-32 to push content down below your fixed navbar
    <section className="relative w-full pt-40 pb-20 overflow-hidden">
      
      {/* Background Grid Pattern */}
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

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- HERO CONTENT --- */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-[#16324F] font-lato">
                {title}
            </h1>
            
            <p className="text-[#50717D] text-lg md:text-xl leading-relaxed font-roboto max-w-2xl mx-auto">
                {description}
            </p>

            {/* Dynamic Feature Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-12 ">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                         {/* Icon Logic: You can map specific icons to keywords if needed, 
                             for now I'm cycling them for the demo */}
                        {feature == 'Real-Time Monitoring' ? <Activity size={20} color='#2AE29C'/> :<div className="p-2 bg-[#196E8B] rounded-full text-white shadow-md">
                        </div>}
                        
                        <span className="text-[#16324F] font-bold text-sm md:text-base">
                            {feature}
                        </span>

                        {/* Divider (Hidden on the last item) */}
                        {index < features.length - 1 && (
                            <div className="h-6 w-[1px] bg-slate-300 hidden md:block ml-6"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}