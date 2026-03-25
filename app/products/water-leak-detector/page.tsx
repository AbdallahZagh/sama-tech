import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "Water Leak Detector",
        description: "Advanced leakage detection system designed for server rooms, data centers, and critical infrastructure to prevent water damage and costly downtime.",
        features: ["Smart Alerts", "Real-Time Monitoring", "IoT Enabled"],
        
        showcase: {
            probe: {
                title: "Product Overview",
                description: "The HSM-WT11 Water Leak Detection Controller is a sophisticated monitoring device designed to protect critical infrastructure from water damage. The system continuously monitors connected sensing cables or probes for the presence of conductive liquids.",
                features: [
                    "Continuous real-time monitoring", 
                    "Instant audible and visual alarms", 
                    "Remote monitoring via RS485/Modbus RTU",
                ],
                images: [
                    "/products-imgs/water-leak-detector/img-1.png", 
                    "/products-imgs/water-leak-detector/img-2.png", 
                    "/products-imgs/water-leak-detector/img-3.png", 
                ]
            },
            monitoring: {
                title: "Real-Time Device Data",
                description: "Monitor critical parameters and system status through RS485 Modbus RTU communication",
                sensors: [
                    { label: "Alarm Status", range: "Normal", icon: "clock", color: "text-[#1C9CBD] border-[#1C9CBD]", bgColor: "bg-[#1C9CBD]/10" },
                    { label: "Analog Detection Value", range: "0.45 v", icon: "gauge", color: "text-[#2AE29C] border-[#2AE29C]", bgColor: "bg-[#2AE29C]/10" },
                    { label: "Sensitivity Value", range: "75%", icon: "bar-chart", color: "text-[#87A9B2] border-[#87A9B2]", bgColor: "bg-[#87A9B2]/10" },
                    { label: "Device Address", range: "Low", icon: "pin", color: "text-[#FFAE4B] border-[#FFAE4B]", bgColor: "bg-[#FFAE4B]/10" },
                    { label: "Baud Rate", range: "9600 bps", icon: "radio", color: "text-[#194496] border-[#194496]", bgColor: "bg-[#194496]/10" },
                    { label: "Temperature", range: "0.96", icon: "thermometer", color: "text-[#9E4EBD] border-[#9E4EBD]", bgColor: "bg-[#9E4EBD]/10" }
                ]
            },
            functionalities: {
                title: "Advanced Capabilities",
                items: [
                    { title: "Real-Time Leak Detection", desc: "Continuous monitoring with instant response to liquid presence .", icon: "activity" },
                    { title: "Audible and Visual Alarm", desc: "Dual alarm system ensures immediate notification of leaks", icon: "bell" },
                    { title: "RS485 Communication", desc: "Modbus RTU protocol for seamless system integration", icon: "radio" },
                    { title: "Industrial-Grade Components", desc: "Built for reliability in demanding environments", icon: "layers" },
                    { title: "API Integration", desc: "Restful API access to integrate sensor data with your existing BMS or HVAC systems.", icon: "code" },
                    { title: "Mobile App", desc: "Monitor your facilities on the go with our native Android and iOS applications.", icon: "phone" }
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                description: "Real-time visualization of all electrical parameters with intuitive controls and insights",
                image: "/products-imgs/water-leak-detector/dashboard-img.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Model", value: "HSM-WT11" },
                    { label: "Power Supply", value: "9–30V DC" },
                    { label: "Communication Interface", value: "RS485 (Modbus RTU)" },
                    { label: "Detection Method", value: "Sensing cable or probe" },
                    { label: "Maximum Cable Length", value: "1500m" },
                    { label: "Alarm Type", value: "Audible + Visual" },
                    { label: "Operating Temperature", value: "-10°C to +60°C" },
                    { label: "Operating Humidity", value: "10% to 90% RH (non-condensing)" },
                    { label: "Installation Method", value: "35mm DIN Rail" },
                    { label: "Protection Rating", value: "IP20" },
                    { label: "Dimensions", value: "90mm × 70mm × 58mm" },
                    { label: "Certifications", value: "CE, RoHS" }
                ]
            },
            whyChoose: {
                title: "Why Choose Water Leak Detector?",
                items: [
                    { title: "High Reliability", desc: "Industrial-grade sensing cables ensure zero false alarms and rapid detection.", icon: "shield" },
                    { title: "Easy Installation", desc: "Plug-and-play setup with flexible mounting options for any facility.", icon: "sliders" },
                    { title: "Cloud Analytics", desc: "Powerful insights and remote monitoring through secure cloud infrastructure.", icon: "cloudLightning" },
                    { title: "24/7 Support", desc: "Dedicated technical team ready to assist with deployment and integration.", icon: "headset" }
                ]
            }
        }
    };
}
      
export default async function WaterLeakDetectorPage() {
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