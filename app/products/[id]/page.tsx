import CTA from "@/app/components/layout/CTA";
import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData(id: string) {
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
                images: ["/nav-imgs/power-metter.png", "/nav-imgs/power-metter.png", "/nav-imgs/power-metter.png", "/nav-imgs/power-metter.png", "/nav-imgs/power-metter.png", "/nav-imgs/power-metter.png"]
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
                title: "Smart Rating System",
                description: "Instant visual feedback on air quality with our standardized AQI rating system.",
                score: 32,
                levels: [
                    { label: "Good", description: "The air quality is good.", range: "0 - 50 AQI", color: "text-[#34D399]", bgColor: "bg-[#10B981] shadow-[#10B981]" },
                    { label: "Moderate", description: "The air quality is moderate.", range: "51 - 100 AQI", color: "text-[#EAB308]", bgColor: "bg-[#EAB308] shadow-[#EAB308]" },
                    { label: "Unhealthy", description: "The air quality is unhealthy.", range: "101 - 150 AQI", color: "text-[#F97316]", bgColor: "bg-[#F97316] shadow-[#F97316]" },
                    { label: "Hazardous", description: "The air quality is hazardous.", range: "> 150 AQI", color: "text-[#EF4444]", bgColor: "bg-[#EF4444] shadow-[#EF4444]" }
                ]
            },
            functionalities: {
                title: "Smart Functionalities",
                items: [
                    { title: "Real-Time Alerts", desc: "Instant notifications via SMS, email, or app when thresholds are breached.", icon: "bell" },
                    { title: "Data Logging", desc: "Secure cloud storage with 2-year history.", icon: "database" },
                    { title: "Scheduled Reports", desc: "Automated PDF reports daily or weekly.", icon: "calendar" },
                    { title: "Remote Monitoring", desc: "Access data from anywhere.", icon: "layers" },
                    { title: "API Integration", desc: "Seamless REST API integration.", icon: "code" },
                    { title: "Multi-User Access", desc: "Role-based access control.", icon: "phone" }
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                image: "/home-imgs/iot-platform.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Solution", value: "Indoor Air Quality Monitoring" },
                    { label: "Product Name", value: "Sama-Air Guard Pro" },
                    { label: "Connectivity", value: "Wi-Fi (2.4GHz) / LoRaWAN / NB-IoT" },
                    { label: "Power Source", value: "5V DC Adapter / Optional Battery" },
                    { label: "Application", value: "Smart Buildings, Hospitals, Industrial" },
                    { label: "Sensor Tech", value: "Laser Scattering, NDIR, Electrochemical" },
                    { label: "Coverage", value: "Up to 1000 sq ft" }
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
      
export default async function ProductPage({ params }: { params: { id: string } }) {
    const product = await getProductData(params.id);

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