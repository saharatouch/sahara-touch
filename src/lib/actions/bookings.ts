"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { Booking, NewBooking } from "@/types/booking";
import {
  createBooking,
  cancelBooking,
  updateBookingStatus,
} from "@/lib/bookings";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function submitBookingAction(payload: NewBooking) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/bookings/new");
  }

  await createBooking(user.id, payload);
  revalidatePath("/bookings");
  redirect("/bookings/success");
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
}
