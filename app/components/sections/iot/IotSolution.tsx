'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  Sprout,
  HeartPulse,
  Droplet,
  Smartphone,
  Zap,
  Wind,
  Database,
  Leaf,
  Bell,
  Globe,
  Activity,
  Play,
  Battery,
  ThermometerIcon,
  Droplets,
} from 'lucide-react';
import Link from 'next/link';

const MAIN_TABS = [
  { id: 'smart-building', label: 'Smart building', icon: <Building2 size={16} /> },
  { id: 'education', label: 'Education', icon: <GraduationCap size={16} /> },
  { id: 'agriculture', label: 'Agriculture', icon: <Sprout size={16} /> },
  { id: 'healthcare', label: 'Healthcare', icon: <HeartPulse size={16} /> },
  // { id: 'oil-gas', label: 'Oil & Gas', icon: <Droplet size={16} /> },
];

// Dynamic content for the sub-header and first section based on the active tab
type TabMetric = {
  text: string;
  icon: React.ReactNode;
};

type TabContent = {
  title: string;
  desc: string;
  metrics: TabMetric[];
  sectionTitle: string;
  image: string;
};

const TAB_CONTENT: Record<string, TabContent> = {
  'smart-building': {
    title: 'Intelligent Building Management',
    desc: 'Transform your facilities into smart, sustainable environments that optimize energy consumption, reduce operational costs, and enhance occupant comfort through real-time IoT monitoring and automation.',
    metrics: [
      {
        text: 'Up to 40% energy reduction',
        icon: <Leaf size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
      {
        text: 'Real-time consumption tracking',
        icon: <Zap size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
    ],
    sectionTitle: 'Smart Buildings Solution',
    image: '/iot-imgs/smart-building-img.png',
  },
  education: {
    title: 'Sustainable Campus Management',
    desc: 'Empower educational institutions with smart IoT solutions that create better learning environments, optimize resource usage across multiple buildings, and support sustainability initiatives.',
    metrics: [
      {
        text: 'Up to 40% energy reduction',
        icon: <Leaf size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
      {
        text: 'Real-time consumption tracking',
        icon: <Zap size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
    ],
    sectionTitle: 'Education Solution',
    image: '/iot-imgs/education-img.png', // Replace with your actual image
  },
  healthcare: {
    title: 'Smart Healthcare Solutions',
    desc: 'Create safer, more efficient healthcare environments with IoT-enabled monitoring systems that ensure optimal conditions for patients and staff while reducing energy waste and operational expenses.',
    metrics: [
      {
        text: 'Optimized climate control',
        icon: <Wind size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
      {
        text: 'Equipment efficiency monitoring',
        icon: <Activity size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
    ],
    sectionTitle: 'Healthcare Solution',
    image: '/iot-imgs/healthcare-img.png', // Replace with your actual image
  },
  agriculture: {
    title: 'Precision Agriculture Management',
    desc: 'Optimize crop yields and reduce resource waste with real-time environmental monitoring, automated irrigation control, and data-driven agricultural insights.',
    metrics: [
      {
        text: 'Optimized water usage',
        icon: <Droplet size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
      {
        text: 'Real-time soil monitoring',
        icon: <Sprout size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
      },
    ],
    sectionTitle: 'Agriculture Solution',
    image: '/iot-imgs/agriculture-img.png', // Replace with your actual image
  },
  // 'oil-gas': {
  //   title: 'Industrial Asset Monitoring',
  //   desc: 'Enhance safety and operational efficiency in oil and gas facilities with robust IoT sensors providing real-time data on pressure, temperature, and equipment health.',
  //   metrics: [
  //     {
  //       text: 'Predictive maintenance alerts',
  //       icon: <Database size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
  //     },
  //     {
  //       text: 'Hazardous environment tracking',
  //       icon: <Thermometer size={24} className="bg-[#1C9CBD]/10 p-1 rounded-xs text-[#1C9CBD]" />,
  //     },
  //   ],
  //   sectionTitle: 'Oil & Gas Solution',
  //   image: '/iot-imgs/oil-gas-img.png', // Replace with your actual image
  // },
};

// Product fit configuration for the "Where Our Products Fit" section
type ProductMetric = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

type BaseProduct = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  badge: string;
  link: string;
  image: string;
  metrics: ProductMetric[];
  sceneImage: string;
};

const PRODUCT_FIT_ITEMS: BaseProduct[] = [
  {
    id: 'sama-power-meter',
    label: 'Sama Power meter',
    title: 'Sama Power meter',
    subtitle: 'Smart Energy Monitoring & Power Analysis Device',
    badge: 'Live Monitoring',
    link: '/products/sama-power-meter',
    image: '/products-imgs/sama-power-meter/img-1.png',
    metrics: [
      {
        icon: <Zap size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
        label: 'Energy',
        value: 'kWh, kVA, PF',
      },
      {
        icon: <Wind size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
        label: 'Load profile',
        value: 'Real-time trends',
      },
      {
        icon: <Battery size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl -rotate-90 text-[#38BDF8] border border-[#38BDF8]" />,
        label: 'Data logging',
        value: 'Cloud history',
      },
    ],
    sceneImage: '/iot-imgs/smart-building-products/sama-power-meter.png',
  },
  {
    id: 'sama-water-meter',
    label: 'Sama Water meter',
    title: 'Sama-Water meter',
    subtitle: 'Smart Multi-Gas & Indoor Air Quality Monitoring Station',
    badge: 'Live Monitoring',
    link: '/products/water-flow-meter',
    image: '/products-imgs/water-flow-meter/img-1.png',
    metrics: [
      {
        icon: <Wind size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
        label: 'CO₂',
        value: '400 - 5000 ppm',
      },
      {
        icon: <ThermometerIcon size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
        label: 'Temperature',
        value: '-40 - 125°C',
      },
      {
        icon: <Droplets size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl text-[#38BDF8] border border-[#38BDF8]" />,
        label: 'Humidity',
        value: '0 - 100% RH',
      },
    ],
    sceneImage: '/iot-imgs/smart-building-img.png',
  },
  {
    id: 'water-leak-detector',
    label: 'Water leak detector',
    title: 'Water Leak Detector',
    subtitle: 'Advanced IoT-enabled device for real-time water consumption monitoring and leakage detection.',
    badge: 'Live Monitoring',
    link: '/products/water-leak-detector',
    image: '/products-imgs/water-leak-detector/img-1.png',
    metrics: [
      {
        icon: <Droplet size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
        label: 'Leak sensing',
        value: 'Point & cable',
      },
      {
        icon: <Bell size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
        label: 'Alerts',
        value: 'App, SMS, email',
      },
      {
        icon: <Globe size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl text-[#38BDF8] border border-[#38BDF8]" />,
        label: 'Integration',
        value: 'BMS & cloud',
      },
    ],
    sceneImage: '/iot-imgs/smart-building-img.png',
  },
  {
    id: 'sama-iaq-indoor',
    label: 'Sama-Air Guard Pro',
    title: 'Sama-Air Guard Pro',
    subtitle: 'Smart Multi-Gas & Indoor Air Quality Monitoring Station',
    badge: 'Live Monitoring',
    link: '/products/sama-air-guard-pro',
    image: '/products-imgs/sama-air-guard-pro/img-1.png',
    metrics: [
      {
        icon: <Wind size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
        label: 'CO₂ / TVOC',
        value: 'Air quality index',
      },
      {
        icon: <ThermometerIcon size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
        label: 'Temp',
        value: '-10 – 60°C',
      },
      {
        icon: <Droplets size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl text-[#38BDF8] border border-[#38BDF8]" />,
        label: 'Humidity',
        value: '0 – 100% RH',
      },
    ],
    sceneImage: '/iot-imgs/smart-building-img.png',
  },
  {
    id: 'water-level-sensor',
    label: 'Water level pressure sensor',
    title: 'Sama-AirGuard Pro',
    subtitle: 'Smart Multi-Gas & Indoor Air Quality Monitoring Station',
    badge: 'Live Monitoring',
    link: '/products/smart-water-level',
    image: '/products-imgs/smart-water-level/img-1.png',
    metrics: [
      {
        icon: <Wind size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
        label: 'CO₂',
        value: '400 - 5000 ppm',
      },
      {
        icon: <ThermometerIcon size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
        label: 'Temp',
        value: '-40 - 125°C',
      },
      {
        icon: <Droplets size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl text-[#38BDF8] border border-[#38BDF8]" />,
        label: 'Humidity',
        value: '0 - 100% RH',
      },
    ],
    sceneImage: '/iot-imgs/smart-building-img.png',
  },
  // {
  //   id: 'real-time-iaq',
  //   label: 'Real-time IAQ & environmental monitoring',
  //   title: 'Real-time IAQ & environmental monitoring',
  //   subtitle: 'Submersible pressure probe for level sensing',
  //   badge: 'Live Monitoring',
  //   link: '/products/real-time-iaq',
  //   image: '/nav-imgs/power-metter.png',
  //   metrics: [
  //       {
  //         icon: <Droplets size={42} className="bg-[#38BDF8]/10 p-3 rounded-2xl text-[#38BDF8] border border-[#38BDF8]" />,
  //         label: 'CO₂',
  //         value: '400 - 5000 ppm',
  //       },
  //     {
  //       icon: <ThermometerIcon size={42} className="bg-[#FB7185]/10 p-3 rounded-2xl text-[#FB7185] border border-[#FB7185]" />,
  //       label: 'Temp',
  //       value: '-40 - 125°C',
  //     },
  //     {
  //       icon: <Database size={42} className="bg-[#22D3EE]/10 p-3 rounded-2xl text-[#22D3EE] border border-[#22D3EE]" />,
  //       label: 'Accuracy',
  //       value: '0 - 100% RH',
  //     },
  //   ],
  //   sceneImage: '/iot-imgs/smart-building-img.png',
  // },
];

// Per-category scene configuration: scene image + connector lines
type ProductSceneConfig = {
  image: string;
  line1Class: string;
  line2Class: string;
};

const PRODUCT_SCENES: Record<string, Record<string, ProductSceneConfig>> = {
  'smart-building': {
    'sama-power-meter': {
      image: '/iot-imgs/smart-building-products/power-meter.png',
      line1Class: 'top-[42.2%] -left-36 w-80 rotate-54',
      line2Class: 'top-[60.5%] -left-20 w-47 rotate-5',
    },
    'sama-water-meter': {
      image: '/iot-imgs/smart-building-products/water-meter.png',
      line1Class: 'top-[32%] -left-22 w-84 rotate-25',
      line2Class: 'top-[49%] -left-20.5 w-80 -rotate-15',
    },
    'water-leak-detector': {
      image: '/iot-imgs/smart-building-products/water-leak-detector.png',
      line1Class: 'top-[30%] -left-21 w-80 rotate-14',
      line2Class: 'top-[46.5%] -left-23 w-85 -rotate-25',
    },
    'sama-iaq-indoor': {
      image: '/iot-imgs/smart-building-products/iaq-indoor-air-quality.png',
      line1Class: 'top-[28%] -left-19 w-112 rotate-5',
      line2Class: 'top-[43%] -left-22 w-118 -rotate-20',
    },
    'water-level-sensor': {
        image: '/iot-imgs/smart-building-products/water-level-sensor.png',
        line1Class: 'top-[32%] -left-21 w-64 rotate-24',
        line2Class: 'top-[46%] -left-20 w-62 -rotate-20',
    },
    'real-time-iaq': {
      image: '/iot-imgs/smart-building-products/real-time-iaq.png',
      line1Class: 'top-[26.5%] -left-20 w-114 rotate-10',
      line2Class: 'top-[46%] -left-24 w-122 -rotate-22',
    },
  },
  // Other categories can override scenes per product here if needed
  education: {
    'sama-power-meter': {
      image: '/iot-imgs/education-products/power-meter.png',
      line1Class: 'top-[25%] -left-20 w-88 rotate-6',
      line2Class: 'top-[40%] -left-24 w-96 -rotate-25',
    },
    'sama-water-meter': {
      image: '/iot-imgs/education-products/water-meter.png',
      line1Class: 'top-[48%] -left-40 w-96 rotate-55',
      line2Class: 'top-[64%] -left-22 w-60 rotate-25',
    },
    'water-leak-detector': {
      image: '/iot-imgs/education-products/water-leak-detector.png',
      line1Class: 'top-[38.5%] -left-29 w-72 rotate-45',
      line2Class: 'top-[56.5%] -left-19 w-52 -rotate-10',
    },
    'sama-iaq-indoor': {
      image: '/iot-imgs/education-products/iaq-indoor-air-quality.png',
      line1Class: 'top-[28%] -left-20 w-56 rotate-15',
      line2Class: 'top-[46%] -left-28.5 w-72 -rotate-40',
    },
    'water-level-sensor': {
        image: '/iot-imgs/education-products/water-level-sensor.png',
        line1Class: 'top-[32%] -left-21.5 w-110 rotate-15',
        line2Class: 'top-[46%] -left-20 w-107 -rotate-10',
    },
    'real-time-iaq': {
      image: '/iot-imgs/education-products/real-time-iaq.png',
      line1Class: 'top-[36%] -left-24 w-130 rotate-25',
      line2Class: 'top-[55.5%] -left-18 w-118 -rotate-5',
    },
},
  agriculture: {
    'sama-power-meter': {
      image: '/iot-imgs/agriculture-products/power-meter.png',
      line1Class: 'top-[30%] -left-20 w-76 rotate-15',
      line2Class: 'top-[45%] -left-22 w-80 -rotate-22',
    },
    'sama-water-meter': {
      image: '/iot-imgs/agriculture-products/water-meter.png',
      line1Class: 'top-[50%] -left-28 w-185 rotate-25',
      line2Class: 'top-[64.5%] -left-20 w-170 rotate-10',
    },
    'water-leak-detector': {
      image: '/iot-imgs/agriculture-products/water-leak-detector.png',
      line1Class: 'top-[42%] -left-28 w-155 rotate-28',
      line2Class: 'top-[60%] -left-19 w-137 rotate-5',
    },
    'sama-iaq-indoor': {
      image: '/iot-imgs/agriculture-products/iaq-indoor-air-quality.png',
      line1Class: 'top-[50%] -left-28 w-180 rotate-25',
      line2Class: 'top-[64.2%] -left-20 w-165 rotate-10',
    },
    'water-level-sensor': {
        image: '/iot-imgs/agriculture-products/water-level-sensor.png',
        line1Class: 'top-[32.3%] -left-19 w-108 rotate-9',
        line2Class: 'top-[46%] -left-20 w-110 -rotate-15',
    },
    'real-time-iaq': {
      image: '/iot-imgs/agriculture-products/real-time-iaq.png',
      line1Class: 'top-[34.5%] -left-20 w-150 rotate-15',
      line2Class: 'top-[50%] -left-19 w-147 -rotate-5',
    },
  },
  healthcare: {
    'sama-power-meter': {
      image: '/iot-imgs/healthcare-products/power-meter.png',
      line1Class: 'top-[38%] -left-26 w-108 rotate-30',
      line2Class: 'top-[53%] -left-18 w-92 rotate-2',
    },
    'sama-water-meter': {
      image: '/iot-imgs/healthcare-products/water-meter.png',
      line1Class: 'top-[50%] -left-36 w-84 rotate-55',
      line2Class: 'top-[65.2%] -left-20 w-52 rotate-20',
    },
    'water-leak-detector': {
      image: '/iot-imgs/healthcare-products/water-leak-detector.png',
      line1Class: 'top-[42%] -left-26 w-105 rotate-30',
      line2Class: 'top-[57%] -left-19 w-91 rotate-2',
    },
    'sama-iaq-indoor': {
      image: '/iot-imgs/healthcare-products/iaq-indoor-air-quality.png',
      line1Class: 'top-[28%] -left-20 w-56 rotate-15',
      line2Class: 'top-[46%] -left-28.5 w-72 -rotate-40',
    },
    'water-level-sensor': {
        image: '/iot-imgs/healthcare-products/water-level-sensor.png',
        line1Class: 'top-[32.3%] -left-19 w-108 rotate-9',
        line2Class: 'top-[46%] -left-20 w-110 -rotate-15',
    },
    'real-time-iaq': {
      image: '/iot-imgs/healthcare-products/real-time-iaq.png',
      line1Class: 'top-[38%] -left-24 w-125 rotate-25',
      line2Class: 'top-[55%] -left-19 w-115 -rotate-2',
    },
  },
  // 'oil-gas': {},
};

const ARCHITECTURE_STEPS = [
  { label: 'Smart Meter/ Sensor', image: '/iot-imgs/solution1.png' },
  { label: 'Local Protocol or Wireless', image: '/iot-imgs/solution2.png' },
  { label: 'Edge Gateway', image: '/iot-imgs/solution3.png' },
  { label: 'Secure Cloud', image: '/iot-imgs/solution4.png' },
  { label: 'Rules & Storage', image: '/iot-imgs/solution5.png' },
  { label: 'Web Dashboard + Mobile App', image: '/iot-imgs/solution6.png' },
];

export default function IotSolution() {
  const [activeTab, setActiveTab] = useState('smart-building');
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCT_FIT_ITEMS[0].id);
  const productTabsRef = useRef<HTMLDivElement | null>(null);
  const productTabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const stepProductFit = (delta: 1 | -1) => {
    setActiveProductId((prev) => {
      const i = PRODUCT_FIT_ITEMS.findIndex((p) => p.id === prev);
      const idx = i >= 0 ? i : 0;
      const n = PRODUCT_FIT_ITEMS.length;
      const next = (idx + delta + n) % n;
      return PRODUCT_FIT_ITEMS[next].id;
    });
  };

  // Keep the active tab visible when product changes (arrows or direct tab click)
  useEffect(() => {
    const container = productTabsRef.current;
    const el = productTabButtonRefs.current[activeProductId];
    if (!container || !el) return;

    // Horizontal-only scroll to avoid jumping the whole page on mount.
    const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
    container.scrollTo({ left: Math.max(targetLeft, 0), behavior: 'smooth' });
  }, [activeProductId]);

  const currentContent = TAB_CONTENT[activeTab];
  const activeProduct =
    PRODUCT_FIT_ITEMS.find((product) => product.id === activeProductId) ?? PRODUCT_FIT_ITEMS[0];

  // Choose scene based on active tab + product, with sensible fallback
  const sceneForTab = PRODUCT_SCENES[activeTab]?.[activeProductId];
  const activeScene: ProductSceneConfig = sceneForTab ?? {
    image: activeProduct.sceneImage,
    line1Class: 'top-[28%] -left-8 w-64 rotate-25',
    line2Class: 'top-[60%] -left-9 w-68 -rotate-25',
  };

  return (
    <section className="bg-linear-180 from-[#FEFEFF] to-3% to-[#EFF4FF] min-h-screen py-20 md:py-32 overflow-visible font-roboto text-[#0A3645]">
        
        {/* =========================================
            HEADER & MAIN TABS
        ========================================= */}
        <div className="mx-auto px-6 lg:px-40 mb-16 text-center">
            
            <div className="flex justify-center items-center gap-2 text-[#0A3645]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
                </svg>
                <span>Our Products</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
                Sustainability Solution
            </h2>

        </div>

        {/* Main Tabs Container */}
        <div className="sticky top-28 z-30 mb-10 flex justify-center px-6 lg:px-40">
            <div className="inline-flex flex-wrap justify-center items-center gap-14 bg-white rounded-[16px] shadow-sm p-1.5 border border-[#D9D9D9]">
                {MAIN_TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-[10px] text-sm font-medium transition-all duration-300 relative ${
                            activeTab === tab.id 
                            ? 'bg-linear-90 from-[#1986AB] to-[#7DDDFE] text-white shadow-md' 
                            : 'text-[#0A3746] hover:text-[#50717D] hover:bg-slate-50'
                        }`}
                    >
                        {/* Tab Indicator Animation */}
                        {activeTab === tab.id && (
                            <motion.div
                                layoutId="activeTabIndicator"
                                className="absolute inset-0 rounded-[10px] bg-linear-90 from-[#1986AB] to-[#7DDDFE] -z-10"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                            {tab.icon}
                            {tab.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>

        {/* =========================================
            DYNAMIC CONTENT AREA (Subheader + Section 1)
        ========================================= */}
        <AnimatePresence mode="wait">
            <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            >
                {/* Sub-header Content */}
                <div className="mx-auto px-6 lg:px-40 mb-20 text-center">
                    <h2 className="text-3xl font-semibold text-[#0A3645] font-lato mb-4">
                        {currentContent.title}
                    </h2>
                    <p className="text-[#50717D] mb-6 max-w-4xl mx-auto">
                        {currentContent.desc}
                    </p>
                    <div className="flex items-center justify-center flex-col gap-6 text-sm font-bold text-[#135369]">
                        {currentContent.metrics.map((metric, idx: number) => (
                            <div key={idx} className="flex items-center gap-2">
                                {metric.icon} {metric.text}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section 1: Dynamic Building/Industry Solution */}
                <div className="mx-auto px-6 lg:px-40 mb-24 relative">
                    <div className="relative z-10">
                        <div className="mb-8">
                            <div className="flex gap-2 text-[#0A3645]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
                                </svg>
                                <span>Field</span>
                            </div>
                            <h3 className="text-3xl md:text-4xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
                                {currentContent.sectionTitle}
                            </h3>
                        </div>

                        <div className="flex flex-col lg:flex-row items-center">
                            
                            {/* Left: 3D Image */}
                            <div className="lg:w-3/5  relative">
                                <div className="w-[60%] aspect-square ">
                                    <Image src={currentContent.image} alt={currentContent.sectionTitle} fill className="object-cover ml-10" />
                                </div>
                            </div>

                            {/* Right: Features List */}
                            <div className="lg:w-2/5">
                                <div className="flex items-center gap-3 mb-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
                                    </svg>
                                    <h4 className="text-2xl font-semibold font-lato">Smart Notifications Anywhere, Anytime</h4>
                                </div>
                                <p className="text-[#115E78] mb-8">
                                    Receive instant alerts and take immediate action from any device. Open notifications directly into the app for seamless monitoring and control of your smart building systems.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-[14px] bg-[#1C9CBD]/20 text-[#1C9CBD] flex items-center justify-center shrink-0">
                                            <Bell size={22} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold leading-7">Real-Time Alerts</h5>
                                            <p className="text-sm text-[#4A5565] leading-6">Instant notifications for critical events and system updates across all your devices.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-[14px] bg-[#1C9CBD]/20 text-[#1C9CBD] flex items-center justify-center shrink-0">
                                            <Smartphone size={22} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold leading-7 mb-1">Mobile Ready</h5>
                                            <p className="text-sm text-[#4A5565] leading-6">Native mobile experience with push notifications that you can act on immediately.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-[14px] bg-[#1C9CBD]/20 text-[#1C9CBD] flex items-center justify-center shrink-0">
                                            <Globe size={22} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold leading-7 mb-1">Web Dashboard</h5>
                                            <p className="text-sm text-[#4A5565] leading-6">Access and manage all notifications from any web browser with full functionality.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-[14px] bg-[#1C9CBD]/20 text-[#1C9CBD] flex items-center justify-center shrink-0">
                                            <Zap size={22} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold leading-7 mb-1">Quick Actions</h5>
                                            <p className="text-sm text-[#4A5565] leading-6">Take action directly from notifications without opening the full application.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>


        {/* =========================================
            SECTION 2: WHERE OUR PRODUCTS FIT
        ========================================= */}
        <div className="mx-auto px-6 lg:px-40 mb-24 relative z-20">
          <h3 className="text-3xl md:text-4xl mx-auto text-center pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
            Where Our Products fit
          </h3>

          {/* Product Fit Tabs (scrollable with arrows) */}
          <div className="relative max-w-[90%] flex justify-between items-center mx-auto mb-16 pb-2">
            {/* Left arrow */}
            <button
              type="button"
              aria-label="Previous product"
              onClick={() => stepProductFit(-1)}
              className="hidden md:flex z-10 w-8 h-8 items-center justify-center rounded-full bg-[#1C9CBD] hover:bg-[#1C9CBD]/75"
            >
              <Play size={16} fill='currentColor' className="-rotate-180 text-white" />
            </button>

            {/* Tabs row */}
            <div
              ref={productTabsRef}
              className="flex justify-start gap-18 w-[90%] border-b border-[#60747A] overflow-x-scroll overflow-y-visible px-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {PRODUCT_FIT_ITEMS.map((product) => (
                <button
                  key={product.id}
                  ref={(el) => {
                    productTabButtonRefs.current[product.id] = el;
                  }}
                  onClick={() => setActiveProductId(product.id)}
                  className={`whitespace-nowrap text-base md:text-xl font-semibold pb-2 transition-all relative ${
                    activeProductId === product.id
                      ? 'text-[#0A3645]'
                      : 'text-[#60747A] hover:text-[#0A3645]/80'
                  }`}
                >
                  {product.label}
                  {activeProductId === product.id && (
                    <div className="absolute top-[34px] w-full h-0.5 bg-linear-90 from-[#151C23]/0 via-[#151C23] from-2%  to-98% to-[#151C23]/0" />
                  )}
                </button>
              ))}
            </div>

            {/* Right arrow */}
            <button
              type="button"
              aria-label="Next product"
              onClick={() => stepProductFit(1)}
              className="hidden md:flex z-10 w-8 h-8 items-center justify-center rounded-full bg-[#1C9CBD] hover:bg-[#1C9CBD]/75"
            >
              <Play size={16} fill='currentColor' className="text-white" />
            </button>
          </div>

          {/* Layout: Floating Card on left, Image on right */}
          <div className="relative flex flex-col lg:flex-row items-center justify-end w-full max-w-5xl mx-auto gap-10">
            {/* Product Card (Absolute on desktop, relative on mobile) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeProductId}-card`}
                initial={{ opacity: 0, x: -24, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.96 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="lg:absolute lg:-left-56 lg:top-24 lg:z-30 w-full lg:w-[500px] bg-white rounded-3xl shadow-xl p-8 mb-8 lg:mb-0 border border-slate-100"
              >
                <div className="flex gap-6 mb-6">
                  <div className="w-24 h-24 relative shrink-0">
                    <Image src={activeProduct.image} alt={activeProduct.title} fill className="object-contain" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-lg font-lato text-[#0A3645] mb-1">
                      {activeProduct.title}
                    </h4>
                    <p className="text-sm text-[#0A3645] mb-2">{activeProduct.subtitle}</p>
                    <div className="inline-flex items-center gap-1.5 font-semibold text-[#0A3645] mb-3">
                      <Activity size={18} color="#00C950" />
                      {activeProduct.badge}
                    </div>
                    <Link href={activeProduct.link} className="self-start px-8 py-2.5 text-[#2C3E50] border border-[#2C3E50] rounded-lg text-xs hover:bg-[#2C3E50]/10 transition-colors">
                      Learn more
                    </Link>
                  </div>
                </div>

                {/* Sensor / Feature Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                  {activeProduct.metrics.map((metric, index: number) => (
                    <div
                      key={index}
                      className="bg-[#EFF4FF]/80 rounded-xl p-2 flex flex-col items-center justify-center text-center"
                    >
                      {metric.icon}
                      <span className="text-sm font-bold text-[#0A3645] mt-1">{metric.label}</span>
                      <span className="text-xs text-[#176680]">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Image / Scene (changes by tab + product) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeProductId}-scene`}
                initial={{ opacity: 0, x: 24, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -24, scale: 0.97 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="lg:w-[65%] relative"
              >
                <div className="w-full aspect-square relative">
                  {/* Blurred scene image */}
                  <Image
                    src={activeScene.image}
                    alt={`${activeProduct.title} scene`}
                    fill
                    className="object-contain p-4 scale-110"
                    aria-hidden
                  />
                  {/* Dynamic connector lines */}
                  <div
                    className={`absolute z-50 h-[2px] rounded-full bg-linear-90 from-[#0A3645] to-[#EFF4FF] ${activeScene.line1Class}`}
                  />
                  <div
                    className={`absolute z-50 h-[2px] rounded-full bg-linear-90 from-[#0A3645] to-[#EFF4FF] ${activeScene.line2Class}`}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>


        {/* =========================================
            SECTION 3: SOLUTION ARCHITECTURE
        ========================================= */}
        <div className="mx-auto px-6 lg:px-32 text-center pt-10">
            <h3 className="text-3xl md:text-5xl font-bold font-lato bg-linear-90 from-[#0A3645] to-75% to-[#1986AB] text-transparent bg-clip-text mb-6">
                Solution Architecture
          </h3>

        <p className="text-[#50717D] font-roboto text-sm md:text-base mx-auto leading-relaxed mb-16">
                From sensor to action—with no civil works.<br/>
                SamaTech connects your existing meters and new sensors, sends data securely to the cloud, and turns it into clear insights on the dashboard and mobile app.
          </p>

            {/* Architecture Flowchart Row */}
            {/* Overflow-x-auto allows horizontal scrolling on small screens to preserve layout */}
            <div className="w-full overflow-x-auto pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex items-start justify-between  min-w-[900px] relative">
                    
                    {/* Background connecting line */}
                    {/* <div className="absolute top-[40px] left-[5%] right-[5%] h-[2px] bg-blue-200/50 -z-10"></div> */}

                    {ARCHITECTURE_STEPS.map((step, idx) => (
                        <div key={idx} className={`flex flex-col items-center group relative w-40 ${idx%2 === 0 ? 'mt-10' : 'mt-0'}`}>
                            
                            {/* Icon Circle */}
                            <div className="w-[100px] h-[100px] rounded-full bg-white drop-shadow-lg border border-[#0A3645] flex items-center justify-center text-[#25426D] mb-4">
                                <Image src={step.image} alt={step.label} fill className="object-contain p-5" />
                            </div>
                            
                            {/* Label */}
                            <p className="font-bold text-[#0A3645] text-center px-2 leading-6">
                                {step.label}
                            </p>

                            {/* Arrow (except for the last item) */}
                            {idx !== ARCHITECTURE_STEPS.length - 1 && (
                                <div className={`absolute -right-22.5 ${idx%2 === 0 ? 'top-0' : 'top-10'}  text-blue-300`}>
                                    {/* <ChevronRight size={24} /> */}
                                    {idx % 2 != 0 ?<svg xmlns="http://www.w3.org/2000/svg" width="120" height="54" viewBox="0 0 144 54" fill="none">
<path d="M0.202323 7.57834C-0.130587 8.01901 -0.0432313 8.64612 0.397439 8.97903L7.57856 14.4041C8.01923 14.737 8.64634 14.6497 8.97925 14.209C9.31216 13.7683 9.2248 13.1412 8.78414 12.8083L2.40091 7.98601L7.2232 1.60279C7.55611 1.16212 7.46876 0.535008 7.02809 0.202099C6.58742 -0.130811 5.96031 -0.0434551 5.6274 0.397215L0.202323 7.57834ZM143.099 47.2385C143.516 46.8767 143.561 46.2451 143.199 45.8279L137.303 39.0278C136.942 38.6106 136.31 38.5656 135.893 38.9274C135.475 39.2892 135.431 39.9207 135.792 40.338L141.033 46.3825L134.989 51.6231C134.571 51.9849 134.526 52.6165 134.888 53.0338C135.25 53.4511 135.881 53.496 136.299 53.1342L143.099 47.2385ZM1.00023 8.18113L1.13819 9.17156C23.771 6.0188 35.5754 13.7526 53.5969 23.3256C71.6632 32.9224 95.6579 44.1532 142.373 47.4804L142.444 46.4829L142.515 45.4855C96.1408 42.1825 72.4169 31.0581 54.5352 21.5593C36.6087 12.0368 24.2356 3.93477 0.862257 7.19069L1.00023 8.18113Z" fill="#25426D"/>
</svg>  
:
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 134 60" fill="none">
<path d="M0.204582 51.9583C-0.129971 52.3978 -0.0449572 53.0252 0.394466 53.3597L7.55528 58.8116C7.9947 59.1462 8.62213 59.0611 8.95669 58.6217C9.29124 58.1823 9.20623 57.5549 8.7668 57.2203L2.40164 52.3742L7.24773 46.009C7.58228 45.5696 7.49727 44.9422 7.05785 44.6076C6.61842 44.2731 5.99099 44.3581 5.65644 44.7975L0.204582 51.9583ZM133.617 7.40226C133.971 6.97799 133.913 6.34743 133.489 5.99385L126.575 0.231969C126.151 -0.121611 125.52 -0.0643054 125.167 0.359959C124.813 0.784226 124.87 1.41479 125.295 1.76837L131.44 6.89004L126.319 13.0356C125.965 13.4599 126.022 14.0905 126.447 14.4441C126.871 14.7976 127.501 14.7403 127.855 14.3161L133.617 7.40226ZM1.00023 52.5641L1.1345 53.555C40.0478 48.2825 59.9214 37.9749 76.6654 28.3942C93.3435 18.8512 106.758 10.1372 132.939 7.75795L132.849 6.76205L132.758 5.76615C106.091 8.18954 92.3312 17.1262 75.6721 26.6583C59.0789 36.1527 39.4525 46.3449 0.865959 51.5732L1.00023 52.5641Z" fill="#25426D"/>
</svg>}
                                </div>
                            )}

                        </div>
                    ))}

                </div>
            </div>

        </div>

    </section>
  );
}