type BookingSummaryProps = {
  title: string;
  type: string;
  price: number;
  checkIn: string;
  checkOut: string;
  guests: number;
};

export default function BookingSummary({
  title,
  type,
  price,
  checkIn,
  checkOut,
  guests,
}: BookingSummaryProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{type}</p>
      <div className="mt-4 space-y-3 border-t pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Check-in</span>
          <span className="font-medium">{checkIn}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Check-out</span>
          <span className="font-medium">{checkOut}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Guests</span>
          <span className="font-medium">{guests}</span>
        </div>
        <div className="flex justify-between border-t pt-3">
          <span className="font-semibold">Total</span>
          <span className="text-xl font-bold text-[#C9A96E]">{price} MAD</span>
        </div>
      </div>
    </div>
  );
}
