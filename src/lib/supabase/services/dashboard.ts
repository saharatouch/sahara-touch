import { createClient } from "@/lib/supabase/server";

import type {
  PartnerDashboardStats,
  PartnerRecentBooking,
} from "@/types/dashboard";

export async function getPartnerDashboard(
  partnerId: string
): Promise<PartnerDashboardStats> {
  const supabase = await createClient();

  const { count: listings } = await supabase
    .from("listings")
    .select("*", {
      head: true,
      count: "exact",
    })
    .eq("owner_id", partnerId);

  const { count: activeListings } = await supabase
    .from("listings")
    .select("*", {
      head: true,
      count: "exact",
    })
    .eq("owner_id", partnerId)
    .eq("is_published", true);

  const { count: bookings } = await supabase
    .from("bookings")
    .select("*", {
      head: true,
      count: "exact",
    })
    .eq("partner_id", partnerId);

  const { data: payments } = await supabase
    .from("payments")
    .select("amount")
    .eq("status", "paid");

  const revenue =
    payments?.reduce(
      (sum, payment) => sum + Number(payment.amount ?? 0),
      0
    ) ?? 0;

  const { data: reviews } = await supabase
    .from("reviews")
    .select("rating")
    .eq("user_id", partnerId);

  const averageRating =
    reviews && reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) => sum + Number(review.rating ?? 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  return {
    listings: listings ?? 0,
    activeListings: activeListings ?? 0,
    bookings: bookings ?? 0,
    revenue,
    averageRating,
  };
}

export async function getPartnerRecentBookings(
  partnerId: string,
  limit = 5
): Promise<PartnerRecentBooking[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      id,
      booking_number,
      status,
      check_in,
      check_out,
      nights,
      adults,
      children,
      total_price,
      currency,

      listing:listings (
        title
      ),

      customer:profiles!bookings_customer_id_fkey (
        full_name,
        avatar_url
      )
    `)
    .eq("partner_id", partnerId)
    .order("created_at", {
      ascending: false,
    })
    .limit(limit);

  if (error) {
    console.error(
      "PARTNER DASHBOARD - RECENT BOOKINGS:",
      error.message
    );

    return [];
  }

  return (data ?? []).map((booking) => ({
    id: booking.id,
    booking_number: booking.booking_number,
    status: booking.status,
    check_in: booking.check_in,
    check_out: booking.check_out,
    nights: booking.nights ?? 0,
    adults: booking.adults ?? 0,
    children: booking.children ?? 0,
    total_price: Number(booking.total_price ?? 0),
    currency: booking.currency ?? "MAD",

    listing: Array.isArray(booking.listing)
      ? booking.listing[0] ?? null
      : booking.listing ?? null,

    customer: Array.isArray(booking.customer)
      ? booking.customer[0] ?? null
      : booking.customer ?? null,
  }));
}