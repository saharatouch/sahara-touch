"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Item = {
  value: string;
  label: string;
  icon: ReactNode;
};

type Props = {
  open: boolean;
  items: Item[];
  onSelect: (value: string) => void;
};

export default function SearchDropdown({
  open,
  items,
  onSelect,
}: Props) {
  if (!open) return null;

  return (
    <div
      className={cn(
        "absolute left-0 right-0 top-[72px]",
        "z-50 overflow-hidden",
        "rounded-3xl",
        "border border-[#ECE7DE]",
        "bg-white",
        "shadow-[0_20px_70px_rgba(0,0,0,.12)]"
      )}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onSelect(item.value)}
          className="
            flex
            w-full
            items-center
            gap-4
            px-6
            py-4
            text-left
            transition-all
            duration-200
            hover:bg-[#FAF7F2]
          "
        >
          <span className="text-[#C9956B]">
            {item.icon}
          </span>

          <span className="font-medium text-[#222]">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}