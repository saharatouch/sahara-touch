import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { XCircle } from "lucide-react";

export default function BookingCancelPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <div className="mx-auto max-w-lg text-center">
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-red-100">
              <XCircle className="size-8 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold">Booking Cancelled</h1>
            <p className="mt-3 text-muted-foreground">
              Your booking has been cancelled. You can browse other listings or
              create a new booking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/"
                className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
              >
                Browse Listings
              </Link>
              <Link
                href="/bookings"
                className="rounded-xl border px-6 py-3 font-semibold transition hover:bg-muted"
              >
                My Bookings
              </Link>
            </div>
          </div>
        </STContainer>
      </main>
    </>
  );
}
