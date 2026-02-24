// 'use client';

// import { useState } from 'react';
// import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';

// const FILTERS = [
//     {
//         name: "Device Type",
//         options: ["Sensors", "Gateway", "Actuators", "Controllers"]
//     },
//     {
//         name: "Connectivity",
//         options: ["LoRaWAN", "NB-IoT", "Wi-Fi", "Bluetooth"]
//     },
//     {
//         name: "Power Source",
//         options: ["Battery", "DC Adapter", "Solar"]
//     }
// ];

// export default function ProductsFilter() {
//   const [openSections, setOpenSections] = useState<number[]>([0, 1, 2]);

//   const toggleSection = (index: number) => {
//     setOpenSections(prev => 
//         prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
//     );
//   };

//   const [minPrice, setMinPrice] = useState('');
//   const [maxPrice, setMaxPrice] = useState('');

//   const handleIncrement = (setter: (value: number) => void, value: string) => setter(Number(value || 0) + 1);
//   const handleDecrement = (setter: (value: number) => void, value: string) => setter(Math.max(0, Number(value || 0) - 1));

//   return (
//     <div className="w-full bg-white rounded-2xl p-6 space-y-7 h-fit">
        
//         {/* Header */}
//         <div className="flex items-center justify-between">
//             <span className="font-bold text-lg text-[#0A3645] font-lato">FILTERS:</span>
//             <button className="text-xs font-bold text-[#2C3E50] bg-[#115E78]/10 hover:bg-[#115E78] hover:text-white py-2.5 px-4.5 rounded-4xl transition-colors">
//                 Clear All
//             </button>
//         </div>

//         <div className="h-[1px] w-full bg-linear-90 form-[#0D4857]/0 via-[#0D4857] to-[#0D4857]/0"></div>

//         {/* Filter Groups */}
//         <div className="space-y-6">
//             {FILTERS.map((section, idx) => (
//                 <div key={idx} className="">
//                     <button 
//                         onClick={() => toggleSection(idx)}
//                         className="flex items-center justify-between w-full mb-3 group"
//                     >
//                         <span className="font-bold text-[#16324F] group-hover:text-[#1C9CBD] transition-colors">
//                             {section.name}
//                         </span>
//                         {openSections.includes(idx) ? <ChevronUp size={16} className="text-[#16324F] group-hover:text-[#1C9CBD]"/> : <ChevronDown size={16} className="text-slate-400"/>}
//                     </button>

//                     {/* Options List */}
//                     {openSections.includes(idx) && (
//                         <div className="space-y-2 pl-1 animate-in slide-in-from-top-2 duration-200 mb-6">
//                             {section.options.map((option) => (
//                                 <label key={option} className="flex items-center gap-3 cursor-pointer group">
//                                     <div className="relative flex items-center">
//                                         <input type="checkbox" className="peer w-4 h-4 border-2 border-slate-300 rounded checked:bg-[#1C9CBD] checked:border-[#1C9CBD] appearance-none transition-all cursor-pointer" />
//                                         <svg className="absolute w-3 h-3 text-white hidden peer-checked:block pointer-events-none left-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
//                                     </div>
//                                     <span className="text-sm text-[#50717D] group-hover:text-[#0A3645] transition-colors font-roboto">
//                                         {option}
//                                     </span>
//                                 </label>
//                             ))}
//                         </div>
//                     )}

// <div className="h-[1px] w-full bg-linear-90 form-[#0D4857]/0 via-[#0D4857] to-[#0D4857]/0"></div>
//                 </div>
//             ))}

//             {/* Price Range */}
//             <div className="space-y-3 font-sans">
//       <span className="font-bold text-[#16324F] block text-lg">Price Range (USD)</span>
      
//       <div className="flex items-center gap-4">
//         {/* Min Input Group */}
//         <div className="relative flex items-center w-full border border-[#C4C4C4] rounded-[5px] px-3 py-2.5">
//           <button 
//             onClick={() => handleDecrement(setMinPrice as (value: number) => void, minPrice)}
//             className="text-[#8C8C8C] hover:text-[#16324F] transition-colors"
//           >
//             <Minus size={18} />
//           </button>
          
//           <input
//             type="number"
//             placeholder="Min"
//             value={minPrice}
//             onChange={(e) => setMinPrice(e.target.value)}
//             className="w-full text-center bg-transparent text-[#8C8C8C] placeholder-[#8C8C8C] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
//           />
          
//           <button 
//             onClick={() => handleIncrement(setMinPrice as (value: number) => void, minPrice)}
//             className="text-[#8C8C8C] hover:text-[#16324F] transition-colors"
//           >
//             <Plus size={18} />
//           </button>
//         </div>

//         {/* Max Input Group */}
//         <div className="relative flex items-center w-full border border-[#C4C4C4] rounded-[5px] px-3 py-2.5">
//           <button 
//             onClick={() => handleDecrement(setMaxPrice as (value: number) => void, maxPrice)}
//             className="text-[#8C8C8C] hover:text-[#16324F] transition-colors"
//           >
//             <Minus size={18} />
//           </button>
          
