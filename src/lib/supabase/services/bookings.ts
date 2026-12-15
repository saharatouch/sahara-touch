// src/lib/supabase/services/bookings.ts
import { createClient } from "@/lib/supabase/server";

export interface AvailabilityCheckResult {
  isAvailable: boolean;
  totalUnits: number;
  bookedUnits: number;
  availableUnits: number;
  reason?: string;
}

export async function checkListingAvailability(
  listingId: string,
  checkIn: string, // YYYY-MM-DD
  checkOut: string // YYYY-MM-DD
): Promise<AvailabilityCheckResult> {
  const supabase = await createClient();

  const { data: listing, error: listingError } = await supabase
    .from("listings")
    .select("id, total_units, is_published, status")
    .eq("id", listingId)
    .single();

  if (listingError || !listing) {
    return {
      isAvailable: false,
      totalUnits: 0,
      bookedUnits: 0,
      availableUnits: 0,
      reason: "Listing not found or inactive.",
    };
  }

  const totalUnits = listing.total_units || 1;

  const { count, error: countError } = await supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("listing_id", listingId)
    .in("status", ["pending", "confirmed", "checked_in"])
    .lt("check_in", checkOut)
    .gt("check_out", checkIn);

  if (countError) {
    return {
      isAvailable: false,
      totalUnits,
      bookedUnits: 0,
      availableUnits: 0,
      reason: "Error checking active bookings.",
    };
  }

  const bookedUnits = count || 0;
  const availableUnits = Math.max(0, totalUnits - bookedUnits);
  const isAvailable = availableUnits > 0;

  return {
    isAvailable,
    totalUnits,
    bookedUnits,
    availableUnits,
    reason: isAvailable ? undefined : "All units are booked for these dates.",
  };
}

export async function getFullyBookedDates(
  listingId: string,
  startDate: string,
  endDate: string
): Promise<string[]> {
  const supabase = await createClient();

  const { data: listing } = await supabase
    .from("listings")
    .select("total_units")
    .eq("id", listingId)
    .single();

  const totalUnits = listing?.total_units || 1;

  const { data: activeBookings } = await supabase
    .from("bookings")
    .select("check_in, check_out")
    .eq("listing_id", listingId)
    .in("status", ["pending", "confirmed", "checked_in"])
    .lt("check_in", endDate)
    .gt("check_out", startDate);

  if (!activeBookings || activeBookings.length === 0) {
    return [];
  }

  const dateCounts: Record<string, number> = {};

  activeBookings.forEach((b) => {
    const curr = new Date(b.check_in);
    const end = new Date(b.check_out);

    while (curr < end) {
      const dateStr = curr.toISOString().split("T")[0];
      dateCounts[dateStr] = (dateCounts[dateStr] || 0) + 1;
      curr.setDate(curr.getDate() + 1);
    }
  });

  return Object.keys(dateCounts).filter(
    (date) => dateCounts[date] >= totalUnits
  );
}

export async function getPartnerBookings(partnerId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      *,
      listings(title, type, price),
      booking_guests(*),
      customer:profiles!bookings_customer_id_fkey(
        id,
        full_name,
        phone,
        city
      )
    `)
    .eq("partner_id", partnerId)
    .order("created_at", { ascending: false });

  if (error) return [];
  return data ?? [];
}