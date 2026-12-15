"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
};

export default function Pagination({
  currentPage = 1,
  totalPages = 6,
  onPageChange,
}: PaginationProps) {
  return (
    <nav aria-label="Pagination" className="py-8">
      <div className="flex items-center justify-center gap-1.5 sm:gap-2">
        {/* Previous Button */}
        <button
          onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="
            flex
            h-8
            w-8
            sm:h-9
            sm:w-9
            items-center
            justify-center
            rounded-full
            border
            border-[#ECE7DE]
            bg-white
            text-[#1D1A17]
            shadow-2xs
            transition-all
            duration-200
            hover:border-[#C9956B]
            hover:text-[#C9956B]
            disabled:opacity-40
            disabled:pointer-events-none
          "
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1;
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              onClick={() => onPageChange?.(page)}
              className={`
                h-8
                w-8
                sm:h-9
                sm:w-9
                rounded-full
                text-xs
                font-medium
                transition-all
                duration-200
                ${
                  isActive
                    ? "bg-[#C9956B] text-white shadow-xs scale-105"
                    : "border border-[#ECE7DE] bg-white text-[#716A63] hover:border-[#C9956B] hover:text-[#C9956B]"
                }
              `}
            >
              {page}
            </button>
          );
        })}

        {/* Next Button */}
        <button
          onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="
            flex
            h-8
            w-8
            sm:h-9
            sm:w-9
            items-center
            justify-center
            rounded-full
            border
            border-[#ECE7DE]
            bg-white
            text-[#1D1A17]
            shadow-2xs
            transition-all
            duration-200
            hover:border-[#C9956B]
            hover:text-[#C9956B]
            disabled:opacity-40
            disabled:pointer-events-none
          "
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
}