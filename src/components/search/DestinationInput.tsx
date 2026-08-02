"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin } from "lucide-react";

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

  // 1. Close dropdown when clicking outside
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

  // 2. Handle select option
  const handleSelect = (city: string) => {
    onChange(city);
    setIsOpen(false); // 👈 Y-tsedd hna
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full flex-col items-start px-4 py-2 text-left"
      >
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          DESTINATION
        </span>
        <span className="text-sm font-semibold text-gray-800">
          {value || "Choose destination"}
        </span>
      </button>

      {/* Dropdown List */}
     {isOpen && (
  <div
    className="
      absolute
      left-0
      top-full
      z-50
      mt-3
      w-[320px]
      overflow-hidden
      rounded-[26px]
      border
      border-[#ECE7DE]
      bg-white
      shadow-[0_25px_70px_rgba(0,0,0,.15)]
      animate-in
      fade-in
      zoom-in-95
      duration-200
    "
  >
    <div className="max-h-[320px] overflow-y-auto p-2">

      {CITIES.map((city) => (

        <button
          key={city}
          type="button"
          onClick={() => handleSelect(city)}
          className="
            flex
            w-full
            items-center
            gap-4
            rounded-2xl
            px-4
            py-3
            transition-all
            duration-200
            hover:bg-[#F8F4EE]
            hover:translate-x-1
          "
        >

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              bg-[#F8F2EA]
            "
          >
            <MapPin
              size={18}
              className="text-[#C9956B]"
            />
          </div>

          <div className="flex flex-col text-left">

            <span className="font-semibold text-gray-900">
              {city}
            </span>

            <span className="text-xs text-gray-500">
              Southern Morocco
            </span>

          </div>

        </button>

      ))}

    </div>
  </div>
)}
      
    </div>
  );
}