'use client';

interface HeaderProps {
  title: string;
  description: string;
  features?: string[];
}

export default function GasHeader({ title, description, features = [] }: HeaderProps) {
  return (
    // Added pt-32 to push content down below your fixed navbar
    <section className="relative w-full pt-40 pb-20 overflow-hidden">
      
      {/* Background Grid Pattern */}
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

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- HERO CONTENT --- */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-[#16324F] font-lato">
                {title}
            </h1>
            
            <p className="text-[#50717D] leading-relaxed font-roboto max-w-5xl mx-auto">
                {description}
            </p>

            {features.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs font-bold text-[#176680] bg-[#EFF4FF] border border-[#1C9CBD]/25 px-3 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            ) : null}
        </div>

      </div>
    </section>
  );
}