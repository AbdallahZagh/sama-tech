'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import { PRODUCTS as ALL_PRODUCTS } from '@/app/data/products';

export default function IotSmartProducts() {
  return (
    <section className="py-20 md:py-32 bg-linear-180 from-[#EFF4FF] from-90% via-99% via-[#FEFFFF] to-[#FEFFFF] overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="mx-auto px-6 lg:px-40 mb-10">
        <div className="flex flex-col items-start">
            
            {/* Badge */}
            <div className="flex items-center gap-2 text-[#0A3645]">
                {/* <Box size={16} className="text-[#1C9CBD]" /> */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M13.92 8C13.44 5.16 10.97 3 8 3C4.69 3 2 5.69 2 9C2 11.97 4.16 14.44 7 14.92V21H9V14.91C9 13.93 8.29 13.11 7.33 12.94C6.60634 12.8176 5.93033 12.4984 5.37601 12.0173C4.82169 11.5363 4.41044 10.912 4.18731 10.2128C3.96418 9.5136 3.93777 8.76648 4.11098 8.05327C4.28419 7.34006 4.65033 6.68827 5.1693 6.1693C5.68827 5.65033 6.34006 5.28419 7.05327 5.11098C7.76648 4.93777 8.5136 4.96418 9.21279 5.18731C9.91199 5.41044 10.5363 5.82169 11.0173 6.37601C11.4984 6.93033 11.8176 7.60634 11.94 8.33C12.11 9.29 12.93 10 13.91 10H18.17L16.58 11.59L18 13L22 9L18 5L16.59 6.41L18.17 8H13.92Z" fill="#1C9CBD"/>
</svg>
                <span>Our Products</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-5xl pb-2 font-bold font-lato bg-linear-90 from-[#0A3645] to-60% to-[#1986AB] bg-clip-text text-transparent mb-5">
                Smart Building Products
            </h2>

            {/* View All Button */}
            <div
            className="inline-flex rounded-[10px] p-[1px] transition-all hover:shadow-[0_0_20px_rgba(10,54,69,0.15)] hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #0A3645 0%, rgba(10,54,69,0.1) 5% 95%, #0A3645 100%)",
            }}
          >
            <Link
              href="/products"
              className="group relative font-roboto inline-flex items-center gap-2 rounded-[10px] bg-[#F8F9FA] px-4 py-2.5 text-xs text-[#0A3645] transition-all hover:text-white hover:bg-[#0A3645]"
            >
                View All Products
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>


      {/* --- SCROLLABLE PRODUCTS ROW --- */}
      {/* Left padding matches header (pl-6 lg:pl-40); extends to screen edge on the right */}
      <div className="w-full min-w-0 pl-6 lg:pl-40 pr-6 pt-4">
        <div 
          className="flex overflow-x-auto overflow-y-hidden gap-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
            
            {ALL_PRODUCTS.map((product) => (
                <div 
                  key={product.id} 
                  className="shrink-0 w-[280px] md:w-[320px] snap-start"
                >
                  <ProductCard data={product} viewMode="grid" />
                </div>
            ))}
            
        </div>
      </div>

    </section>
  );
}