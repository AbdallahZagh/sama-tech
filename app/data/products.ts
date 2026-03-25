'use client';

export type Product = {
  id: number;
  title: string;
  link: string;
  description: string;
  price: number;
  category: string;
  connectivity: string;
  image: string;
};

// Central product catalogue used across IoT and Products pages
export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Power Meter',
    link: '/products/sama-power-meter',
    description: 'Smart Energy Monitoring Device.',
    price: 350,
    category: 'Sensors',
    connectivity: 'Modbus / LoRaWAN',
    image: '/products-imgs/sama-power-meter/img-1.png',
  },
  {
    id: 2,
    title: 'Water Meter',
    link: '/products/water-flow-meter',
    description: 'Smart Energy Monitoring Device.',
    price: 280,
    category: 'Sensors',
    connectivity: 'M-Bus / LoRaWAN',
    image: '/products-imgs/water-flow-meter/img-1.png',
  },
  {
    id: 3,
    title: 'Water Leak Detector',
    link: '/products/water-leak-detector',
    description: 'Smart Energy Monitoring Device.',
    price: 190,
    category: 'Sensors',
    connectivity: 'LoRaWAN',
    image: '/products-imgs/water-leak-detector/img-1.png',
  },
  {
    id: 4,
    title: 'Sama-Air Guard Pro',
    link: '/products/sama-air-guard-pro',
    description: 'Smart Energy Monitoring Device.',
    price: 320,
    category: 'Air Quality',
    connectivity: 'Wi‑Fi / LoRaWAN',
    image: '/products-imgs/sama-air-guard-pro/img-1.png',
  },

  {
    id: 5,
    title: 'Water Level Device',
    link: '/products/smart-water-level',
    description: 'Smart Energy Monitoring Device.',
    price: 240,
    category: 'Sensors',
    connectivity: '4–20 mA',
    image: '/products-imgs/smart-water-level/img-1.png',
  },
  {
    id: 6,
    title: 'Gas Detection Device',
    link: '/products/gas-detector',
    description: 'Smart Gas Detection Device.',
    price: 240,
    category: 'Sensors',
    connectivity: '4–20 mA',
    image: '/products-imgs/gas-detector/img-1.png',
  },
];

