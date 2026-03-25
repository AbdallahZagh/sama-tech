import GasHeader from "@/app/components/sections/gas-detector/GasHero";
import GasShowcase from "@/app/components/sections/gas-detector/GasShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "ES10B Fixed Gas Detector",
        description: "Professional-grade industrial gas detection for laboratories, oil & gas facilities, and hazardous environments. Reliable multi-gas monitoring with precision you can trust.",
        
        showcase: {
            probe: {
                title: "ES10B Fixed Gas Detector",
                description: "The ES10B Fixed Gas Detector is an advanced industrial gas monitoring device designed for continuous detection of combustible gases, toxic gases, and VOC compounds. The device integrates smart sensor technology with modular architecture to ensure high accuracy, reliability, and easy maintenance in critical environments.", 
                image: "/products-imgs/gas-detector/img-1.png"
            },
            monitoring: {
                title: "Key Features",
                description: "Advanced capabilities for comprehensive gas detection.",
                sensors: [
                    { label: "Smart Modular Sensor Design", range: "Easily replaceable sensor modules for different gas detection needs", icon: "grid", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" },
                    { label: "Multi-Point Calibration with Temperature Compensation", range: "Ensures accurate readings across varying environmental conditions", icon: "thermometer", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" },
                    { label: "Real-Time LCD Display", range: "Clear, backlit display showing current gas levels and system status", icon: "laptop", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" },
                    { label: "Industrial Protection IP66", range: "Dust-tight and water-resistant for harsh industrial environments", icon: "check-circle", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" },
                    { label: "Triple Alarm Indication System", range: "Visual alarm system with color-coded status indicators", icon: "bell", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" },
                    { label: "Remote Infrared Control", range: "Convenient wireless configuration and maintenance capabilities", icon: "radio", color: "text-[#06B6D4]", bgColor: "bg-[#06B6D41A]" }                ]
            },
            alarms: [
                {
                  label: "Normal",
                  description: "System operating normally",
                  circleStyles: "bg-white border border-[#1C9CBD] shadow-[0_0_5px_#1C9CBD]",
                },
                {
                  label: "Device Fault",
                  description: "Maintenance required",
                  circleStyles: "bg-[#FF963A] border border-[#1C9CBD] shadow-[0_0_5px_#1C9CBD]",
                },
                {
                  label: "Gas Alarm",
                  description: "Gas detected above threshold",
                  circleStyles: "bg-[#FF3A3A] border border-[#1C9CBD] shadow-[0_0_5px_#1C9CBD]",
                }
              ],

            // --- NEW EXTRACTED DATA SECTIONS ---
            gasesDetected: {
                tag: "Comprehensive Monitoring Solutions",
                title: "Gases Detected by ES10B",
                items: [
                    { title: "Catalytic Combustion Sensor", desc: "For combustible gas detection", icon: "flame" },
                    { title: "Electrochemical Sensor", desc: "Toxic gas monitoring", icon: "droplet" },
                    { title: "Photoionization (PID)", desc: "VOC compound detection", icon: "dashed-square" },
                    { title: "Thermal Conductivity Sensor", desc: "High-concentration gas detection", icon: "waves" }
                ]
            },
            gasCapabilities: {
                tag: "Versatile GAS Detection Technology",
                title: "Technical Gas Detection Capabilities",
                tabsContent: [
        {
                tabName: "Combustible Gases Detection",
                subtitle: "Explosive limit ranges for common combustible gases",
                themeColor: "bg-[#3456BA]",
                headers: ["Gas Name", "Chemical Formula", "Lower Explosion Limit", "Upper Explosion Limit"],
                data: [
                ["Methane", "CH4", "5.0%", "15.0%"],
                ["Propane", "C3H8", "2.1%", "9.5%"],
                ["Butane", "C4H10", "1.8%", "8.4%"],
                ["Hydrogen", "H2", "4.0%", "75.0%"],
                ["Benzene", "C6H6", "1.2%", "7.8%"],
                ["Toluene", "C7H8", "1.1%", "7.1%"],
                ["Acetone", "(CH3)2CO", "2.5%", "12.8%"],
                ["Hexane", "C6H14", "1.1%", "7.5%"],
                ["Pentane", "C5H12", "1.4%", "7.8%"]
            ]
        },
        {
                tabName: "Toxic Gases Measurement",
                subtitle: "Measurement ranges for hazardous toxic gases",
                themeColor: "bg-[#5B5A5C]",
                headers: ["Gas Name", "Chemical Formula", "Measurement Range"],
                data: [
                ["Hydrogen Sulfide", "H2S", "0-100 ppm"],
                ["Carbon Monoxide", "CO", "0-1000 ppm"],
                ["Ammonia", "NH3", "0-100 ppm"],
                ["Chlorine", "Cl2", "0-20 ppm"],
                ["Hydrogen Chloride", "HCl", "0-30 ppm"],
                ["Hydrogen Cyanide", "HCN", "0-30 ppm"],
                ["Nitrogen Dioxide", "NO2", "0-20 ppm"],
                ["Sulfur Dioxide", "SO2", "0-20 ppm"],
                ["Ozone", "O3", "0-1 ppm"],
                ["Oxygen", "O2", "0-30% Vol"]
            ]
        },
        {
                tabName: "VOC Gas Measurement",
                subtitle: "Volatile Organic Compound detection ranges",
                themeColor: "bg-[#F5A623]",
                headers: ["VOC Gas", "Detection Range (ppm)"],
                data: [
                ["Benzene", "0-100 ppm"],
                ["Toluene", "0-100 ppm"],
                ["Ethyl Benzene", "0-100 ppm"],
                ["Xylene", "0-100 ppm"],
                ["Cyclohexanone", "0-50 ppm"],
                ["Aniline", "0-50 ppm"]
            ]
        }
    ]
},
            advancedSpecs: {
                tag: "Comprehensive Monitoring Solutions",
    title: "Technical Specifications",
    cards: [
        { 
            label: "Accuracy", 
            value: "±3% F.S", 
            icon: "gauge", 
            iconColor: "text-[#196E8B] border-[#196E8B]", 
            iconBg: "bg-[#196E8B]/10" 
        },
        { 
            label: "Response Time", 
            value: "T90 < 30 seconds", 
            icon: "clock", 
            iconColor: "text-[#7979FF] border-[#7979FF]", 
            iconBg: "bg-[#7979FF]/10" 
        },
        { 
            label: "Power Supply", 
            value: "24V DC (10~30V range)", 
            icon: "zap", 
            iconColor: "text-[#FACC15] border-[#FACC15]", 
            iconBg: "bg-[#FACC15]/10" 
        },
        { 
            label: "Power Consumption", 
            value: "<1.5W toxic / <2.5W combustible", 
            icon: "radio", 
            iconColor: "text-[#7EA68C] border-[#7EA68C]", 
            iconBg: "bg-[#7EA68C]/10" 
        }
    ],
    outputTitle: "Output Options",
    outputs: [
        { 
            title: "4-20 mA Analog", 
            desc: "Standard analog current loop output" 
        },
        { 
            title: "RS485 Communication", 
            desc: "Digital communication protocol for remote monitoring" 
        },
        { 
            title: "Dual Relay Output", 
            desc: "Two independent relay contacts for alarm signaling" 
        }
    ],
    disclaimer: "Technical specifications and readings may vary based on the product model number."
},
industryApplications: {
    tag: "Comprehensive Monitoring Solutions",
    title: "Industry Applications",
    subtitle: "Critical gas monitoring across diverse industrial sectors",
    items: [
        {
            id: "agri",
            title: "Agricultural Labs",
            badge: "AGRICULTURE",
            icon: "leaf",
            colorTheme: "green",
            description: "Monitors greenhouse gas levels, storage facility atmospheres, and pesticide vapors. Detects ammonia from fertilizers and CO2 build-up in enclosed grow spaces to protect crops and workers.",
            tags: ["NH3 Ammonia", "CO2", "H2S", "CH4 Methane", "VOCs"],
            image: "/products-imgs/gas-detector/img-3.png"
        },
        {
            id: "medical",
            title: "Medical Laboratories",
            badge: "HEALTHCARE",
            icon: "cross",
            colorTheme: "blue",
            description: "Ensures safe O2 levels in operating rooms and lab environments. Detects anesthetic gas leaks, sterilization agents, and hazardous chemical vapors in pathology and research facilities.",
            tags: ["O2 Oxygen", "N2O Nitrous Oxide", "C2H4O Ethylene Oxide", "H2O2", "Cl2 Chlorine"],
            image: "/products-imgs/gas-detector/img-3.png"
        },
        {
                id: "edu",
            title: "University & School Labs",
            badge: "EDUCATION",
            icon: "graduation-cap",
            colorTheme: "purple",
            description: "Protects students and researchers in chemistry and biology labs. Detects solvent vapors, combustible gases from experiments, and toxic byproducts before concentrations reach dangerous levels.",
            tags: ["CH4 Methane", "C3H8 Propane", "LEL", "VOCs", "Ammonia", "CO2"],
            image: "/products-imgs/gas-detector/img-3.png"
        },
        {
                id: "petro",
            title: "Petroleum Facilities",
            badge: "INDUSTRIAL",
            icon: "industry",
            colorTheme: "orange",
            description: "Critical early warning for refineries, pipelines, and offshore platforms. Detects flammable hydrocarbon leaks, H2S in crude oil operations, and VOC emissions for regulatory compliance.",
            tags: ["CH4 Methane", "C2H6 Ethane", "H2S", "C3H8 Propane", "LEL", "VOCs"],
            image: "/products-imgs/gas-detector/img-3.png"
        }
    ]
},
        }
    };
}
      
export default async function gasDetectorPage() {
    const product = await getProductData();

    return (
        <main className=" bg-gradient-to-b from-[#EFF4FF] from-25% via-white to-[#EFF4FF] min-h-screen pb-24"> 
            <GasHeader 
                title={product.title}
                description={product.description}
            />
            <GasShowcase data={product.showcase} />

        </main>
    );
}