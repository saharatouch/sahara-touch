type PriceBadgeProps = {
  price: number;
  suffix?: string;
  className?: string;
};

export default function PriceBadge({
  price,
  suffix = "/ night",
  className = "",
}: PriceBadgeProps) {
  return (
    <div className={className}>
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        Starting from
      </p>

      <div className="mt-1 flex items-end gap-2">
        <span className="text-3xl font-bold leading-none text-[#C9956B]">
          {price}
        </span>

        <span className="mb-1 text-sm font-medium text-gray-500">
          MAD
        </span>
      </div>

      <p className="mt-1 text-sm text-gray-500">
        {suffix}
      </p>
    </div>
  );
}