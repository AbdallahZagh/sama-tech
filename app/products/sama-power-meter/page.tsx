
import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "Sama-Power Meter",
        description: "Sama-Power Meter is an advanced electrical monitoring solution designed to measure, analyze, and optimize power consumption in real time. It integrates seamlessly with IoT dashboards for smart energy management.",
        features: ["IoT Cloud Integration", "Real-Time Monitoring", "High Measurement Accuracy"],
        
        showcase: {
            probe: {
                title: "Advanced Electrical Measurement",
                // Note: Kept the description from the image design, even though it references a probe
                description: "Extend your monitoring reach with our precision external probe. Perfect for monitoring inside ducts, freezers, or hard-to-reach areas while keeping the main unit accessible.",
                features: [
                    "Real-time Voltage Monitoring", 
                    "Current Measurement", 
                    "Active / Reactive Power", 
                    "Energy Consumption Tracking"
                ],
                images: [
                    "/products-imgs/sama-power-meter/img-1.png", 
                    "/products-imgs/sama-power-meter/img-2.png", 
                    "/products-imgs/sama-power-meter/img-3.png", 
                    "/products-imgs/sama-power-meter/img-4.png"
                ]
            },
            monitoring: {
                title: "Real-Time Electrical Data",
                description: "Monitor all critical electrical parameters with precision instrumentation-grade accuracy.",
                sensors: [
                    { label: "Voltage", range: "230.4 V", icon: "zap", color: "text-[#FACC15] border-[#FACC15]", bgColor: "bg-[#FACC151A]" },
                    { label: "Current", range: "12.8 A", icon: "activity", color: "text-[#38BDF8] border-[#38BDF8]", bgColor: "bg-[#38BDF81A]" },
                    { label: "Active Power", range: "2.95 kW", icon: "power", color: "text-[#94A3B8] border-[#94A3B8]", bgColor: "bg-[#F1F5F9]" },
                    { label: "Reactive Power", range: "0.86 kVAR", icon: "refresh-cw", color: "text-[#C084FC] border-[#C084FC]", bgColor: "bg-[#C084FC1A]" },
                    { label: "Apparent Power", range: "3.07 kVA", icon: "plug", color: "text-[#34D399] border-[#34D399]", bgColor: "bg-[#34D3991A]" },
                    { label: "Energy Consumption", range: "1.847 kWh", icon: "bar-chart", color: "text-[#FB923C] border-[#FB923C]", bgColor: "bg-[#FB923C1A]" },
                    { label: "Power Factor", range: "0.96", icon: "arrow-up-down", color: "text-[#A78BFA] border-[#A78BFA]", bgColor: "bg-[#A78BFA1A]" },
                    { label: "Frequency", range: "50.02 Hz", icon: "activity", color: "text-[#FB7185] border-[#FB7185]", bgColor: "bg-[#FB71851A]" }
                ]
            },
            functionalities: {
                title: "Smart Functionalities",
                items: [
                    { title: "Real-time Alerts", desc: "Instant notifications via SMS, email, or app when thresholds are breached.", icon: "bell" },
                    { title: "Historical Data Logging", desc: "Store and analyze years of power consumption data for trend analysis.", icon: "database" },
                    { title: "Cloud Dashboard Integration", desc: "Access your data anywhere with secure cloud-based monitoring platform.", icon: "cloud" },
                    { title: "Multi-Device Monitoring", desc: "Manage and monitor multiple power meters from a single dashboard.", icon: "layers" },
                    { title: "API Integration", desc: "RESTful API for seamless integration with existing enterprise systems.", icon: "code" },
                    { title: "Mobile App", desc: "Monitor on the go with our native Android applications and iOS.", icon: "smartphone" }
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                description: "Real-time visualization of all electrical parameters with intuitive controls and insights",
                image: "/products-imgs/sama-power-meter/dashboard-img.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Device Type", value: "Sama-Power Meter" },
                    { label: "Measurement Type", value: "Electrical Monitoring" },
                    { label: "Measured Parameters", value: "Voltage, Current, Power, Energy, Frequency" },
                    { label: "Accuracy Class", value: "MQTT / HTTP via Gateway, WIFI" },
                    { label: "Voltage Range", value: "0-500V AC" },
                    { label: "Current Range", value: "0-100A" },
                    { label: "Communication", value: "WiFi, Ethernet, RS485 (Modbus)" },
                    { label: "Power Supply", value: "85-265V AC, 50/60Hz" },
                    { label: "Mounting Type", value: "DIN Rail (35mm)" },
                    { label: "Operating Temperature", value: "-25°C to +70°C" },
                    { label: "Protection Class", value: "IP51" },
                    { label: "Display", value: '2.8" LCD with backlight' },
                    { label: "Certification", value: "CE, RoHS, UL" }
                ]
            },
            whyChoose: {
                title: "Why Choose Sama-Power Meter?",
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
      
export default async function samaPowerMeterPage() {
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