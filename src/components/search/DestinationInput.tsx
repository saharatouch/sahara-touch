"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin, Check, X } from "lucide-react";

const CITIES = [
  "Laayoune",
  "Dakhla",
  "Es-Semara",
  "Boujdour",
  "Tarfaya",
  "Tan-Tan",
];

type DestinationInputProps = {
  value: string;
  onChange: (city: string) => void;
};

export default function DestinationInput({
  value,
  onChange,
}: DestinationInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (city: string) => {
    onChange(city);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex w-full items-center justify-between px-4 py-2 text-left transition-colors"
      >
        <div className="flex flex-col items-start min-w-0 pr-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-[#C9956B] transition-colors">
            Destination
          </span>
          <span className="truncate text-sm font-semibold text-gray-900">
            {value || "Choose destination"}
          </span>
        </div>

        {/* Clear Button if value selected */}
        {value && (
          <div
            role="button"
            tabIndex={0}
            onClick={handleClear}
            className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            title="Clear"
          >
            <X size={14} />
          </div>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="
            absolute
            left-0
            top-full
            z-50
            mt-3
            w-full
            min-w-[280px]
            sm:w-[320px]
            overflow-hidden
            rounded-[24px]
            border
            border-[#ECE7DE]
            bg-white
            p-2
            shadow-[0_20px_50px_rgba(0,0,0,0.12)]
            animate-in
            fade-in
            zoom-in-95
            duration-200
          "
        >
          {/* Option "All Destinations" */}
          <button
            type="button"
            onClick={() => handleSelect("")}
            className={`
              flex
              w-full
              items-center
              justify-between
              rounded-xl
              px-3.5
              py-2.5
              text-left
              transition-all
              duration-150
              mb-1
              ${
                !value
                  ? "bg-[#FAF5EF] text-[#C9956B] font-semibold"
                  : "text-gray-600 hover:bg-[#F8F4EE]"
              }
            `}
          >
            <span className="text-xs font-medium">All Destinations</span>
            {!value && <Check size={16} className="text-[#C9956B]" />}
          </button>

          <div className="h-[1px] bg-[#F2EDE5] my-1" />

          {/* Cities List */}
          <div className="max-h-[280px] overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {CITIES.map((city) => {
              const isSelected = value === city;

              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleSelect(city)}
                  className={`
                    flex
                    w-full
                    items-center
                    justify-between
                    rounded-2xl
                    p-2.5
                    transition-all
                    duration-200
                    ${
                      isSelected
                        ? "bg-[#FAF5EF] text-[#161616]"
                        : "hover:bg-[#F8F4EE] hover:translate-x-1"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        transition-colors
                        ${
                          isSelected
                            ? "bg-[#C9956B] text-white"
                            : "bg-[#F8F2EA] text-[#C9956B]"
                        }
                      `}
                    >
                      <MapPin size={18} />
                    </div>

                    <div className="flex flex-col text-left">
                      <span
                        className={`text-sm ${
                          isSelected ? "font-bold" : "font-semibold text-gray-900"
                        }`}
                      >
                        {city}
                      </span>
                      <span className="text-[11px] text-gray-500">
                        Southern Morocco
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="pr-2 text-[#C9956B]">
                      <Check size={18} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}