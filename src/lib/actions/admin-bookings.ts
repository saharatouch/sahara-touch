"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";

export type AdminBookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export async function updateBookingStatusAsAdmin(
  bookingId: string,
  status: AdminBookingStatus
) {
  const user = await requireUser();

  if (user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/bookings");
  revalidatePath("/partner/bookings");
  revalidatePath("/dashboard");

  return { success: true };
}