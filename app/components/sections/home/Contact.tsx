'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="relative w-full py-24 overflow-hidden" id="contact">
      
      {/* Dark Gradient Background */}
      <div className="absolute inset-0 bg-[#EFF4FF] z-0" />

      <div className="relative z-10 mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* --- LEFT COLUMN: TEXT & INFO --- */}
          <div className="flex flex-col font-roboto text-[#0A3645] pt-4">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0A3645]" />
              <span className="text-sm font-medium tracking-wide">Contact Us</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl lg:text-5xl pb-1 font-lato font-bold mb-6 bg-gradient-to-r from-[#0A3645] to-[#1986AB] text-transparent bg-clip-text">
              Let’s talk about your IOT project
            </h2>
            
            {/* Description */}
            <p className="text-[#4F707D] text-sm lg:text-base mb-12 max-w-2xl opacity-80 leading-relaxed">
              Tell us about your project. We&apos;ll share what&apos;s possible, map out the best approach, and help you get from concept to working product.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-8 text-[#0A3645]">
              
              {/* Email */}
              <a href="mailto:info@sama-tech.ae" className="w-fit flex items-center gap-5 transition-colors group">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full text-[#1C9CBD] bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                   <Mail size={20} />
                </div>
                <span className="leading-[111%]">info@sama-tech.ae</span>
              </a>

              {/* Phone */}
              <a href="tel:+971554696736" className="w-fit flex items-center gap-5 transition-colors group">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full text-[#1C9CBD] bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                   <Phone size={20}  />
                </div>
                <span className="leading-[111%]">+971 55 469 6736</span>
              </a>

              {/* Address */}
              <div className="w-fit flex items-center gap-5 transition-colors group cursor-default">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full text-[#1C9CBD] bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                   <MapPin size={20} />
                </div>
                <span className="leading-[111%]">
                  United Arab Emirates Dubai
                </span>
              </div>

            </div>
          </div>


          {/* --- RIGHT COLUMN: FORM --- */}
          <div className="w-full font-roboto text-[#0A3645]">
            <form className="flex flex-col gap-6">
              
              {/* Row 1: First Name & Company Size */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="font-bold leading-[150%] text-[#0A3645]">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    placeholder="Enter your name"
                    className="w-full px-5 py-3 rounded-xl text-sm bg-white text-slate-800 placeholder:text-[#49646DE8] border border-transparent focus:border-[#1986AB] focus:ring-2 focus:ring-[#1986AB]/20 focus:outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="companySize" className="font-bold leading-[150%] text-[#0A3645]">Company Size</label>
                  <input 
                    type="text" 
                    id="companySize" 
                    placeholder="Enter company size"
                    className="w-full px-5 py-3 rounded-xl text-sm bg-white text-slate-800 placeholder:text-[#49646DE8] border border-transparent focus:border-[#1986AB] focus:ring-2 focus:ring-[#1986AB]/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Work Email & Company */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-bold leading-[150%] text-[#0A3645]">Work email</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="Enter your work email"
                    className="w-full px-5 py-3 rounded-xl text-sm bg-white text-slate-800 placeholder:text-[#49646DE8] border border-transparent focus:border-[#1986AB] focus:ring-2 focus:ring-[#1986AB]/20 focus:outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="font-bold leading-[150%] text-[#0A3645]">Company</label>
                  <input 
                    type="text" 
                    id="company" 
                    placeholder="Enter your company name"
                    className="w-full px-5 py-3 rounded-xl text-sm bg-white text-slate-800 placeholder:text-[#49646DE8] border border-transparent focus:border-[#1986AB] focus:ring-2 focus:ring-[#1986AB]/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-bold leading-[150%] text-[#0A3645]">Tell us about your project</label>
                <textarea 
                  id="message" 
                  rows={6}
                  placeholder="Enter your Message"
                  className="w-full px-5 py-3 rounded-xl text-sm bg-white text-slate-800 placeholder:text-[#49646DE8] border border-transparent focus:border-[#1986AB] focus:ring-2 focus:ring-[#1986AB]/20 focus:outline-none transition-all resize-none"
                />
              </div>

              {/* --- FLOATING CLOUD BUTTON --- */}
              <button 
                type="submit"
                // Using your exact base classes
                className="group relative mt-6 w-full h-[48px] overflow-hidden rounded-[16px] border-2 border-[#1E5264] bg-transparent transition-all duration-300 active:scale-[0.99] hover:shadow-[0_0_10px_#1E5264]"
              >

                {/* THE FLOATING CLOUD ANIMATION */}
                <motion.div
                    className="absolute z-10 pointer-events-none"
                    // Make it bigger than the button so edges don't show when moving
                    style={{
                        width: "150%",
                        height: "200%",
                        top: "-50%",
                        left: "-25%",
                        // Radial gradient creates the soft "cloud" shape. 
                        // Brighter center, fading to your teal color, then transparent.
                        background: "radial-gradient(circle at center,  transparent 0%, #1E5264 30%, transparent 70%)",
                        // Heavy blur makes it look like fog/cloud
                        filter: "blur(30px)", 
                    }}
                    animate={{
                        // Gently drift left/right and up/down
                        x: ["-10%", "10%", "-10%"],
                        y: ["-5%", "5%", "-5%"],
                        // Subtle breathing effect
                        opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                        // Slow, continuous, smooth movement
                        duration: 8, 
                        repeat: Infinity,
                        ease: "easeInOut" 
                    }}
                />

                {/* Text (On top) */}
                  <span className="relative z-20 text-sm font-bold text-[#ffffff] drop-shadow-md  transition-colors">
                    Send Request
                </span>
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}