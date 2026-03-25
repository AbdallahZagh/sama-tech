import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "Smart Water Level",
        description: "Sama-Tank Insight provides high-precision IoT monitoring for industrial and residential water management. Achieve a sustainable future with real-time data at your fingertips.",
        features: ["Smart Alerts", "Real-Time Monitoring", "IoT Enabled"],
        
        showcase: {
            probe: {
                title: "Advanced Tank Sensor Capability",
                description: "Our sensors are engineered for precision and durability in any environment.",
                features: [
                    "High precision (±1mm accuracy)", 
                    "All tank types (Plastic, Steel, Concrete)", 
                    "Easy plug-and-play installation", 
                    "Industrial IP68-rated durability",
                    "Wireless LoRaWAN & WiFi connectivity"
                ],
                images: [
                    "/products-imgs/smart-water-level/img-1.png", 
                    "/products-imgs/smart-water-level/img-2.png", 
                    "/products-imgs/smart-water-level/img-3.png", 
                    "/products-imgs/smart-water-level/img-4.png"
                ]
            },
            monitoring: {
                title: "Intelligent Water Level Monitoring",
                description: "Accurate data visualization in real time for effortless management.",
                sensors: [
                    { label: "Water Level", range: "82%", icon: "droplet", color: "text-[#1C9CBD] border-[#1C9CBD]", bgColor: "bg-[#1C9CBD]/10" },
                    { label: "Total Volume", range: "4,200 L", icon: "database", color: "text-[#2AE29C] border-[#2AE29C]", bgColor: "bg-[#2AE29C]/10" },
                    { label: "Tank Height", range: "2.5 m", icon: "separator-horizontal", color: "text-[#87A9B2] border-[#87A9B2]", bgColor: "bg-[#87A9B2]/10" },
                    { label: "Refill Status", range: "Normal", icon: "rotate-cw", color: "text-[#681AB0] border-[#681AB0]", bgColor: "bg-[#681AB0]/10" },
                    { label: "Consumption", range: "Low", icon: "trending-down", color: "text-[#FFAE4B] border-[#FFAE4B]", bgColor: "bg-[#FFAE4B]/10" },
                    { label: "Leakage", range: "None", icon: "alert", color: "text-[#FF4747] border-[#FF4747]", bgColor: "bg-[#FF4747]/10" },
                    { label: "Temperature", range: "0.96", icon: "thermometer", color: "text-[#9E4EBD] border-[#9E4EBD]", bgColor: "bg-[#9E4EBD]/10" },
                    { label: "Sensor Battery", range: "94%", icon: "battery", color: "text-[#4ADE80] border-[#4ADE80]", bgColor: "bg-[#4ADE80]/10" }
                ]
            },
            functionalities: {
                title: "Smart Functionalities",
                items: [
                    { title: "Real-time Alerts", desc: "Instant notifications via SMS, email, or app when thresholds are breached.", icon: "bell" },
                    { title: "Historical Data Logging", desc: "Securely store and export historical usage data for long-term sustainability analysis.", icon: "database" },
                    { title: "Refill Scheduling", desc: "Predictive algorithms suggest the best times to refill based on consumption trends.", icon: "cloud" },
                    { title: "Multi-Device Monitoring", desc: "Manage and monitor multiple power meters from a single dashboard.", icon: "layers" },
                    { title: "API Integration", desc: "RESTful API for seamless integration with existing systems.", icon: "code" },
                    { title: "Mobile App", desc: "Monitor on the go with our native Android and iOS apps.", icon: "smartphone" }
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                description: "Real-time visualization of all tank parameters with intuitive controls and insights.",
                image: "/products-imgs/smart-water-level/dashboard-img.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Measurement Range", value: "0.5m - 15m" },
                    { label: "Accuracy", value: "±1% Full Scale" },
                    { label: "Connectivity", value: "WiFi / LoRa / NB-IoT" },
                    { label: "Platform", value: "Web Dashboard & Mobile App" },
                    { label: "Alert Delivery", value: "Push, Email, SMS" },
                    { label: "Data Export", value: "CSV, JSON, REST API" }
                ]
            },
            whyChoose: {
                title: "Why Choose Tank Level Monitoring?",
                items: [
                    { title: "Industrial Accuracy", desc: "High precision sensors for reliable measurement in harsh conditions.", icon: "shield" },
                    { title: "Easy Installation", desc: "Plug-and-play setup with flexible mounting options.", icon: "sliders" },
                    { title: "Cloud Analytics", desc: "Powerful insights powered by AI to predict trends.", icon: "cloudLightning" },
                    { title: "24/7 Support", desc: "Dedicated technical team ready to assist with deployment.", icon: "headset" }
                ]
            }
        }
    };
}
      
export default async function TankLevelMonitoringPage() {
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