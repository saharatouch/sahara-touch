"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";

export async function cancelBookingAsAdmin(bookingId: string) {
  const user = await requireUser();

  if (user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .update({ status: "cancelled" })
    .eq("id", bookingId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/bookings");
  revalidatePath("/partner/bookings");
  revalidatePath("/dashboard");

  return { success: true };
}