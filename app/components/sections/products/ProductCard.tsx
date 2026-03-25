// 'use client';

// import Image from 'next/image';
// import { Heart } from 'lucide-react';

// interface ProductCardProps {
//     title: string;
//     description: string;
//     image: string;
// }

// export default function ProductCard({ title, description, image }: ProductCardProps) {
//   return (
//     <div className="group bg-white rounded-[20px] p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[#1C9CBD]/20 flex flex-col h-full">
        
//         {/* Image Area */}
//         <div className="relative w-full aspect-[4/3] bg-[#E9F4FF]/50 rounded-xl mb-4 overflow-hidden flex items-center justify-center">
            
//             {/* Wishlist Button */}
//             <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm z-10">
//                 <Heart size={16} />
//             </button>

//             {/* Image with hover scale */}
//             <div className="relative w-3/4 h-3/4 transition-transform duration-500 group-hover:scale-110">
//                 <Image 
//                     src={image} 
//                     alt={title} 
//                     fill 
//                     className="object-contain" 
//                     sizes="(max-width: 768px) 100vw, 300px" 
//                 />
//             </div>
//         </div>

//         {/* Content */}
//         <div className="flex flex-col flex-grow">
//             <h3 className="font-bold font-lato text-lg text-[#0A3645] mb-1 group-hover:text-[#1C9CBD] transition-colors">
//                 {title}
//             </h3>
//             <p className="text-xs font-roboto text-slate-500 mb-6 line-clamp-2 leading-relaxed">
//                 {description}
//             </p>

//             {/* Button */}
//             <button className="mt-auto w-full py-2.5 rounded-lg bg-[#25426D] text-white text-sm font-bold shadow-md hover:bg-[#1C9CBD] hover:shadow-lg transition-all active:scale-95 duration-200">
//                 Inquire Now
//             </button>
//         </div>

//     </div>
//   );
// }

'use client';

import Image from 'next/image';
import Link from 'next/link';

type ProductCardViewMode = 'grid' | 'list';

interface ProductCardData {
  id: number;
  title: string;
  link: string;
  description: string;
  price: number;
  category: string;
  connectivity: string;
  image: string;}

interface ProductCardProps {
  data: ProductCardData;
  viewMode: ProductCardViewMode;
}

export default function ProductCard({ data, viewMode }: ProductCardProps) {
  const isList = viewMode === 'list';

  return (
    <div className={`bg-white rounded-[20px] p-4 font-roboto flex ${isList ? 'flex-row gap-6 items-center' : 'flex-col h-[365px]'}`}>
      
      {/* Image Area */}
      <div className={`relative ${isList ? 'w-48 h-48 shrink-0' : 'w-full aspect-[4/3]'} bg-[#E9F4FF]/50 rounded-xl mb-4 overflow-hidden flex items-center justify-center`}>
        {/* <button className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#D9D9FF]/25 flex items-center justify-center text-[#0A3645] border border-[#0A3645] hover:border-[#1C9CBD]/50 hover:text-[#1C9CBD]/50 hover:scale-110 transition-colors duration-200 z-10">
          <Heart size={16} />
        </button> */}
        <div className="relative w-3/4 h-3/4">
          <Image 
            src={data.image} 
            alt={data.title} 
            fill 
            className="object-contain" 
            sizes="(max-width: 768px) 100vw, 300px"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow w-full">
        <div className="flex justify-between items-start">
          <h3 className="font-bold font-lato text-xl text-[#0A3645] mb-1">
            {data.title}
          </h3>
          {/* <span className="font-bold text-[#1C9CBD]">${data.price}</span> */}
        </div>
        
        <p className={`font-roboto text-sm text-[#50717D] mb-6`}>
          {data.description}
        </p>

        {isList && (
           <div className="flex gap-2 mb-4">
             <span className="text-xs bg-slate-100 px-2 py-1 rounded text-[#50717D]">{data.category}</span>
             <span className="text-xs bg-slate-100 px-2 py-1 rounded text-[#50717D]">{data.connectivity}</span>
           </div>
        )}
        <div className="flex gap-2">
        <Link href={data.link} className="mt-auto w-full text-sm flex justify-center items-center py-2.5 rounded-[30px] border border-[#2C3E50] hover:border-[#2C3E50]/75 text-[#2C3E50] hover:text-[#2C3E50]/75 bg-white transition-colors duration-200">
          Learn More
        </Link>
        <Link href={'/contact'} className="mt-auto w-full text-sm flex justify-center items-center py-2.5 rounded-[30px] bg-[#2C3E50] hover:bg-[#2C3E50]/75 text-white transition-colors duration-200">
          Inquire Now
        </Link>
        </div>
      </div>
    </div>
  );
}