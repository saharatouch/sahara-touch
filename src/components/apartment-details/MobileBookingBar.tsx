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
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#ECE7DE] bg-white/95 p-4 backdrop-blur-lg lg:hidden shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xl font-bold text-[#0F3040]">{price} MAD</span>
          <span className="text-xs text-gray-500"> / night</span>
        </div>
        <button
          onClick={handleScrollToBooking}
          className="rounded-xl bg-[#C9956B] px-6 py-3 text-sm font-semibold text-white shadow-md active:scale-95 transition-all hover:bg-[#B8845A]"
        >
          Check Availability
        </button>
      </div>
    </div>
  );
}