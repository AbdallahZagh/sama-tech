import Image from 'next/image';
import { Calendar, Zap, BarChart2, CheckCircle } from 'lucide-react';

export default function CrmMeetingRooms() {
  const features = [
    {
      title: "Calendar Integration",
      description: "Syncs live with Google Calendar, Outlook, and your CRM — no double booking, no manual updates.",
      icon: <Calendar size={22} strokeWidth={2} />,
      iconTheme: "text-[#1C9CBD] bg-[#1C9CBD]/10", // Blue
    },
    {
      title: "Instant Booking",
      description: "Employees can book available rooms directly from the screen or via QR code — in seconds.",
      icon: <Zap size={22} strokeWidth={2} />,
      iconTheme: "text-[#EF9700] bg-[#EF9700]/10", // Orange/Yellow
    },
    {
      title: "Usage Analytics",
      description: "Track room utilization, peak hours, and no-show rates — all visible in your operational dashboard.",
      icon: <BarChart2 size={22} strokeWidth={2} />,
      iconTheme: "text-[#7EA68C] bg-[#7EA68C]/10", // Green
    }
  ];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-roboto w-full">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
          <CheckCircle size={14} className="text-[#0A3645]" />
          <span>Smart Room Management</span>
        </div>
        <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
          Meeting Room Display Screens
        </h2>
        <p className="text-[#50717D] max-w-3xl font-roboto text-sm md:text-base">
          Real-time room availability at a glance — smart displays that integrate seamlessly with your calendar system and operational CRM.
        </p>
      </div>

      {/* Content Grid */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
        
        {/* Left: Image */}
        <div className="w-full lg:w-1/2">
          <div className="relative w-full aspect-[4/3] lg:h-full lg:min-h-[450px] rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-white">
            {/* Make sure to add your actual tablet image path here */}
            <Image 
              src="/crm-imgs/crm-img-2.png" 
              alt="Meeting Room Display" 
              fill 
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: Feature Cards */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4 justify-center">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl p-6 flex items-start gap-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${feature.iconTheme}`}>
                {feature.icon}
              </div>
              <div className="flex flex-col pt-1">
                <h3 className="font-bold font-lato text-[#0A3645] text-base mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#50717D] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}