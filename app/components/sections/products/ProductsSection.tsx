// 'use client';

// import Link from 'next/link';
// import { Search, LayoutGrid, List, ArrowLeft, Heart, ShoppingCart, ChevronDown } from 'lucide-react';
// import ProductsFilter from './ProductsFilter';
// import ProductCard from './ProductCard';
// import ProductsPagination from './ProductsPagination';

// // Mock Data
// const PRODUCTS = Array(9).fill({
//     title: "Power Meter",
//     description: "Smart Energy Monitoring Device designed for industrial precision and real-time analytics.",
//     image: "/home-imgs/smart-metering.png" // Replace with your actual image path
// });

// export default function ProductsSection() {
//   return (
//     <section className="mx-auto -mt-8 relative z-20">
        
//         {/* --- MAIN WHITE CONTAINER --- */}
//         <div className="rounded-t-[105px] space-y-10 bg-linear-180 from-white from-1% via-35% via-[#EFF4FF] to-[#EFF4FF] p-6 lg:p-14 min-h-screen">
            
//             {/* Top Bar: Back Link, Search & Sort */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                
//                 {/* Back Link */}
//                 <Link href="/" className="flex justify-center items-center gap-2 text-2xl text-[#16324F] hover:text-[#16324F]/50 transition-colors self-start md:self-center">
//                     <ArrowLeft size={30}  className='bg-[#16324F]/10 rounded-lg p-1'/> Back Home
//                 </Link>

//                 <div className="flex justify-end items-center w-[25%] gap-3">
//                 {/* Search Bar */}
//                 <div className="relative w-full md:max-w-md">
//                     <input 
//                         type="text" 
//                         placeholder="Search..." 
//                         className="w-full pl-10 pr-4 py-2 rounded-full bg-[#0A36451A] border border-[#0A3645] text-[#6B8A94] outline-none text-lg transition-all"
//                         />
//                     <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                 </div>

//                 {/* Sort & View Options */}
//                 <div className="hidden md:flex items-center gap-3 text-[#0A3645]">
//                     <button className=" hover:scale-110 transition"><Heart size={30} fill='#0A3645'/></button>
//                     <button className=" hover:scale-110 transition"><ShoppingCart size={30} fill='#0A3645'/></button>
//                 </div>
//             </div>
//                         </div>
//             <div className="h-[1px] w-full bg-linear-90 form-[#0D4857]/0 via-[#0D4857] to-[#0D4857]/0"></div>


//             {/* Content Layout (Sidebar + Grid) */}
//             <div className="flex flex-col lg:flex-row gap-8">
                
//                 {/* 1. Sidebar Filter */}
//                 <aside className="lg:w-1/4 flex-shrink-0">
//                     <ProductsFilter />
//                 </aside>

//                 {/* 2. Products Grid Area */}
//                 <div className="lg:w-3/4">
//                 <div className="">
//       <div className="flex items-center justify-between text-[#16324F] mb-4">
//         {/* Left Side: Pagination Info */}
//         <span className="font-bold text-xl">Page 1 of 8</span>

//         {/* Right Side: Controls */}
//         <div className="flex items-center gap-6">
//           {/* Sort Dropdown */}
//           <div className="flex items-center gap-2 text-lg cursor-pointer">
//             <span className="text-[#0A3645]">Sort By:</span>
//             <div className="flex items-center gap-1 text-[#6B8A94]">
//               <span>Recommended</span>
//               <ChevronDown size={18} />
//             </div>
//           </div>

//           {/* View Toggles */}
//           <div className="flex items-center gap-3">
//             <button className="text-[#2B99C4] hover:opacity-80 transition-opacity">
//               <LayoutGrid size={24} fill="currentColor" />
//             </button>
//             <button className="text-[#8C8C8C] hover:text-[#2B99C4] transition-colors">
//               <List size={24} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>

//                     {/* The Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                         {PRODUCTS.map((prod, i) => (
//                             <ProductCard 
//                                 key={i}
//                                 title={prod.title}
//                                 description={prod.description}
//                                 image={prod.image}
//                             />
//                         ))}
//                     </div>

//                     {/* Pagination */}
//                     <ProductsPagination />
//                 </div>

//             </div>

//         </div>
//     </section>
//   );
// }

'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, LayoutGrid, List as ListIcon, ArrowLeft, Heart, ShoppingCart, ChevronDown } from 'lucide-react';
import ProductsFilter from './ProductsFilter';
import ProductCard from './ProductCard';
import ProductsPagination from './ProductsPagination';

