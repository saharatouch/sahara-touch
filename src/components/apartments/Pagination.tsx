"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
};

export default function Pagination({
  currentPage = 1,
  totalPages = 6,
}: PaginationProps) {
  return (
    <section className="pb-24">

      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6">

        <button
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            border-[#ECE7DE]
            bg-white
            transition
            hover:border-[#C9956B]
            hover:text-[#C9956B]
          "
        >
          <ChevronLeft size={18} />
        </button>

        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1;

          return (
            <button
              key={page}
              className={`h-11 min-w-[44px] rounded-xl px-4 text-sm font-semibold transition ${
                page === currentPage
                  ? "bg-[#C9956B] text-white"
                  : "border border-[#ECE7DE] bg-white text-gray-700 hover:border-[#C9956B] hover:text-[#C9956B]"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            border-[#ECE7DE]
            bg-white
            transition
            hover:border-[#C9956B]
            hover:text-[#C9956B]
          "
        >
          <ChevronRight size={18} />
        </button>

      </div>

    </section>
  );
}