import ProductHero from "@/app/components/sections/product/ProductHero";
import ProductShowcase from "@/app/components/sections/product/ProductShowcase";

async function getProductData() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
        title: "Water flow meter",
        description: "Non-intrusive ultrasonic flow measurement device for precise liquid flow monitoring in industrial applications. Advanced transit-time technology with external sensors.",
        features: ["Smart Alerts", "Real-Time Monitoring", "IoT Enabled"],
        
        showcase: {
            probe: {
                title: "Product Overview",
                description: "The TUF-2000 Series Ultrasonic Flow Meter measures liquid flow using advanced transit-time ultrasonic technology. External sensors are mounted on the pipe exterior, providing accurate flow measurement without system intrusion.",
                features: [
                    "Non-Intrusive Measurement (Clamp-on sensors eliminate pipe cutting)", 
                    "High Accuracy (±0.5% to ±1% measurement precision)", 
                    "Easy plug-and-play installation",
                    "Real-Time Monitoring (Continuous flow data and diagnostics)",
                    "Industrial Reliability (Rugged design for harsh environments)",
                ],
                images: [
                    "/products-imgs/water-flow-meter/img-1.png", 
                    "/products-imgs/water-flow-meter/img-2.png", 
                    "/products-imgs/water-flow-meter/img-3.png", 
                ]
            },
            measurement: {
                  "title": "Precision Flow Measurement Technology",
                  "description": "Advanced ultrasonic transit-time measurement with real-time data processing and visualization",
                  "diagramCaption": "Ultrasonic signal transmitted through pipe wall and fluid",
                  "primaryMetrics": [
                    {
                      "label": "Flow Rate",
                      "value": "142.5m³/h",
                      "icon": "gauge",
                      "color": "text-[#1C9CBD] border-[#1C9CBD]",
                      "bgColor": "bg-[#1C9CBD]/10"
                    },
                    {
                      "label": "Velocity",
                      "value": "2.45 m/s",
                      "icon": "trending-up",
                      "color": "text-[#3F6E90] border-[#3F6E90]",
                      "bgColor": "bg-[#3F6E90]/10"
                    },
                    {
                      "label": "Total Flow",
                      "value": "8,567 m³",
                      "icon": "bar-chart",
                      "color": "text-[#9E4EBD] border-[#9E4EBD]",
                      "bgColor": "bg-[#9E4EBD]/10"
                    },
                    {
                      "label": "Temperature",
                      "value": "23.8 °C",
                      "icon": "thermometer",
                      "color": "text-[#FF4747] border-[#FF4747]",
                      "bgColor": "bg-[#FF4747]/10"
                    }
                  ],
                  "systemStatus": [
                    {
                      "label": "Signal Quality",
                      "value": "92%",
                      "icon": "activity",
                      "isProgress": true
                    },
                    {
                      "label": "Data Rate",
                      "value": "10 HZ",
                      "icon": "radio",
                      "isProgress": false
                    },
                    {
                      "label": "Pipe Diameter",
                      "value": "DN100",
                      "icon": "settings",
                      "isProgress": false
                    },
                    {
                      "label": "System Status",
                      "value": "Optimal",
                      "icon": "check-circle",
                      "isProgress": false
                    }
                  ]
              },
            functionalities: {
                title: "Applications",
                items: [
                    { title: "Water Management", desc: "Municipal water distribution, wastewater treatment, irrigation systems, and water conservation monitoring", icon: "server" },
                    { title: "Industrial Systems", desc: "Process cooling water, chemical processing, food & beverage production, pharmaceutical manufacturing", icon: "Industry" },
                    { title: "HVAC Systems", desc: "Chilled water systems, heating loops, district heating/cooling, energy measurement and optimization", icon: "wind" },
                    { title: "Energy Monitoring", desc: "Thermal energy metering, utility billing, sub-metering, energy efficiency tracking and reporting", icon: "zap" },
                    { title: "Smart Buildings", desc: "Building automation systems, water consumption tracking, LEED certification compliance", icon: "building" },
                    { title: "Infrastructure Monitoring", desc: "Pipeline monitoring, leak detection, pump efficiency analysis, predictive maintenance programs", icon: "database" },
                ]
            },
            dashboard: {
                title: "Sama-IoT Dashboard",
                description: "Real-time visualization of all electrical parameters with intuitive controls and insights",
                image: "/products-imgs/water-flow-meter/dashboard-img.png"
            },
            specs: {
                title: "Technical Specifications",
                rows: [
                    { label: "Measurement Technology", value: "Transit-time ultrasonic correlation method" },
                    { label: "Pipe Size Range", value: 'DN15mm to DN6000mm (0.5org" to 236")' },
                    { label: "Accuracy", value: "±0.5% to ±1% of reading (depending on configuration)" },
                    { label: "Repeatability", value: "±0.2% of reading" },
                    { label: "Temperature Range", value: "Liquid: -40°C to +160°C / Ambient: -20°C to +60°C" },
                    { label: "Supported Pipe Materials", value: "Steel, stainless steel, cast iron, copper, PVC, aluminum, fiberglass" },
                    { label: "Output Signals", value: "4-20mA, OCT (pulse/frequency), relay outputs" },
                    { label: "Communication Interfaces", value: "RS-485, Modbus RTU, HART (optional)" },
                    { label: "Power Supply", value: "AC 90-260V or DC 8-36V, built-in rechargeable battery option" },
                    { label: "Display Type", value: "2x20 character backlit LCD with keypad interface" },
                    { label: "Protection Rating", value: "IP67 (converter) / IP68 (transducers)" },
                    { label: "Data Logging", value: "Up to 5000 data points, configurable intervals" }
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