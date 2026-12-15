import type { LucideIcon } from "lucide-react";

type PartnerStatsProps = {
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
};

export default function PartnerStats({
  title,
  value,
  detail,
  icon: Icon,
}: PartnerStatsProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white border border-[#ECE7DE] p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-[#C9956B]/40 transition-all duration-300 group">
      {/* Soft Hover Glow */}
      <div className="absolute top-0 right-0 -mt-6 -mr-6 w-20 h-20 bg-[#C9956B]/10 rounded-full blur-xl group-hover:bg-[#C9956B]/20 transition-all duration-500 pointer-events-none" />

      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 group-hover:text-[#16191D] transition-colors">
          {title}
        </span>
        
        {/* Modern Compact Icon */}
        <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B] group-hover:bg-[#16191D] group-hover:text-white group-hover:border-[#16191D] transition-all duration-300 shadow-2xs">
          <Icon className="size-4" aria-hidden />
        </div>
      </div>

      <div className="mt-3">
        <p className="text-xl sm:text-3xl font-black tracking-tight text-[#16191D]">
          {value}
        </p>
        <p className="mt-1 text-[11px] text-gray-500 font-medium truncate">
          {detail}
        </p>
      </div>
    </div>
  );
}