'use client';

import { motion } from 'framer-motion';

const CERTIFICATIONS = [
  {
    id: 'iso-9001',
    code: 'ISO 9001:2015',
    title: 'Quality Management System',
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001:2015',
    title: 'Environmental Management System',
  },
  {
    id: 'iso-45001',
    code: 'ISO 45001:2018',
    title: 'Occupational Health & Safety',
  },
];

export default function Certifications() {

  return (
    <section className="relative py-20 md:pb-56 md:pt-28 px-6 w-full flex flex-col items-center justify-center overflow-hidden"
    // bg-gradient-to-b from-[#020816]/40 via-[#020816]/5 from-20% to-90% to-[#EFF4FF]
    
    >
      
      <div className="max-w-5xl mx-auto text-center z-10 w-full">
        {/* <motion.h2 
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
        </motion.p> */}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-32"
        >
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col items-center text-center max-w-[220px] gap-3"
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#1A5EA8] font-bold tracking-wide text-white">
                ISO
              </div>
              <p className="font-roboto text-xs text-[#0A3645] md:text-sm">
                {cert.code}
              </p>
              <h3 className="font-roboto text-base font-medium leading-snug text-[#0A3645] md:text-lg">
                {cert.title}
              </h3>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}