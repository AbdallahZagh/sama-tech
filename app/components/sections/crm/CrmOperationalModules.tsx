'use client';

import { 
    Settings, 
    CalendarDays, 
    Building, 
    Ticket, 
    Car, 
    Shield, 
    TriangleAlert, 
    Users, 
    Key, 
    FileCheck 
} from 'lucide-react';

const MODULES = [
    {
      title: "Meetings & Hospitality",
      description: "End-to-end meeting lifecycle with guest management and service coordination",
      icon: <CalendarDays size={30} strokeWidth={2} />,
      textColor: "text-[#51A2FF]",
      bgColor: "bg-[#51A2FF]/5",
      gradientFrom: "from-[#51A2FF]/15", // <-- Add this
    },
    {
      title: "Hotel Booking",
      description: "Centralized accommodation management with approval workflows and budget tracking",
      icon: <Building size={30} strokeWidth={2} />,
      textColor: "text-[#C27AFF]",
      bgColor: "bg-[#C27AFF]/5",
      gradientFrom: "from-[#C27AFF]/15", // <-- Add this
    },
    {
      title: "Ticket Booking",
      description: "Automated ticketing for travel with policy compliance and cost optimization",
      icon: <Ticket size={30} strokeWidth={2} />,
      textColor: "text-[#05DF72]",
      bgColor: "bg-[#05DF72]/5",
      gradientFrom: "from-[#05DF72]/15", // <-- Add this
    },
    {
      title: "Transportation Task (AI Matching)",
      description: "Intelligent driver and vehicle assignment based on availability and requirements",
      icon: <Car size={30} strokeWidth={2} />,
      textColor: "text-[#FF8904]",
      bgColor: "bg-[#FF8904]/5",
      gradientFrom: "from-[#FF8904]/15", // <-- Add this
    },
    {
      title: "Fleet & Compliance",
      description: "Vehicle fleet management with maintenance tracking and regulatory compliance",
      icon: <Shield size={30} strokeWidth={2} />,
      textColor: "text-[#FF6467]",
      bgColor: "bg-[#FF6467]/5",
      gradientFrom: "from-[#FF6467]/15", // <-- Add this
    },
    {
      title: "Violations",
      description: "Incident tracking, reporting, and resolution with automated escalation",
      icon: <TriangleAlert size={30} strokeWidth={2} />,
      textColor: "text-[#FDC700]",
      bgColor: "bg-[#FDC700]/5",
      gradientFrom: "from-[#FDC700]/15", // <-- Add this
    },
    {
      title: "Supplier Portal",
      description: "Vendor management platform with contract tracking and performance metrics",
      icon: <Users size={30} strokeWidth={2} />,
      textColor: "text-[#7C86FF]",
      bgColor: "bg-[#7C86FF]/5",
      gradientFrom: "from-[#7C86FF]/15", // <-- Add this
    },
    {
      title: "User & Permissions Engine",
      description: "Advanced RBAC system with hierarchical access control and audit logging",
      icon: <Key size={30} strokeWidth={2} />,
      textColor: "text-[#00D5BE]",
      bgColor: "bg-[#00D5BE]/5",
      gradientFrom: "from-[#00D5BE]/15", // <-- Add this
    },
    {
      title: "Automated Review System",
      description: "Smart approval workflows with configurable rules and notification chains",
      icon: <FileCheck size={30} strokeWidth={2} />,
      textColor: "text-[#A684FF]",
      bgColor: "bg-[#A684FF]/5",
      gradientFrom: "from-[#A684FF]/15", // <-- Add this
    }
  ];

export default function CrmOperationalModules() {
  return (
    <section className="py-20 md:py-32 px-6 lg:px-12 bg-[#EFF4FF] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* Badge */}

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 text-[#0A3645] text-sm font-medium leading-5 tracking-tight mb-6 shadow-md">
            <Settings size={14} />
            <span>Operational Modules</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-4">
            Core Operational Modules
          </h2>

          {/* Subtitle */}
          <p className="text-[#50717D] max-w-3xl font-roboto text-sm md:text-base">
            Enterprise-grade architecture designed for government and large-scale organizational workflows
          </p>
        </div>


        {/* --- 3x3 CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
  {MODULES.map((module, idx) => (
    <div 
      key={idx}
      className="relative bg-linear-120 from-[#ffffff]/35 to-[#ffffff]/65 border border-white rounded-[16px] p-8 lg:p-10 flex flex-col group cursor-default overflow-hidden transition-all duration-500 z-10"
    >
      
      {/* --- Hover Gradient Background --- */}
      {/* Fades in smoothly from 0 to 100 opacity on group hover */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${module.gradientFrom} to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} 
      />
      
      {/* Colored Icon Container */}
      <div className={`w-16 h-16 rounded-[14px] ${module.bgColor} ${module.textColor} flex items-center justify-center mb-6 shadow-sm`}>
        {module.icon}
      </div>
      
      {/* Title */}
      <h3 className="text-lg font-bold font-lato text-[#0A3645] mb-3 leading-tight">
        {module.title}
      </h3>

      {/* Description */}
      <p className="text-slate-500 text-sm font-roboto leading-relaxed">
        {module.description}
      </p>
      
    </div>
  ))}
</div>

      </div>
    </section>
  );
}