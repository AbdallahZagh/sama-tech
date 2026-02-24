'use client';

import { ArrowDown } from 'lucide-react';

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <>
    {/* Bottom Separator Line (Full Width) */}
    <div className="max-w-7xl mx-auto px-6 mt-20">
    <div className="h-px w-full bg-[#C3C3C3]" />
 </div>
 </>
  );
}