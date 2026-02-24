'use client';

import { Leaf, Settings, Headset } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import CTA from '../../layout/CTA';

const FEATURES = [
  {
    title: "Innovative Solutions",
    description: "From the ACGMS to customized RFID tracking systems, our products stand at the forefront of technology.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M16 22.25V19.6685L18.334 20.062C18.5386 20.0965 18.748 20.0882 18.9492 20.0376C19.1504 19.987 19.3389 19.8952 19.5028 19.768C19.6667 19.6409 19.8024 19.4811 19.9014 19.2988C20.0004 19.1165 20.0606 18.9157 20.078 18.709L20.365 15.303C21.29 15.0955 21.955 14.761 22.3865 14.482C22.7735 14.232 22.8185 13.727 22.5605 13.345L20.4875 10.2765C20.2415 5.664 16.4235 2 11.75 2V22.25" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1.5 12C1.5 12.3978 1.65804 12.7794 1.93934 13.0607C2.22064 13.342 2.60218 13.5 3 13.5C3.39782 13.5 3.77936 13.342 4.06066 13.0607C4.34196 12.7794 4.5 12.3978 4.5 12C4.5 11.6022 4.34196 11.2206 4.06066 10.9393C3.77936 10.658 3.39782 10.5 3 10.5C2.60218 10.5 2.22064 10.658 1.93934 10.9393C1.65804 11.2206 1.5 11.6022 1.5 12ZM4 4.5C4 4.69698 4.0388 4.89204 4.11418 5.07403C4.18956 5.25601 4.30005 5.42137 4.43934 5.56066C4.57863 5.69995 4.74399 5.81044 4.92597 5.88582C5.10796 5.9612 5.30302 6 5.5 6C5.69698 6 5.89204 5.9612 6.07403 5.88582C6.25601 5.81044 6.42137 5.69995 6.56066 5.56066C6.69995 5.42137 6.81044 5.25601 6.88582 5.07403C6.9612 4.89204 7 4.69698 7 4.5C7 4.30302 6.9612 4.10796 6.88582 3.92597C6.81044 3.74399 6.69995 3.57863 6.56066 3.43934C6.42137 3.30005 6.25601 3.18956 6.07403 3.11418C5.89204 3.0388 5.69698 3 5.5 3C5.30302 3 5.10796 3.0388 4.92597 3.11418C4.74399 3.18956 4.57863 3.30005 4.43934 3.43934C4.30005 3.57863 4.18956 3.74399 4.11418 3.92597C4.0388 4.10796 4 4.30302 4 4.5ZM3.5 20C3.5 20.3978 3.65804 20.7794 3.93934 21.0607C4.22064 21.342 4.60218 21.5 5 21.5C5.39782 21.5 5.77936 21.342 6.06066 21.0607C6.34196 20.7794 6.5 20.3978 6.5 20C6.5 19.6022 6.34196 19.2206 6.06066 18.9393C5.77936 18.658 5.39782 18.5 5 18.5C4.60218 18.5 4.22064 18.658 3.93934 18.9393C3.65804 19.2206 3.5 19.6022 3.5 20Z" stroke="#06B6D4" strokeWidth="1.5"/>
    <path d="M4.5 12H11.75M11.75 8H9L6.75 5.75M11.75 16.5H8.5L6.25 18.75" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>,
  },
  {
    title: "Sustainability Focus",
    description: "We are committed to reducing environmental impact through efficient energy and resource management.",
    icon: <Leaf size={22} />,
  },
  {
    title: "Customization and Flexibility",
    description: "Tailored solutions that precisely meet the specific requirements of our clients.",
    icon: <Settings size={22} />,
  },
  {
    title: "Expert Support",
    description: "A dedicated team of professionals providing end-to-end support, from initial consultation to ongoing maintenance.",
    icon: <Headset size={22} />,
  }
];

export default function WhyUs() {
  return (
    <section className="relative font-roboto w-full pt-32 pb-32 px-6 lg:px-12 text-[#0A3645] bg-[#EFF4FF] overflow-hidden">
      
      {/* --- BACKGROUND DECORATION --- */}
      <Image src="/about-imgs/why-us-bg.svg" alt="Why Us" width={1000} height={1000} className='absolute right-0 -top-5' />

      <div className="mx-auto relative z-10">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-20">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
               <span>Why Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-lato font-bold bg-linear-90 from-[#0A3645] to-80% to-[#1986AB] text-transparent bg-clip-text mb-4">
              Smart Functionalities
            </h2>

            <div className="text-[#50717D] text-lg mx-auto ">
              Choosing JSR AL SAMA TECHNICAL INFORMATION means partnering with a leader in sustainable technology solutions.
            <div className="h-1 w-full mt-2 bg-linear-90 from-[#1986AB] to-95% to-[#EFF4FF] rounded-full" />
            </div>
        </div>


        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-72 max-w-7xl mx-auto">
            {FEATURES.map((feature, index) => (
                <div 
                    key={index}
                    className="group bg-white/50 rounded-[20px] p-8 hover:shadow-md transition-all duration-300 hover:-translate-y-2 cursor-default border border-transparent hover:border-[#1C9CBD]/10"
                >
                    {/* Icon Box */}
                    <div className="w-14 h-14 rounded-lg bg-[#06B6D41A] text-[#1C9CBD] flex items-center justify-center mb-6 border-2 border-[#06B6D41A] transition-colors duration-300">
                        {feature.icon}
                    </div>

                    <h3 className="text-lg font-bold font-lato leading-7 text-[#0D4558] mb-4 transition-colors">
                        {feature.title}
                    </h3>

                    <p className="text-[#50717D]">
                        {feature.description}
                    </p>
                </div>
            ))}
        </div>


        <CTA/>

      </div>
    </section>
  );
}