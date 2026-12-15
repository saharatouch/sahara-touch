import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import BookingForm from "@/components/booking/BookingForm";
import type { ListingType } from "@/types/listing";

type Props = {
  searchParams: Promise<{
    id?: string;
    type?: string;
    price?: string;
    currency?: string;
    partnerId?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    days?: string;
    subtotal?: string;
    commission?: string;
    total?: string;
    pickupTime?: string;
    returnTime?: string;
  }>;
};

function isListingType(value: string): value is ListingType {
  return ["apartment", "car", "camp", "event", "tour", "transfer"].includes(
    value
  );
}

function toDateInputValue(value?: string): string {
  if (!value) return "";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function toSafeNumber(value?: string): number | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : undefined;
}

function toSafeTime(value?: string): string | undefined {
  if (!value || typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(trimmed) ? trimmed : undefined;
}

export default async function NewBookingPage({ searchParams }: Props) {
  const params = await searchParams;

  const parsedPrice = toSafeNumber(params.price);

  if (
    !params.id ||
    !params.type ||
    parsedPrice === undefined ||
    !isListingType(params.type)
  ) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4">
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3040]">
              Invalid booking request.
            </h1>
          </div>
        </main>
      </>
    );
  }

  const safeCurrency =
    typeof params.currency === "string" && params.currency.trim().length > 0
      ? params.currency.trim()
      : "MAD";

  const safePartnerId =
    typeof params.partnerId === "string" && params.partnerId.trim().length > 0
      ? params.partnerId.trim()
      : null;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <h1 className="mb-8 text-4xl font-bold text-[#0F3040]">
            Complete your booking
          </h1>

          <BookingForm
            listingId={params.id.trim()}
            listingType={params.type}
            price={parsedPrice}
            currency={safeCurrency}
            partnerId={safePartnerId}
            initialCheckIn={toDateInputValue(params.checkIn)}
            initialCheckOut={toDateInputValue(params.checkOut)}
            initialGuests={Math.max(1, toSafeNumber(params.guests) ?? 1)}
            initialDays={toSafeNumber(params.days)}
            initialSubtotal={toSafeNumber(params.subtotal)}
            initialCommission={toSafeNumber(params.commission)}
            initialTotal={toSafeNumber(params.total)}
            pickupTime={toSafeTime(params.pickupTime)}
            returnTime={toSafeTime(params.returnTime)}
          />
        </STContainer>
      </main>
    </>
  );
}