'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Menu, X } from 'lucide-react';

// --- 1. DATA STRUCTURE ---
type MenuItem = {
  name: string;
  href: string;
  hasDropdown?: boolean;
  featured?: {
    title: string;
    description: string;
    image: string; 
  };
  items?: {
    title: string;
    description: string;
    icon?: React.ReactNode;
    href: string;
    image: string; 
    gridClass: string;
  }[];
};

const NAV_ITEMS: MenuItem[] = [
  { name: "Home", href: "/" },
  { 
    name: "Sustainability solution", 
    href: "#", 
    hasDropdown: true,
    featured: {
      title: "Sama-Tech Sustainability solution",
      description: "Sama-Tech connects every device and asset in one place – giving you real-time control, data intelligence, and sustainability insights.",
      image: "" 
    },
    items: [
      { 
        title: "IOT Solutions", 
        description: "Empowering Smart Solutions with IoT Integration What you do, core sectors, key value proposition", 
        href: "/iot",
        image: "/nav-imgs/iot-solution.png", 
        gridClass: "md:col-span-3 md:row-span-3", 
      },
      { 
        title: "CRM", 
        description: "Automate operations, boost efficiency, and keep customers, teams, and suppliers connected – all in one place.", 
        href: "/crm",
        image: "/nav-imgs/crm-solution.png", 
        gridClass: "md:col-span-4 md:row-span-2", 
      },
      { 
        title: "Hardware Design Services", 
        description: "From Concept to Certified Product – Fast and Reliable",         
        href: "/hardware",
        image: "/nav-imgs/hardware-solution.png", 
        gridClass: "md:col-span-2 md:row-span-5", 
      },
      { 
        title: "Asset Management", 
        description: "Empower your organization with a fully automated, AI-driven customer and service management system.", 
        href: "/hardware",
        image: "/nav-imgs/asset-solution.png", 
        gridClass: "md:col-span-2 md:row-span-5", 
      },
      { 
        title: "Carbon Footprint ", 
        description: "Understand, measure, and reduce your organization’s environmental impact through data-driven ESG analytics.", 
        href: "/esg",
        image: "/nav-imgs/carbon-solution.png", 
        gridClass: "md:col-span-3 md:row-span-4", 
      },
    ]
  },
  { 
    name: "Products", 
    href: "#", 
    hasDropdown: true,
    featured: { title: "Our Product Line", description: "Explore our range.", image: "bg-blue-600" },
    items: [] 
  },
  { name: "Platform", href: "#platform" },
  { name: "Blog", href: "#blog" },
  { name: "About us", href: "/about" },
];

const PRODUCT_VERTICALS = [
  { title: "Smart Building", description: "Faster response. Lower costs. Healthier spaces.", image: "/nav-imgs/smart-building.png" },
  { title: "Education", description: "Healthy crops. Clear water. Less waste.", image: "/nav-imgs/education.png" },
  { title: "Healthcare", description: "Safer environments. Better outcomes. Less hassle.", image: "/nav-imgs/healthcare.png" },
  { title: "Agriculture", description: "Healthy crops. Clear water. Less waste.", image: "/nav-imgs/agriculture.png" },
  { title: "Oil & Gas & Industrial", description: "Safer people. Higher uptime. Lower cost.", image: "/nav-imgs/oil-and-gas.png" },
];

