"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { Booking, NewBooking } from "@/types/booking";
import {
  createBooking,
  cancelBooking,
  updateBookingStatus,
} from "@/lib/bookings";
import { checkListingAvailability } from "@/lib/supabase/services/bookings";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function submitBookingAction(payload: NewBooking) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/bookings/new");
  }

  // 1. التحقق من التوفر عبر خدمة محرك الحجوزات قبل إدراج الحجز
  const availability = await checkListingAvailability(
    payload.listing_id,
    payload.check_in,
    payload.check_out
  );

  if (!availability.isAvailable) {
    return {
      success: false,
      error: availability.reason || "Dates selected are fully booked.",
    };
  }

  // 2. إنشاء الحجز في قاعدة البيانات
  const booking = await createBooking(user.id, payload);

  revalidatePath("/bookings");
  revalidatePath("/partner/bookings");

  // 3. التوجيه لصفحة النجاح حاملة رقم الحجز أو الـ Ref
  redirect(`/bookings/success?ref=${booking.booking_number || booking.id}`);
}

export async function cancelBookingAction(id: string) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  await cancelBooking(id);
  revalidatePath("/bookings");
  revalidatePath(`/bookings/${id}`);
  revalidatePath("/partner/bookings");

  return { success: true };
}

export async function updateBookingStatusAction(
  id: string,
  status: Booking["status"]
) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  await updateBookingStatus(id, status);
  revalidatePath("/partner/bookings");
  revalidatePath("/bookings");

  return { success: true };
}