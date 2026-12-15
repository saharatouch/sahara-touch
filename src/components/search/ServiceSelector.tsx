"use client";

import { useState, useRef, useEffect } from "react";
import { Building2, Car, Compass, Calendar, type LucideIcon } from "lucide-react";
import { type SearchService } from "@/lib/search";

export const DEFAULT_SEARCH_SERVICE: SearchService = "apartments";

interface ServiceSelectorProps {
  value: SearchService;
  onChange: (value: SearchService) => void;
}

const SERVICES: { id: SearchService; label: string; icon: LucideIcon }[] = [
  { id: "apartments", label: "Apartments", icon: Building2 },
  { id: "cars", label: "Rental Cars", icon: Car },
  { id: "tours", label: "Tours & Camps", icon: Compass },
  { id: "events", label: "Events", icon: Calendar },
];

export default function ServiceSelector({
  value,
  onChange,
}: ServiceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-close on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (serviceId: SearchService) => {
    onChange(serviceId);
    setIsOpen(false); // Tsadd تلقائياً fash t-clicki 3la service
  };

  const selectedService = SERVICES.find((s) => s.id === value) || SERVICES[0];
  const SelectedIcon = selectedService.icon;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full flex-col items-start px-4 py-2 text-left"
      >
        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
          Service
        </span>
        <div className="flex items-center gap-2 pt-0.5">
          <SelectedIcon size={16} className="text-[#C9956B]" />
          <span className="text-sm font-semibold text-neutral-800">
            {selectedService.label}
          </span>
        </div>
      </button>

      {/* Dropdown Menu - Explicitly styled text-neutral-800 & bg-white & high z-index */}
      {isOpen && (
        <div className="absolute right-0 md:left-0 top-full z-50 mt-3 w-64 rounded-2xl border border-neutral-100 bg-white p-2 shadow-2xl">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            const isSelected = s.id === value;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelect(s.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-[#C9956B]/10 text-[#C9956B]"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                <Icon size={18} className={isSelected ? "text-[#C9956B]" : "text-neutral-500"} />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
