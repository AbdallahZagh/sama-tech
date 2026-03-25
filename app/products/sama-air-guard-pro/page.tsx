
import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "Sama-Air Guard Pro",
        description: "Professional-grade indoor air quality and multi-gas monitoring for smart buildings, hospitals, and industrial environments.",
        features: ["99.9% Accuracy", "Real-Time Monitoring", "ISO Certified"],
        
        showcase: {
            probe: {
                title: "External Probe Capability",
                description: "Extend your monitoring reach with our precision external probe. Perfect for monitoring inside ducts, freezers, or hard-to-reach areas while keeping the main unit accessible.",
                features: ["2-meter flexible cable", "Waterproof sensor tip", "High-precision temperature & humidity", "Plug-and-play connection"],
                images: ["/products-imgs/sama-air-guard-pro/img-1.png", "/products-imgs/sama-air-guard-pro/img-2.png", "/products-imgs/sama-air-guard-pro/img-3.png"]
            },
            monitoring: {
                title: "Precision Monitoring",
                description: "Comprehensive environmental sensing capabilities with industrial-grade accuracy.",
                sensors: [
                    { label: "CO2", range: "400 - 5000 ppm", icon: "wind", color: "text-[#22D3EE] border-[#22D3EE]", bgColor: "bg-[#22D3EE1A]" },
                    { label: "PM2.5", range: "0 - 1000 μg/m³", icon: "cloud", color: "text-[#C084FC] border-[#C084FC]", bgColor: "bg-[#C084FC1A]" },
                    { label: "TVOC", range: "0 - 60000 ppb", icon: "activity", color: "text-[#34D399] border-[#34D399]", bgColor: "bg-[#34D3991A]" },
                    { label: "HCHO", range: "0 - 5000 ppb", icon: "flame", color: "text-[#FB7185] border-[#FB7185]", bgColor: "bg-[#FB71851A]" },
                    { label: "Temperature", range: "-40 - 125°C", icon: "thermometer", color: "text-[#FB7185] border-[#FB7185]", bgColor: "bg-[#FB71851A]" },
                    { label: "Humidity", range: "0 - 100% RH", icon: "droplet", color: "text-[#38BDF8] border-[#38BDF8]", bgColor: "bg-[#38BDF81A]" },
                    { label: "O3", range: "0 - 10 ppm", icon: "zap", color: "text-[#FACC15]", bgColor: "bg-[#FACC151A]" }
                ]
            },
            rating: {
                title: "Intelligent Energy Analysis System",
                description: "The device analyzes power consumption patterns to provide insights into energy usage efficiency, helping you optimize operations and reduce costs.",
                paragraph: "The Sama-AirGuard Pro uses advanced sensor fusion to calculate an aggregate Air Quality Index (AQI) in real-time. Visual indicators on the device and dashboard allow for immediate assessment of environmental safety.",
                score: 32,
                levels: [
                    { label: "🌿 Fresh & Comfortable", description: "Optimal air quality detected. Environment is healthy.", textColor: "text-[#0AF0A4]", color: "bg-[#0AF0A4] shadow-[#0AF0A4]", bgColor: "bg-[#0AF0A4]/5 border border-[#0AF0A4]" },
                    { label: "🙂 Comfortable", description: "Good conditions. No immediate action required.", textColor: "text-[#10B981]", color: "bg-[#10B981] shadow-[#10B981]", bgColor: "bg-[#10B981]/5 border border-[#10B981]" },
                    { label: "😐 Moderate", description: "Air quality is acceptable for most inhabitants.", textColor: "text-[#EAB308]", color: "bg-[#EAB308] shadow-[#EAB308]", bgColor: "bg-[#EAB308]/5 border border-[#EAB308]" },
                    { label: "⚠️ Needs Ventilation", description: "Consider opening windows or increasing air flow.", textColor: "text-[#F97316]", color: "bg-[#F97316] shadow-[#F97316]", bgColor: "bg-[#F97316]/5 border border-[#F97316]" },
                    { label: "🚨 Unhealthy", description: "Poor air quality. Immediate action recommended.", textColor: "text-[#EF4444]", color: "bg-[#EF4444] shadow-[#EF4444]", bgColor: "bg-[#EF4444]/5 border border-[#EF4444]" }
                ]
            },
            functionalities: {
                title: "Smart Functionalities",
                items: [
                    { title: "Real-Time Alerts", desc: "Instant notifications via SMS, email, or app when thresholds are breached.", icon: "bell" },
                    { title: "Data Logging", desc: "Secure cloud storage with historical data access for compliance reporting.", icon: "database" },
                    { title: "Scheduled Reports", desc: "Automated PDF reports delivered to your inbox daily, weekly, or monthly.", icon: "calendar" },
                    { title: "Remote Monitoring", desc: "Manage hundreds of devices across different floors and buildings from one view.", icon: "layers" },
                    { title: "API Integration", desc: "Restful API access to integrate sensor data with your existing BMS or HVAC systems.", icon: "code" },
                    { title: "Mobile App", desc: "Monitor on the go with our native Android applications and iOS.", icon: "phone" }
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                description: "Seamless integration with our powerful cloud platform for centralized management.",
                image: "/products-imgs/sama-air-guard-pro/dashboard-img.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Device Type", value: "Multi-Gas & Indoor Air Quality Monitoring Station" },
                    { label: "Power Supply", value: "Internal 5V DC" },
                    { label: "Internal Interface", value: "UART + conversion to Sama-IoT protocols" },
                    { label: "Connectivity", value: "MQTT / HTTP via Gateway, WiFi" },
                    { label: "Operation Mode", value: "Continuous 24/7" },
                    { label: "Mounting", value: "Wall or Ceiling" },
                    { label: "Commissioning", value: "Plug & Play – Ready instantly" },
                    { label: "Design Life", value: "Long-term indoor industrial operat" }
                ]
            },
            whyChoose: {
                title: "Why Choose Sama-Air Guard?",
                items: [
                    { title: "Industrial Accuracy", desc: "Calibrated sensors ensure data integrity for critical decision making.", icon: "shield" },
                    { title: "Easy Installation", desc: "Plug-and-play setup with flexible mounting options for any wall or ceiling.", icon: "sliders" },
                    { title: "Cloud Analytics", desc: "Powerful insights powered by AI to predict trends and optimize HVAC.", icon: "cloudLightning" },
                    { title: "24/7 Support", desc: "Dedicated technical team ready to assist with deployment and integration.", icon: "headset" }

                ]
            }
        }
    };
}
      
export default async function samaAirGuardProPage() {
    const product = await getProductData();

    return (
        <main className="bg-[#EFF4FF] min-h-screen pb-24"> 
            <ProductHero 
                title={product.title}
                description={product.description}
                features={product.features} 
            />
            <ProductShowcase data={product.showcase} />

        </main>
    );
}