const FEATURED_PRODUCTS = [
  { title: "Power Metter", image: "/nav-imgs/power-metter.png" },
  { title: "Water Metter", image: "/nav-imgs/water-metter.png" },
  { title: "Water leak detector", image: "/nav-imgs/sama-iaq.png" },
  { title: "Sama IAQ Indoor", image: "/nav-imgs/sama-iaq.png" },
  { title: "Sama AirGuard Pro", image: "/nav-imgs/sama-airguard.png" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
  const [indicatorX, setIndicatorX] = useState<number | null>(null);
  const { scrollY } = useScroll();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isOverlayActive = !!activeTab || isMobileMenuOpen;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveTab(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenus = () => {
    setActiveTab(null);
    setIsMobileMenuOpen(false);
    setMobileExpandedItem(null);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 50));

  return (
    <div className="w-full flex justify-center items-center">
      {/* Overlay: behind nav so nav + mobile menu stay visible and clickable */}
      <AnimatePresence>
        {isOverlayActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[45] bg-[#E5F0FE]/30 backdrop-blur-sm"
            onClick={() => { setActiveTab(null); setIsMobileMenuOpen(false); }}
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* Nav: above overlay and mobile menu so bar + close button stay visible */}
      <nav 
        ref={dropdownRef}
        className={`fixed left-1/2 -translate-x-1/2 top-4 backdrop-blur-sm md:top-6 z-[55] transition-all duration-300 w-[95%] sm:w-[85%] lg:w-[75%] rounded-full text-[#25426D] ${
          isScrolled && !activeTab ? "bg-[#F8F8F9CF]/80 shadow-sm py-4" : activeTab ? "bg-[#F8F8F9]/55 backdrop-blur-xs py-4" : "bg-[#F8F8F9CF] py-4"
        }  `}
      >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 z-50 font-lato relative">
          <Image src="/logo.png" alt="Sama.Tech" width={120} height={32} className="h-8 w-auto" priority />
          <span className="text-lg font-medium leading-normal">Sama.Tech</span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <div key={item.name} className="relative pb-1 group font-lato">
              <Link
              href={item.href}
                onClick={(e) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  const centerX = rect.left + rect.width / 2;
                  setIndicatorX(centerX);
                  if (item.hasDropdown) {
                    setActiveTab(activeTab === item.name ? null : item.name);
                  } else {
                    setActiveTab(null);
                  }
                }}
                className={`flex items-center gap-1 py-3 px-2  text-sm font-medium transition-colors relative z-10 ${
                  activeTab === item.name ? "text-[#25426D]" : "hover:text-[#177B9D] text-[#25426D]"
                }`}
              >
                {item.name}
                {item.hasDropdown && (
                  <ChevronDown size={16} className={`transition-transform duration-200 ${activeTab === item.name ? "rotate-180" : ""}`} /> 
                )}
                <span className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] rounded-full bg-[#177B9D] transition-opacity duration-200 ${activeTab === item.name ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
              </Link>
            </div>
          ))}
        </div>
        <div className='flex justify-center items-center gap-4'>
        {/* CTA */}
        <div className="hidden sm:flex z-50 relative">
           <Link
             href="/contact"
             onClick={closeMenus}
             className="bg-[#0A3645] font-lato text-white px-6 py-2.5 rounded-3xl text-sm font-bold hover:bg-[#0A3645]/95 transition-all hover:scale-105"
           >
             Contact us
           </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden p-2 text-slate-700" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
        </div>

      {/* --- MEGA MENU DROPDOWN --- */}
      <AnimatePresence>
      {activeTab && (
          <>
          {/* Connector diamond - Wrapper with overflow-hidden to crop bottom half */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            style={indicatorX !== null ? { left: indicatorX - 250 } : undefined}
            // 1. z-50 ensures it sits ON TOP of the menu border
            // 2. h-4 w-8 + overflow-hidden crops the bottom half of the diamond
            className="absolute -translate-x-1/2 top-18 z-50 w-10 h-6 overflow-hidden flex justify-center"
          >
            {/* The actual rotated square inside */}
            {/* translate-y-2.5 pushes it down so only the top tip is visible */}
            <div className="w-6 h-6 bg-white/75 shadow-xl rotate-45 translate-y-3" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-0 right-0 pt-4 px-6 pb-6 shadow-xl rounded-[60px] bg-[#EFF4FF80] border border-white z-40"
          >
            <div className="">
              {NAV_ITEMS.map((item) => {
                if (item.name !== activeTab || !item.hasDropdown) return null;

                // --- 1. SUSTAINABILITY LAYOUT (PRESERVED) ---
                // if (item.name === "Sustainability solution") {
                //   return (
                //     <div key={item.name} className="flex flex-col lg:flex-row gap-6 max-h-[564px]">
                //       {/* Left Featured Card */}
                //       <div className="lg:w-[28%] relative overflow-hidden rounded-[40px] bg-[#0b232b]/80 p-8 text-white min-h-[500px] group shadow-2xl">
                //         <Image src="/nav-imgs/sama-tech-sloution1.jpg" alt="Sama.Tech" width={1000} height={1000} className="absolute h-full object-cover w-full inset-0 bg-auto bg-center opacity-100 mix-blend-overlay transition-transform duration-700 group-hover:scale-110" />
                //         <div className="relative z-10 space-y-6 py-28 px-5 felx justify-center items-center flex-col gap-2">
                //           <h3 className="text-3xl font-bold leading-11 self-stretch font-lato">{item.featured?.title}</h3>
                //           <p className="text-slate-200 text-lg font-medium leading-7 self-stretch font-roboto">{item.featured?.description}</p>
                //         </div>
                //       </div>

                //       {/* Right Grid */}
                //       <div className="lg:w-[72%] max-h-[600px] text-[#0A3645]">
                //         <div className="grid grid-cols-1 md:grid-cols-7 grid-rows-1 md:grid-rows-7 gap-4 h-full">
                //           {item.items?.map((subItem) => (
                //             <Link
                //               key={subItem.title}
                //               href={subItem.href}
                //               className={`${subItem.gridClass} group relative flex flex-col justify-between items-center py-8 px-7 overflow-hidden rounded-[48px] bg-[#ffffff]/80 transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 border border-transparent hover:border-slate-100`}
                //             >
                //               <div className="relative z-10 h-full flex flex-col justify-center items-start p-4 ">
                //                 <h4 className="text-lg font-bold leading-7 transition-colors mb-2 font-lato">{subItem.title}</h4>
                //                 <p className="max-w-sm text-left leading-6 font-medium font-roboto">{subItem.description}</p>
                //               </div>
                //               <div className="absolute -right-14 -top-10 opacity-70 group-hover:scale-105 transition-transform duration-500">
                //                  <Image src={subItem.image} alt="Icon" width={200} height={100} className="h-42" priority />
                //               </div>
                //               <div className="relative z-10 self-end mt-4">
                //                 <div className="absolute -bottom-3 right-0 w-10 h-10 rounded-full border border-slate-200 text-slate-400 flex items-center justify-center bg-white group-hover:bg-[#0A3645] group-hover:border-[#0A3645] group-hover:text-white transition-all duration-300">
                //                   <ArrowUpRight size={18} />
                //                 </div>
                //               </div>
                //             </Link>
                //           ))}
                //         </div>
                //       </div>
                //     </div>
                //   );
                // }

                if (item.name === "Sustainability solution") {
                  return (
                    <div key={item.name} className="flex flex-col lg:flex-row gap-6 w-full h-[550px]">
                      
                      {/* --- Left Featured Card --- */}
                      <div className="lg:w-[28%] relative overflow-hidden rounded-[32px] bg-[#0b232b]/70 p-8 text-white h-full group shadow-sm flex flex-col justify-center">
                        {/* Background Image with Overlay */}
                        <Image 
                          src="/nav-imgs/sama-tech-sloution1.jpg" 
                          alt="Sama.Tech" 
                          fill 
                          className="absolute inset-0 object-cover w-full h-full opacity-60 mix-blend-overlay transition-transform duration-700 group-hover:scale-110" 
                        />
                        
                        {/* Content - Naturally stacked at the bottom */}
                        <div className="relative z-10 space-y-4 mb-4">
                          <h3 className="text-3xl font-bold font-lato leading-tight">
                            {item.featured?.title}
                          </h3>
                          <p className="text-slate-300 text-lg font-medium font-roboto leading-relaxed">
                            {item.featured?.description}
                          </p>
                          
                          {/* Optional: 'Learn More' link could go here */}
                        </div>
                      </div>
                
                      {/* --- Right Grid --- */}
                      <div className="lg:w-[72%] h-full">
                        <div className="grid grid-cols-1 md:grid-cols-7 grid-rows-1 md:grid-rows-7 gap-4 h-full">
                          {item.items?.map((subItem) => (
                            <Link
                              key={subItem.title}
                              href={subItem.href}
                              onClick={closeMenus}
                              className={`
                                ${subItem.gridClass} 
                                group relative flex flex-col p-6 rounded-[32px] bg-slate-50 overflow-hidden 
                                transition-all duration-300 hover:bg-white hover:shadow-lg hover:-translate-y-1
                                border border-slate-100
                              `}
                            >
                              {/* Top Row: Title & Arrow Button */}
                              <div className="relative z-20 flex justify-center items-start flex-col gap-2 h-full w-full">
                                <h4 className="text-lg font-bold text-[#0A3645] font-lato leading-tight max-w-[75%]">
                                  {subItem.title}
                                </h4>
                                
                                {/* Arrow Button - Top Right (Safe from image) */}
                                <div className="absolute -top-15 -right-11 w-28 h-28 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-x-1 group-hover:-translate-y-1">
                                 <Image 
                                    src={subItem.image} 
                                    alt={subItem.title} 
                                    width={200} 
                                    height={100} 
                                    className="object-cover h-36 opacity-90 drop-shadow-sm" 
                                 />
                              </div>
                              <p className="relative z-20sm text-slate-500 font-roboto leading-snug max-w-[65%]">
                                {subItem.description}
                              </p>
                              </div>
                
                              {/* Middle: Description */}
                
                              {/* Bottom: Image (Absolute Bottom Right) */}
                              
                              <div className="w-8 h-8 -mt-4 self-end flex-shrink-0 rounded-full border border-slate-200 text-slate-400 flex items-center justify-center bg-white group-hover:bg-[#0A3645] group-hover:border-[#0A3645] group-hover:text-white transition-all duration-300">
                                  <ArrowUpRight size={18} />
                                </div>
                
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                // --- 2. PRODUCTS LAYOUT (FIXED TO MATCH IMAGE EXACTLY) ---
                if (item.name === "Products") {
                  return (
                    <div key={item.name} className="flex flex-col gap-3 pb-4 max-h-[600px]">
                      
                      {/* Top Section: Industry Verticals Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {PRODUCT_VERTICALS.map((vertical, index) => (
                          <Link
                            key={vertical.title}
                            href="#"
                            onClick={closeMenus}
                            className={`group relative overflow-hidden rounded-[40px] border border-slate-100 p-8 transition-all duration-300 min-h-[100px] flex flex-col justify-between ${
                                // Specific active style for first item as seen in screenshot (shadow + border)
                                index === 0 
                                ? "bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border-slate-200" 
                                : "bg-white/60 hover:bg-white hover:shadow-lg"
                            }`}
                          >
                            <div className="relative z-10 max-w-[65%]">
                              <h4 className="font-bold text-[#0A3645] text-lg mb-2 font-lato">{vertical.title}</h4>
                              <p className="text-xs text-slate-500 leading-relaxed font-medium font-roboto">
                                {vertical.description}
                              </p>
                            </div>
                            
                            {/* Illustration Placeholder (Right Side) */}
                            <div className="absolute -right-10 -top-16  w-40 h-40">
                               {/* This matches the 3D isometric graphic location */}
                               <div className="w-full h-full bg-gradient-to-br from-blue-50 to-slate-200/50 rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 blur-xl" />
                               <Image src={vertical.image} alt="icon" width={100} height={100} className="w-full absolute inset-0 m-auto object-contain opacity-80" />
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* Bottom Section: Products Slider */}
                      <div className="pt-4">
                        <div className="flex items-end justify-between mb-6 px-2">
                          <div>
                            <h3 className="text-2xl font-bold font-lato text-[#0A3645]">Sama-Tech Products</h3>
                            <Link
                              href="/products"
                              onClick={closeMenus}
                              className="inline-flex items-center gap-2 font-roboto text-sm font-bold text-slate-500 hover:text-[#0A3645] mt-2 transition-colors"
                            >
                              View All Products <ArrowUpRight size={16} />
                            </Link>
                          </div>
                          
                          {/* Navigation Arrows (Right Aligned) */}
                          <div className="flex items-center gap-3">
                            <button className="w-10 h-10 rounded-full bg-slate-300/50 text-slate-600 flex items-center justify-center hover:bg-[#0A3645] hover:text-white transition-colors">
                               <ChevronDown className="rotate-90" size={20} /> 
                            </button>
                            <button className="w-10 h-10 rounded-full bg-slate-300/50 text-slate-600 flex items-center justify-center hover:bg-[#0A3645] hover:text-white transition-colors">
                               <ChevronDown className="-rotate-90" size={20} />
                            </button>
                          </div>
                        </div>

                        {/* Product Cards Row */}
                        <div className="flex gap-8 overflow-x-auto pb-6 px-2 scrollbar-hide">
                          {FEATURED_PRODUCTS.map((product, i) => (
                            <Link
                              href={'/products/1'}
                              key={i}
                              onClick={closeMenus}
                              className="flex flex-col items-center gap-4 font-roboto group cursor-pointer min-w-[140px]"
                            >
                              {/* White Card Box */}
                               <div className="w-[160px] h-[160px] bg-white rounded-[36px] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex items-center justify-center p-6 transition-transform duration-300 group-hover:scale-90 border border-slate-50">
                                  {/* Product Image Placeholder */}
                                  <div className="w-full h-full relative">
                                      <Image src={product.image} alt={product.title} fill className="object-contain " />
                                  </div>
                               </div>
                               {/* Text Below Card */}
                               <span className="font-bold text-[#0A3645] text-sm tracking-wide">{product.title}</span>
                            </Link>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                }

                return null;
              })}
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>

      {/* MOBILE MENU — sibling of nav so fixed is relative to viewport (nav has transform) */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 bottom-0 z-[50] overflow-y-auto"
          style={{ top: '5.5rem', boxShadow: '0 -4px 24px rgba(0,0,0,0.12)' }}
        >
          <div className="px-6 py-6 pb-12">
            {/* <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Menu</p> */}
            {NAV_ITEMS.map((item) => (
              <div key={item.name} className="border-b border-slate-100 last:border-b-0">
                {item.hasDropdown && (item.items?.length ?? 0) > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileExpandedItem(mobileExpandedItem === item.name ? null : item.name)}
                      className="w-full py-4 flex items-center justify-between text-left text-base font-bold text-[#25426D]"
                    >
                      {item.name}
                      <ChevronDown
                        size={20}
                        className={`shrink-0 ml-2 transition-transform duration-200 ${mobileExpandedItem === item.name ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileExpandedItem === item.name && (
                      <div className="pl-3 pb-4 flex flex-col gap-1">
                        {item.items!.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            onClick={() => { setIsMobileMenuOpen(false); setMobileExpandedItem(null); }}
                            className="text-[#0A3645] font-medium py-2.5 px-3 rounded-lg hover:bg-slate-50 active:bg-slate-100"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) 
                : item.name === 'Products' ? (
                  <Link
                    href="/products"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-4 text-base font-bold text-[#25426D]"
                  >
                    {item.name}
                  </Link>
                ) 
                : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-4 text-base font-bold text-[#25426D]"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            {/* <div className="pt-6">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center bg-[#0A3645] text-white px-6 py-3.5 rounded-3xl text-sm font-bold hover:bg-[#0A3645]/95 active:scale-[0.98] transition-all"
              >
                Contact us
              </Link>
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
}
