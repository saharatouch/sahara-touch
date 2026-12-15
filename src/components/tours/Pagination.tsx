"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
};

export default function Pagination({
  currentPage = 1,
  totalPages = 5,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex items-center justify-center gap-1.5 sm:gap-2">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange?.(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ECE7DE] bg-white text-[#1D1A17] transition-all hover:border-[#C9956B] hover:text-[#C9956B] disabled:opacity-40 disabled:hover:border-[#ECE7DE] disabled:hover:text-[#1D1A17] cursor-pointer disabled:cursor-not-allowed shadow-2xs"
        aria-label="Previous Page"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => onPageChange?.(page)}
              className={`h-9 min-w-9 rounded-full px-3 text-xs font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#1D1A17] text-[#F3C78F] shadow-xs font-semibold"
                  : "border border-[#ECE7DE] bg-white text-[#716A63] hover:border-[#C9956B] hover:text-[#1D1A17]"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange?.(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ECE7DE] bg-white text-[#1D1A17] transition-all hover:border-[#C9956B] hover:text-[#C9956B] disabled:opacity-40 disabled:hover:border-[#ECE7DE] disabled:hover:text-[#1D1A17] cursor-pointer disabled:cursor-not-allowed shadow-2xs"
        aria-label="Next Page"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}