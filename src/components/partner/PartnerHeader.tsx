"use client";

import { Sparkles } from "lucide-react";

type PartnerHeaderProps = {
  title: string;
  description: string;
};

export default function PartnerHeader({
  title,
  description,
}: PartnerHeaderProps) {
  return (
    <header className="mb-8">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9956B]/15 border border-[#C9956B]/30 text-[#C9956B] text-[10px] font-extrabold tracking-widest uppercase mb-3 backdrop-blur-md">
        <Sparkles size={11} className="animate-pulse" />
        <span>Partner Workspace</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#16191D]">
        {title}
      </h1>
      <p className="mt-2 max-w-2xl text-xs sm:text-sm text-gray-500 font-normal leading-relaxed">
        {description}
      </p>
    </header>
  );
}