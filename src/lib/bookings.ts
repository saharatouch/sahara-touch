import type { Booking, NewBooking } from "@/types/booking";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getUserBookings(userId: string): Promise<Booking[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Booking[];
}

export async function getBooking(id: string): Promise<Booking | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Booking;
}

export async function getPartnerBookings(ownerId: string): Promise<Booking[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*, listings!inner(owner_id)")
    .eq("listings.owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Booking[];
}

export async function createBooking(
  userId: string,
  payload: NewBooking
): Promise<Booking | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      listing_id: payload.listing_id,
      user_id: userId,
      check_in: payload.check_in,
      check_out: payload.check_out,
      guests: payload.guests,
      total_price: payload.total_price,
      note: payload.note ?? null,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Booking;
}

export async function updateBookingStatus(
  id: string,
  status: Booking["status"]
): Promise<void> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error(error);
    throw error;
  }
}

export async function cancelBooking(id: string): Promise<void> {
  await updateBookingStatus(id, "cancelled");
}
