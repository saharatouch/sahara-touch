import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle, Calendar, User, ShieldCheck, Clock } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { createClient } from "@/lib/supabase/server";

interface BookingSuccessPageProps {
  searchParams: Promise<{ ref?: string }>;
}

export const metadata = {
  title: "Booking Confirmed | Sahara Touch",
  description: "Your reservation request has been submitted successfully.",
};

export default async function BookingSuccessPage({ searchParams }: BookingSuccessPageProps) {
  const { ref } = await searchParams;

  if (!ref) {
    redirect("/dashboard");
  }

  const supabase = await createClient();

  const { data: booking, error } = await supabase
    .from("bookings")
    .select(`
      *,
      listings(
        title,
        address,
        type,
        listing_images(image_url, is_cover)
      ),
      booking_guests(*)
    `)
    .eq("booking_number", ref)
    .maybeSingle();

  if (error || !booking) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-16">
          <STContainer>
            <div className="mx-auto max-w-lg rounded-3xl border border-[#ECE7DE] bg-white p-8 text-center shadow-sm">
              <h1 className="text-2xl font-bold text-[#0F3040]">Booking Not Found</h1>
              <p className="mt-2 text-sm text-gray-600">
                We couldn&apos;t find a reservation matching reference{" "}
                <span className="font-semibold text-[#0F3040]">{ref}</span>.
              </p>
              <Link
                href="/dashboard"
                className="mt-6 inline-block rounded-xl bg-[#0F3040] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0A222E]"
              >
                Go to Dashboard
              </Link>
            </div>
          </STContainer>
        </main>
      </>
    );
  }

  const guest = booking.booking_guests?.[0] || {};
  const coverImage =
    booking.listings?.listing_images?.find((img: any) => img.is_cover)?.image_url ||
    booking.listings?.listing_images?.[0]?.image_url ||
    "/images/placeholder.jpg";

  const currency = booking.currency || "MAD";
  const serviceFee = Number(booking.service_fee || 0);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="size-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-[#0F3040]">Booking Submitted</h1>
              <p className="mt-2 text-sm text-gray-600">
                Your reservation has been submitted. The partner will review and confirm your booking shortly.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#ECE4D8] bg-white shadow-xl">
              <div className="flex flex-col justify-between gap-3 bg-[#0F3040] px-6 py-4 text-white sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9956B]">
                    Booking Reference
                  </span>
                  <p className="text-lg font-black tracking-wider text-white">
                    {booking.booking_number}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300">
                  <Clock size={14} />
                  <span>Status: Pending Review</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-b border-[#ECE7DE] p-6 sm:flex-row sm:items-center">
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#FAF8F5]">
                  <img
                    src={coverImage}
                    alt={booking.listings?.title || "Reservation"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9956B]">
                    {booking.listings?.type || "Reservation"}
                  </span>
                  <h2 className="text-lg font-bold text-[#0F3040]">
                    {booking.listings?.title || "Réservation Sahara Touch"}
                  </h2>
                  {booking.listings?.address && (
                    <p className="mt-0.5 text-xs text-gray-500">
                      {booking.listings.address}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
                <div className="flex items-start gap-3 text-xs">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C9956B]">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F3040]">Period</p>
                    <p className="mt-0.5 text-gray-600">
                      From <span className="font-semibold text-[#0F3040]">{booking.check_in}</span> to{" "}
                      <span className="font-semibold text-[#0F3040]">{booking.check_out}</span>
                    </p>
                    <p className="mt-0.5 font-medium text-[#C9956B]">
                      {booking.nights} {booking.listings?.type === "car" ? "day(s)" : "night(s)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C9956B]">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F3040]">Guest Details</p>
                    <p className="mt-0.5 font-medium text-[#0F3040]">
                      {guest.full_name || "Sahara Touch Guest"}
                    </p>
                    <p className="text-gray-500">
                      {booking.adults} Adult(s) {booking.children ? `, ${booking.children} Child(ren)` : ""}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-[#ECE7DE] bg-[#FAF8F5] p-6">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                  Price Summary
                </h3>

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#0F3040]">
                      {booking.subtotal} {currency}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Commission plateforme</span>
                    <span className="font-semibold text-[#0F3040]">
                      {serviceFee === 0 ? "0 DH" : `${serviceFee} ${currency}`}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-[#ECE7DE] pt-2 text-base font-extrabold text-[#0F3040]">
                    <span>Total Amount</span>
                    <span className="text-[#C9956B]">
                      {booking.total_price} {currency}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 border-t border-[#ECE7DE] bg-white p-4 text-center text-xs text-gray-400">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span>Instant Confirmation &amp; Secure Process</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/dashboard"
                className="rounded-xl bg-[#0F3040] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#0A222E]"
              >
                View My Bookings
              </Link>
              <Link
                href="/"
                className="rounded-xl border border-[#ECE7DE] bg-white px-6 py-3 text-center font-semibold text-[#0F3040] transition hover:bg-[#FAF8F5]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </STContainer>
      </main>
    </>
  );
}