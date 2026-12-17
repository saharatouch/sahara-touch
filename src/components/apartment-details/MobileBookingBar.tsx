"use client";

type Props = {
  price: number;
};

export default function MobileBookingBar({ price }: Props) {
  const handleScrollToBooking = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ECE7DE] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-lg lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="font-serif text-base font-bold text-[#0F3040] sm:text-lg">
            {price.toLocaleString()} MAD
          </span>
          <span className="text-[11px] text-gray-500"> / night</span>
        </div>
        <button
          type="button"
          onClick={handleScrollToBooking}
          className="shrink-0 rounded-xl bg-[#C9956B] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#B8845A] active:scale-95"
        >
          Check Availability
        </button>
      </div>
    </div>
  );
}