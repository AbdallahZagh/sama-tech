'use client';

import { Lightbulb, Users, ShieldCheck } from 'lucide-react';

export default function CoreValues() {
  return (
    <section className="relative w-full py-20 md:py-32 px-6 lg:px-48 font-roboto text-[#0A3645] bg-[#EFF4FF]">
      <div className="mx-auto">
        <div className="flex justify-between items-center">
          
          {/* --- LEFT SIDE: TEXT CONTENT --- */}
          <div className="flex flex-col items-start text-left w-[60%]">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>Our Identity</span>
            </div>

            <h2 className="text-3xl md:text-5xl pb-5 font-lato font-bold bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text">
              At JSR AL SAMA we empower Businesses with Innovative IT Solutions.
            </h2>

            <p className="text-[#50717D] text-lg mb-2">
              We believe in fostering collaboration, empowering our team, and prioritizing customer satisfaction. Our values drive us to adapt to change, engage with our community, and persist with resilience. With passion for our work and a dedication to serving our clients, we strive to make a positive impact through technology.
            </p>

            {/* Bottom Gradient Line */}
            <div className="w-full h-1 bg-linear-90 from-[#1986AB] to-95% to-[#EFF4FF] rounded-full" />
          </div>


          {/* --- RIGHT SIDE: GRID CARDS --- */}
          <div className="grid grid-cols-2 gap-6 h-full w-[35%]">
            
            {/* Column 1 (Stacked Cards) */}
            <div className="flex flex-col gap-6">
              
              {/* Card 1: Innovation / Customer Focus */}
              <div className="bg-white rounded-[32px] p-10 shadow-sm flex flex-col items-center justify-center text-center gap-4 h-full min-h-[180px]">
                <div className="w-16 h-16 rounded-[20px] border-2 border-[#1C9CBD] bg-[#1C9CBD]/10 text-[#1C9CBD] flex items-center justify-center">
                   <Lightbulb size={28} />
                </div>
                <h3 className="font-bold text-[#0A3645]">Customer Focus</h3>
              </div>

              {/* Card 2: Collaboration */}
              <div className="bg-white rounded-[32px] p-8 shadow-sm flex flex-col items-center justify-center text-center gap-4 h-full min-h-[180px]">
                <div className="w-16 h-16 rounded-[20px] border-2 border-[#1C9CBD] bg-[#1C9CBD]/10 text-[#1C9CBD] flex items-center justify-center">
                   <Users size={28} />
                </div>
                <h3 className="font-bold text-[#0A3645]">Collaboration</h3>
              </div>

            </div>

            {/* Column 2 (Tall Card) */}
            <div className="h-full">
               {/* Card 3: Integrity */}
               <div className="group bg-white rounded-[32px] p-8 shadow-sm flex flex-col items-center justify-center text-center gap-4 h-full">
                  <div className="w-16 h-16 rounded-[20px] border-2 border-[#1C9CBD] bg-[#1C9CBD]/10 text-[#1C9CBD] flex items-center justify-center mb-2">
                     <ShieldCheck size={40} />
                  </div>
                  <h3 className="font-bold text-[#0A3645]">Integrity</h3>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}