//           <input
//             type="number"
//             placeholder="Max"
//             value={maxPrice}
//             onChange={(e) => setMaxPrice(e.target.value)}
//             className="w-full text-center bg-transparent text-[#8C8C8C] placeholder-[#8C8C8C] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
//           />
          
//           <button 
//             onClick={() => handleIncrement(setMaxPrice as (value: number) => void, maxPrice)}
//             className="text-[#8C8C8C] hover:text-[#16324F] transition-colors"
//           >
//             <Plus size={18} />
//           </button>
//         </div>
//       </div>
//     </div>
//         </div>
//     </div>
//   );
// }

'use client';

import { useState, type Dispatch, type SetStateAction } from 'react';
import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';

type ProductsFilterState = {
  categories: string[];
  connectivity: string[];
  minPrice: string;
  maxPrice: string;
};

interface ProductsFilterProps {
  filters: ProductsFilterState;
  setFilters: Dispatch<SetStateAction<ProductsFilterState>>;
}

export default function ProductsFilter({ filters, setFilters }: ProductsFilterProps) {
  const [openSections, setOpenSections] = useState([0, 1]);

  const FILTER_CONFIG: { id: 'categories' | 'connectivity'; name: string; options: string[] }[] = [
    { id: 'categories', name: "Device Type", options: ["Sensors", "Gateway", "Actuators", "Controllers"] },
    { id: 'connectivity', name: "Connectivity", options: ["LoRaWAN", "NB-IoT", "Wi-Fi", "Bluetooth"] }
  ];

  const toggleSection = (index: number) => {
    setOpenSections(prev => prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]);
  };

  const handleCheckboxChange = (group: 'categories' | 'connectivity', value: string) => {
    setFilters(prev => {
      const current = prev[group];
      const updated = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
      return { ...prev, [group]: updated };
    });
  };

  const handlePriceChange = (type: 'minPrice' | 'maxPrice', action: 'inc' | 'dec') => {
    setFilters(prev => {
      const val = Number(prev[type] || 0);
      const newVal = action === 'inc' ? val + 10 : Math.max(0, val - 10);
      return { ...prev, [type]: newVal };
    });
  };

  return (
    <div className="w-full bg-white font-roboto rounded-2xl p-6 space-y-7 h-fit">
      <div className="flex items-center justify-between">
        <span className="font-bold font-lato text-lg text-[#0A3645]">FILTERS:</span>
        <button 
          onClick={() => setFilters({ categories: [], connectivity: [], minPrice: '', maxPrice: '' })}
          className="text-xs font-bold text-[#2C3E50] bg-[#115E78]/10 hover:bg-[#115E78] hover:text-white py-2.5 px-4.5 rounded-full transition-colors"
        >
          Clear All
        </button>
      </div>
      <div className="h-[1px] bg-slate-100"></div>

      {FILTER_CONFIG.map((section, idx) => (
        <div key={section.id}>
          <button onClick={() => toggleSection(idx)} className="flex items-center justify-between w-full font-lato mb-3 group">
            <span className="font-bold text-[#16324F] group-hover:text-[#1C9CBD] transition-colors">{section.name}</span>
            {openSections.includes(idx) ? <ChevronUp size={16} className="text-[#1C9CBD]"/> : <ChevronDown size={16} className="text-slate-400"/>}
          </button>

          {openSections.includes(idx) && (
            <div className="space-y-2 pl-1 mb-6">
              {section.options.map((option) => (
                <label key={option} className="flex items-center gap-3 cursor-pointer group select-none">
                  <div className="relative flex items-center">
                    <input 
                      type="checkbox" 
                      checked={filters[section.id].includes(option)}
                      onChange={() => handleCheckboxChange(section.id, option)}
                      className="peer w-4 h-4 border-2 border-slate-300 rounded checked:bg-[#1C9CBD] checked:border-[#1C9CBD] appearance-none transition-all" 
                    />
                    <ChevronDown className="absolute w-3 h-3 text-white hidden peer-checked:block pointer-events-none left-0.5 rotate-0" />
                  </div>
                  <span className={`text-sm transition-colors ${filters[section.id].includes(option) ? 'text-[#0A3645] font-bold' : 'text-[#50717D]'}`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          )}
          <div className="h-[1px] bg-slate-100 mb-6"></div>
        </div>
      ))}

      <div className="space-y-3">
        <span className="font-bold text-[#16324F] block font-lato text-lg">Price Range (USD)</span>
        <div className="flex items-center gap-4">
          {(['minPrice', 'maxPrice'] as const).map((type) => (
            <div key={type} className="relative flex items-center w-full border border-[#C4C4C4] rounded-[5px] px-2 py-2.5">
              <button onClick={() => handlePriceChange(type, 'dec')} className="text-[#8C8C8C] hover:text-[#16324F]"><Minus size={16}/></button>
              <input
                type="number"
                placeholder={type === 'minPrice' ? "Min" : "Max"}
                value={filters[type]}
                onChange={(e) => setFilters(p => ({...p, [type]: e.target.value}))}
                className="w-full text-center bg-transparent text-[#8C8C8C] text-sm outline-none appearance-none [&::-webkit-inner-spin-button]:hidden"
              />
              <button onClick={() => handlePriceChange(type, 'inc')} className="text-[#8C8C8C] hover:text-[#16324F]"><Plus size={16}/></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}