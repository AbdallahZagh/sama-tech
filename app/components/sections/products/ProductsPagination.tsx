// 'use client';

// import { ChevronRight } from 'lucide-react';

// export default function ProductsPagination() {
//   return (
//     <div className="flex items-center justify-center gap-2 mt-8">
        
//         {/* Active Page (1) */}
//         <button className="w-10 h-10 rounded-full bg-[#0A3645] text-white font-bold text-sm shadow-md transition-transform hover:scale-110 flex items-center justify-center">
//             1
//         </button>

//         {/* Inactive Pages */}
//         {[2, 3, 4, 5, 6, 7].map((num) => (
//             <button 
//                 key={num}
//                 className="w-10 h-10 rounded-full bg-[#F1F5F9] text-slate-500 font-bold text-sm hover:bg-[#1C9CBD] hover:text-white transition-colors flex items-center justify-center"
//             >
//                 {num}
//             </button>
//         ))}

//         {/* Next Button */}
//         <button className="w-10 h-10 rounded-full bg-[#0A3645] text-white flex items-center justify-center hover:bg-[#1C9CBD] transition-colors ml-2 shadow-md hover:shadow-lg">
//             <ChevronRight size={18} />
//         </button>
//     </div>
//   );
// }

'use client';

import { ChevronDown, ChevronRight, Play } from 'lucide-react';

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ProductsPagination({ currentPage, totalPages, onPageChange }: ProductsPaginationProps) {
  const getPageNumbers = () => {
    const pages: Array<number | '...'> = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage < 5) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (currentPage > totalPages - 4) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-3.5 font-roboto mt-8">
      <button 
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full bg-[#0A3645] text-white hover:text-[#0A3645] flex items-center justify-center hover:bg-[#0A3645]/25 transition-colors mr-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Play size={18} className="-rotate-180" fill='currentColor' />
      </button>

      {getPageNumbers().map((num, idx) => (
        num === '...' ? (
          <span key={`dots-${idx}`} className="text-slate-400">...</span>
        ) : (
          <button 
            key={num}
            onClick={() => onPageChange(num)}
            className={`w-13 h-13 rounded-full font-bold text-xl transition-colors flex items-center justify-center
              ${currentPage === num 
                ? 'bg-[#2C3E50] text-white drop-shadow-lg' 
                : 'bg-[#115E78]/10 text-[#2C3E50] hover:bg-[#2C3E50]/25'
              }`}
          >
            {num}
          </button>
        )
      ))}

      <button 
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full bg-[#0A3645] text-white hover:text-[#0A3645] flex items-center justify-center hover:bg-[#0A3645]/25 transition-colors mr-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
                <Play size={18} className="" fill='currentColor' />
      </button>
    </div>
  );
}