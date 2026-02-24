'use client';

export default function ProductsHero() {
  return (
    <section className="relative w-full  font-roboto pt-40 pb-12 overflow-hidden text-[#0A3645]">
      
     {/* --- BACKGROUND DECORATION (LAYER 0) --- */}
      {/* These elements are absolutely positioned and have z-0 to sit behind everything */}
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


      {/* --- MAIN CONTENT (LAYER 10) --- */}
      {/* relative z-10 ensures this content sits ON TOP of the background decoration */}
      <div className="relative z-10">
        
        {/* --- 1. PAGE HEADER --- */}
        <div className="flex flex-col items-center text-center mb-24">

          {/* Main Headline */}
          <h1 
            className="text-4xl font-lato md:text-6xl font-bold text-[#0A3645] mb-6"
          >
            Give All You Need
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg text-[#768A91] md:text-2xl max-w-5xl"
          >
Home / <span className="text-[#0A3645] font-bold underline font-roboto">Products</span> </p>
        </div>
      </div>
    </section>
  );
}