'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function ContactFormSection() {
  return (
    <section className="relative w-full pb-24 px-4 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto bg-white/70 rounded-[80px] p-10  overflow-hidden flex flex-col lg:flex-row min-h-[700px] relative z-10"
      >
            {/* Background Rings Decoration */}
            <div className="absolute -left-96 top-1/2 -translate-y-1/2 w-[618px] h-[618px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-120 top-1/2 -translate-y-1/2 w-[791px] h-[791px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
            <div className="absolute -left-140 top-1/2 -translate-y-1/2 w-[960px] h-[960px] border border-[#0A3645]/15 rounded-full pointer-events-none" />
        
        {/* --- LEFT SIDE: INFO --- */}
        <div className="lg:w-[35%] p-10 lg:px-24 relative overflow-hidden flex flex-col justify-start border-b lg:border-b-0 lg:border-r border-slate-100">
            
            
            <div className="relative z-10 space-y-14 font-roboto">
                
                {/* Block 1 */}
                <div>
                    <h3 className="text-[28px] font-lato font-semibold text-[#50717D] mb-4">Why contact us?</h3>
                    <ul className="space-y-2 text-[#969696] text-lg">
                        <li className="flex items-center gap-2">• Expert IoT team</li>
                        <li className="flex items-center gap-2">• Tailored solutions</li>
                        <li className="flex items-center gap-2">• Fast response</li>
                    </ul>
                </div>

                {/* Block 2 */}
                <div>
                    <h3 className="text-[28px] font-lato font-semibold text-[#50717D] mb-4">Contact Information</h3>
                    <p className="text-[#969696] text-lg mb-8">
                        Have questions about our IoT platform, devices, or smart solutions?<br/>
                        Our experts are ready to help you design, deploy, and scale with confidence.
                    </p>

                    <div className="space-y-10">
                        <div className="flex items-center gap-4 text-[#50717D]">
                            <div className="">
                                <Phone size={24} />
                            </div>
                            <span className="">+971 55 469 6736</span>
                        </div>

                        <div className="flex items-center gap-4 text-[#50717D]">
                            <div className="">
                                <Mail size={21} />
                            </div>
                            <span className="]">info@sama-tech.ae</span>
                        </div>

                        <div className="flex items-center gap-4 text-[#50717D]">
                            <div className="">
                                <MapPin size={21} />
                            </div>
                            <span className="">United Arab Emirates Dubai</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* --- RIGHT SIDE: FORM --- */}
        <div className="lg:w-[65%] rounded-[20px] font-roboto bg-[#E3E9F4] p-10 lg:p-14">
            <h2 className="text-3xl font-bold font-lato text-[#0A3645] mb-8">Send Us a Message</h2>

            <form className="space-y-6">
                
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[20px] font-bold leading-8 text-[#0A3645]">First Name</label>
                        <input type="text" placeholder="Enter your name" className="w-full px-5 py-3.5 rounded-[10px] bg-[#FBFEFF]/80 border border-[#50717D]/80 focus:border-[#1C9CBD] focus:ring-1 focus:ring-[#1C9CBD] outline-none transition-all text-slate-600 placeholder:text-[#49646D]/90 text-lg leading-8" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[20px] font-bold leading-8 text-[#0A3645]">Company Size</label>
                        <input type="text" placeholder="Enter company size" className="w-full px-5 py-3.5 rounded-[10px] bg-[#FBFEFF]/80 border border-[#50717D]/80 focus:border-[#1C9CBD] focus:ring-1 focus:ring-[#1C9CBD] outline-none transition-all text-slate-600 placeholder:text-[#49646D]/90 text-lg leading-8" />
                    </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[20px] font-bold leading-8 text-[#0A3645]">Work email</label>
                        <input type="email" placeholder="Enter your work email" className="w-full px-5 py-3.5 rounded-[10px] bg-[#FBFEFF]/80 border border-[#50717D]/80 focus:border-[#1C9CBD] focus:ring-1 focus:ring-[#1C9CBD] outline-none transition-all text-slate-600 placeholder:text-[#49646D]/90 text-lg leading-8" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[20px] font-bold leading-8 text-[#0A3645]">Company</label>
                        <input type="text" placeholder="Enter your company name" className="w-full px-5 py-3.5 rounded-[10px] bg-[#FBFEFF]/80 border border-[#50717D]/80 focus:border-[#1C9CBD] focus:ring-1 focus:ring-[#1C9CBD] outline-none transition-all text-slate-600 placeholder:text-[#49646D]/90 text-lg leading-8" />
                    </div>
                </div>

                {/* Text Area */}
                <div className="space-y-2">
                    <label className="text-[20px] font-bold leading-8 text-[#0A3645]">Tell us about your project</label>
                    <textarea rows={5} placeholder="Enter your message" className="w-full px-5 py-3.5 rounded-[10px] bg-[#FBFEFF]/80 border border-[#50717D]/80 focus:border-[#1C9CBD] focus:ring-1 focus:ring-[#1C9CBD] outline-none transition-all text-slate-600 placeholder:text-[#49646D]/90 text-lg leading-8 resize-none" />
                </div>

                {/* Bottom Actions */}
                <div className="flex items-start justify-end pt-4 relative h-48">
                    
                    {/* Paper Plane Decoration (Optional SVG Path) */}
                    <div className="absolute right-20 bottom-4 -rotate-12 pointer-events-none hidden md:block">
                        {/* <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M10 50 C 40 50, 40 20, 70 20 S 100 50, 110 40" stroke="black" strokeWidth="1" strokeDasharray="4 4"/>
                           <path d="M110 40 L 115 35 L 118 42 Z" fill="black"/>
                        </svg> */}
                        <svg
      viewBox="0 0 600 250" // Set a wide viewBox to fit the curve
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className='relative w-full h-auto opacity-80' // Allow passing Tailwind classes
      aria-hidden="true"    // Mark as decorative
    >
      {/* --- The Dashed Flight Path --- */}
      <path
        d="M 20 150 Q 150 0, 300 150 T 580 150" // A cubic bezier curve
        stroke="#9CA3AF"       // A gray color (like slate-400)
        strokeWidth="4"        // Thickness of the line
        strokeDasharray="12 12" // Creates the dash pattern (12px line, 12px gap)
        strokeLinecap="round"  // Makes the ends of the dashes rounded
        fill="none"
      />

      {/* --- The Paper Airplane --- */}
    </svg>
      <Send size={60} absoluteStrokeWidth={true} className='text-[#9CA3AF] absolute right-0 bottom-0'/>
                    </div>

                    <button className="bg-[#234956] text-white px-20 py-3.5 rounded-[10px] font-bold hover:bg-[#234956]/90 transition-colors flex items-center gap-2 duration-300">
                        Send message
                    </button>
                </div>

            </form>
        </div>

      </motion.div>
    </section>
  );
}