"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  assertCurrentUserNotBlocked,
  BLOCKED_ACCOUNT_MESSAGE,
} from "@/lib/auth/block-check";

export async function markNotificationAsRead(notificationId: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "غير مصرح لك بالوصول" };
  }

  const { blocked } = await assertCurrentUserNotBlocked();
  if (blocked) {
    return { error: BLOCKED_ACCOUNT_MESSAGE };
  }

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("id", notificationId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/partner/dashboard");
  revalidatePath("/partner/bookings");
  return { success: true };
}

export async function markAllNotificationsAsRead() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "غير مصرح لك بالوصول" };
  }

  const { blocked } = await assertCurrentUserNotBlocked();
  if (blocked) {
    return { error: BLOCKED_ACCOUNT_MESSAGE };
  }

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", user.id)
    .eq("is_read", false);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/partner/dashboard");
  revalidatePath("/partner/bookings");
  return { success: true };
}