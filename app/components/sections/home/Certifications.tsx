'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Certifications() {

  return (
    <section className="relative py-24 px-6 w-full flex flex-col items-center justify-center bg-gradient-to-b from-[#020816] from-15% via-75% via-[#EFF4FF] to-[#EFF4FF] overflow-hidden">
      
      <div className="max-w-5xl mx-auto text-center z-10 w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold font-lato text-[#8FB3F2] mb-4"
        >
          Our Certifications
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm md:text-base font-roboto text-slate-300 mb-14 max-w-3xl mx-auto leading-relaxed"
        >
          We comply with international standards and quality management systems to ensure the highest level of excellence in our products and services
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
                <div 
                className="group relative w-28 h-28 md:w-60 md:h-60 overflow-hidden flex items-center justify-center"
                >
                {/* Fallback styling in case images aren't loaded yet. Replace `src` above with real paths */}
                <div className="relative w-[78%] h-[78%]">
                  <Image 
                      src={'/certifications/img-1.png'}
                      alt={'CSI Certification'}
                      fill
                      sizes="(min-width: 768px) 192px, 112px"
                      className="object-contain"
                  />
                </div>
                </div>

                <div 
                className="group relative w-28 h-28 md:w-120 md:h-60 overflow-hidden flex items-center justify-center"
                >
                {/* Fallback styling in case images aren't loaded yet. Replace `src` above with real paths */}
                <div className="relative w-[78%] h-[78%]">
                  <Image 
                      src={'/certifications/img-2.png'}
                      alt={'ISO Certifications'}
                      fill
                      sizes="(min-width: 768px) 192px, 112px"
                      className="object-contain"
                  />
                </div>
                </div>
        </motion.div>
      </div>

    </section>
  );
}