// --- MOCK DATA GENERATOR ---
const MOCK_PRODUCTS = Array.from({ length: 45 }).map((_, i) => ({
  id: i,
  title: i % 2 === 0 ? "Smart Power Meter 3000" : "Industrial IoT Gateway",
  description: i % 2 === 0 
    ? "High precision energy monitoring for complex industrial grids with real-time analytics." 
    : "Robust gateway supporting LoRaWAN and NB-IoT for wide area coverage.",
  price: Math.floor(Math.random() * 500) + 50,
  category: i % 3 === 0 ? "Sensors" : i % 3 === 1 ? "Gateway" : "Controllers",
  connectivity: i % 2 === 0 ? "LoRaWAN" : "Wi-Fi",
  image: "/nav-imgs/power-metter.png"
}));

export default function ProductsSection() {
  // State
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('recommended');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const [filters, setFilters] = useState({
    categories: [] as string[],
    connectivity: [] as string[],
    minPrice: '' as string,
    maxPrice: '' as string,
  });

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS];

    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.categories.length > 0) result = result.filter(p => filters.categories.includes(p.category));
    if (filters.connectivity.length > 0) result = result.filter(p => filters.connectivity.includes(p.connectivity));
    if (filters.minPrice) result = result.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) result = result.filter(p => p.price <= Number(filters.maxPrice));

    if (sortOption === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortOption === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortOption === 'name-asc') result.sort((a, b) => a.title.localeCompare(b.title));

    return result;
  }, [searchQuery, filters, sortOption]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  // Wrap setFilters so any filter change resets to page 1
  const setFiltersWithReset: typeof setFilters = (updater) => {
    setFilters((prev) => {
      const next = typeof updater === 'function' ? (updater as (p: typeof prev) => typeof prev)(prev) : updater;
      return next;
    });
    setCurrentPage(1);
  };

  return (
    <section className="mx-auto -mt-8 relative z-20 font-roboto">
      <div className="rounded-3xl lg:rounded-t-[105px] space-y-10 bg-linear-180 from-white from-1% via-35% via-[#EFF4FF] to-[#EFF4FF] p-6 lg:p-14 min-h-screen">
        
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <Link href="/" className="flex justify-center items-center gap-2 text-2xl font-roboto text-[#16324F] hover:text-[#16324F]/50 transition-colors self-start md:self-center">
            <ArrowLeft size={30} className='bg-[#16324F]/10 rounded-lg p-1'/> Back Home
          </Link>

          <div className="flex justify-end items-center w-full md:w-auto gap-3">
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#0A36451A] border border-[#0A3645] text-[#6B8A94] outline-none text-lg transition-all focus:ring-2 focus:ring-[#0A3645]/20"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>

            <div className="hidden md:flex items-center gap-3 text-[#0A3645]">
              <button className="hover:scale-110 transition"><Heart size={30} fill='#0A3645'/></button>
              <button className="hover:scale-110 transition relative">
                <ShoppingCart size={30} fill='#0A3645'/>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">3</span>
              </button>
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#0D4857] to-transparent"></div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-1/4 flex-shrink-0">
            <ProductsFilter filters={filters} setFilters={setFiltersWithReset} />
          </aside>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="flex flex-col sm:flex-row items-center justify-between text-[#16324F] mb-6 gap-4">
              <span className="font-bold text-xl">
                Page {currentPage} of {totalPages}
                {/* Showing {filteredProducts.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} */}
              </span>

              <div className="flex items-center gap-6">
                {/* Sort Dropdown */}
                <div className="relative">
                  <button onClick={() => setIsSortOpen(!isSortOpen)} className="flex items-center gap-2 text-lg cursor-pointer hover:opacity-80">
                    <span className="text-[#0A3645]">Sort By:</span>
                    <div className="flex items-center gap-1 text-[#6B8A94]">
                      <span className="capitalize">{sortOption.replace('-', ' ')}</span>
                      <ChevronDown size={18} />
                    </div>
                  </button>
                  {isSortOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-xl rounded-xl p-2 z-50 border border-slate-100">
                      {['recommended', 'price-asc', 'price-desc', 'name-asc'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setSortOption(opt); setIsSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 rounded-lg text-sm hover:bg-[#EFF4FF] ${sortOption === opt ? 'text-[#1C9CBD] font-bold' : 'text-slate-600'}`}
                        >
                          {opt.replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* View Toggles */}
                <div className="flex items-center gap-2">
                  <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'text-[#1C9CBD]' : 'text-[#6B8A94] hover:text-[#1C9CBD]/50'}`}>
                    <LayoutGrid size={24} fill={"currentColor"} />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'text-[#1C9CBD]' : 'text-[#6B8A94] hover:text-[#1C9CBD]/50'}`}>
                    <ListIcon size={24} />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid/List */}
            {filteredProducts.length > 0 ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {currentProducts.map((prod) => (
                  <ProductCard key={prod.id} data={prod} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400 text-xl">No products found.</div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <ProductsPagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}