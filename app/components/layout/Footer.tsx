'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Globe, MessageCircle, PhoneCall, MailOpen } from 'lucide-react';

const FOOTER_LINKS = {
  product: [
    { name: "Features", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Case studies", href: "#" },
    { name: "Reviews", href: "#" },
    { name: "Updates", href: "#" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Contact us", href: "/contact" },
    { name: "Careers", href: "#" },
    { name: "Culture", href: "#" },
    { name: "Blog", href: "#" },
  ],
  support: [
    { name: "Help center", href: "#" },
    { name: "Getting started", href: "#" },
    { name: "Server status", href: "#" },
    { name: "Report a bug", href: "#" },
    { name: "Chat support", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#EFF4FF] text-[#0A3645] pt-32 pb-10 overflow-hidden z-0">
      <div className='absolute top-1 w-full h-5 bg-linear-to-r from-[#2F3EAF] to-35% to-[#A2D0FF] rounded-t-full z-0'>
        <div className='w-full h-5 absolute top-1 bg-linear-180 from-[#bbd9f9] to-95% to-[#bedbf9] rounded-t-full'></div>
        <div className='w-full h-64 mt-5 bg-linear-to-b from-[#bbd9f9] from-0% via-transparent via-15% to-transparent'></div>
      </div>

      <div className="px-52 z-50 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* 1. LOGO & MISSION (Spans 4 columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
               {/* Replace with your actual JSR logo file */}
               <div className="relative w-48 h-12">
                 <Image 
                   src="/main-logo.png" // Ensure you have this image
                   alt="JSR AL SAMA" 
                   width={500} 
                   height={250} 
                   className="object-contain object-left"
                 />
               </div>
            </Link>
            
            <p className="text-slate-500 font-lato text-lg leading-7 max-w-sm">
              At JSR AL SAMA, we understand the critical role that technology plays in today&apos;s business environment
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              <Link href="#" className="p-2 rounded-full bg-slate-200/50 text-slate-600 hover:bg-[#0A3645] hover:text-white transition-all">
                <Globe size={16} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-200/50 text-slate-600 hover:bg-[#0A3645] hover:text-white transition-all">
                <MessageCircle size={16} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-200/50 text-slate-600 hover:bg-[#0A3645] hover:text-white transition-all">
                <MailOpen size={16} /> {/* Using MailOpen to mimic the 'M' icon */}
              </Link>
              <Link href="#" className="p-2 rounded-full bg-slate-200/50 text-slate-600 hover:bg-[#0A3645] hover:text-white transition-all">
                <PhoneCall size={16} />
              </Link>
            </div>
          </div>

          {/* 2. LINKS COLUMNS (Spans 2 columns each) */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-extrabold mb-6 font-lato">Product</h3>
            <ul className="flex flex-col gap-4 font-roboto">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-lg text-[#196E8B] hover:text-[#0A3645] hover:underline transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="ftext-xl font-extrabold mb-6 font-lato">Company</h3>
            <ul className="flex flex-col gap-4 font-roboto">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-lg text-[#196E8B] hover:text-[#0A3645] hover:underline transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xl font-extrabold mb-6 font-lato">Support</h3>
            <ul className="flex flex-col gap-4 font-roboto">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-lg text-[#196E8B] hover:text-[#0A3645] hover:underline transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CONTACT INFO (Spans 2 columns) */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-extrabold mb-6 font-lato">Contacts us</h3>
            <ul className="flex flex-col gap-4 font-roboto">
              <li>
                <a href="mailto:info@sama-tech.ae" className="group flex items-center gap-3 text-lg text-[#196E8B] hover:text-[#0A3645] hover:underline transition-colors">
                  <Mail size={22} className="text-slate-400 group-hover:text-[#0A3645]" />
                  <span>info@sama-tech.ae</span>
                </a>
              </li>
              <li>
                <a href="tel:+971554696736" className="group flex items-center gap-3 text-lg text-[#196E8B] hover:text-[#0A3645] hover:underline transition-colors">
                  <Phone size={22} className="text-slate-400 group-hover:text-[#0A3645]" />
                  <span>+971 55 469 6736</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-lg text-[#196E8B] transition-colors">
                  <MapPin size={22} className="text-slate-400 mt-1 shrink-0" />
                  <span>United Arab Emirates Dubai</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM DIVIDER LINE */}
        <div className="w-full h-px bg-[#0A3645]/60" />
        
        {/* Optional Copyright Text (If needed below line) */}
        {/* <div className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Sama Tech. All rights reserved.
        </div> */}
      </div>
    </footer>
  );
}