type BookingCardProps = {
  id: string;
  title: string;
  type: string;
  status: string;
  totalPrice: number;
  createdAt: string;
};

export default function BookingCard({
  title,
  type,
  status,
  totalPrice,
}: BookingCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{type}</p>
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
          {status}
        </span>
      </div>
      <p className="mt-3 text-lg font-bold text-[#C9A96E]">{totalPrice} MAD</p>
    </div>
  );
}
