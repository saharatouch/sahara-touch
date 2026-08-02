import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import BookingForm from "@/components/booking/BookingForm";
import type { ListingType } from "@/types/listing";

type Props = {
  searchParams: Promise<{
    id?: string;
    type?: string;
    price?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
};

function isListingType(value: string): value is ListingType {
  return ["apartment", "car", "camp", "event", "tour", "transfer"].includes(value);
}

function toDateInputValue(value?: string): string {
  if (!value) return "";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export default async function NewBookingPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  if (!params.id || !params.type || !params.price || !isListingType(params.type)) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen flex items-center justify-center">
          <h1 className="text-2xl font-bold">
            Invalid booking request.
          </h1>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>

          <h1 className="mb-8 text-4xl font-bold">
            Complete your booking
          </h1>

          <BookingForm
            listingId={params.id}
            listingType={params.type}
            price={Number(params.price)}
            initialCheckIn={toDateInputValue(params.checkIn)}
            initialCheckOut={toDateInputValue(params.checkOut)}
            initialGuests={Math.max(1, Number(params.guests) || 1)}
          />

        </STContainer>
      </main>
    </>
  );
}
