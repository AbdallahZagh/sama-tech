'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Box, Heart } from 'lucide-react';

// --- MOCK DATA ---
const PRODUCTS = [
  {
    id: 1,
    title: "Power Meter",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", // Replace with your actual image paths
  },
  {
    id: 2,
    title: "Flow Meter",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 3,
    title: "Control Relay",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 4,
    title: "Smoke Detector",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 5,
    title: "Power Meter Pro",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 6,
    title: "Smoke Detector",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 7,
    title: "Power Meter Pro",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 8,
    title: "Power Meter Pro",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
  {
    id: 9,
    title: "Smoke Detector",
    description: "Smart Energy Monitoring Device",
    image: "/home-imgs/power-meter.png", 
  },
];

export default function IotSmartProducts() {
  return (
    <section className="py-24 bg-[#EFF4FF] overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="mx-auto px-6 lg:px-40 mb-10">
        <div className="flex flex-col items-start">
            
            {/* Badge */}
            <div className="flex items-center gap-2 text-[#0A3645]">
                {/* <Box size={16} className="text-[#1C9CBD]" /> */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
                <span>Our Products</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-[56px] font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
                Smart Building Products
            </h2>

            {/* View All Button */}
            <div
            className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/carbon-footprint"
              className="group relative font-roboto inline-flex items-center gap-2 rounded-[10px] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
                View All Products
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>


      {/* --- SCROLLABLE PRODUCTS ROW --- */}
      {/* Left padding matches header (pl-6 lg:pl-40); extends to screen edge on the right */}
      <div className="w-full min-w-0 pl-6 lg:pl-40 pr-6 pb-12 pt-4">
        <div 
          className="flex overflow-x-auto overflow-y-hidden gap-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
            
            {PRODUCTS.map((product) => (
                <div 
                    key={product.id} 
                    className="shrink-0 w-[300px] md:w-[380px] bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 flex flex-col snap-start"
                >
                    
                    {/* Top Image Area */}
                    <div className="relative h-[220px] rounded-xl p-3 flex items-center justify-center overflow-hidden">
                        
                        {/* Wishlist Button */}
                        {/* <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 border border-[#0A3645]/10 text-slate-400 flex items-center justify-center hover:bg-white hover:text-red-500 hover:border-red-200 transition-all z-10 backdrop-blur-sm">
                            <Heart size={15} />
                        </button> */}

                        {/* Product Image */}
                        <div className="relative bg-[#E3F3FA] w-full h-full rounded-xl">
                            <Image 
                                src="/nav-imgs/power-metter.png"
                                // src={product.image} 
                                alt={product.title} 
                                fill 
                                className="drop-shadow-sm object-contain my-auto max-h-[75%]" 

                                // sizes="(max-width: 768px) 100vw, 300px"
                            />
                        </div>
                    </div>

                    {/* Bottom Content Area */}
                    <div className="px-6 py-3 flex flex-col flex-1">
                        <h3 className="text-2xl font-bold font-lato text-[#0A3645] mb-1">
                            {product.title}
                        </h3>
                        <p className="text-[#50717D] font-roboto mb-5">
                            {product.description}
                        </p>
                        
                        {/* Buttons Row */}
                        <div className="flex items-center gap-3 mt-auto">
                            <button className="flex-1 py-4 rounded-[30px] border border-[#2C3E50] text-[#2C3E50] hover:bg-[#2C3E50]/10 transition-colors duration-300">
                                Learn more
                            </button>
                            <button className="flex-1 py-4 rounded-full bg-[#2C3E50] text-white hover:bg-[#2C3E50]/90 transition-colors duration-200">
                                Inquire Now
                            </button>
                        </div>
                    </div>

                </div>
            ))}
            
        </div>
      </div>

    </section>
  );
}