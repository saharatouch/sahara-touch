"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";

export async function toggleUserBlockedStatus(
  targetUserId: string,
  nextBlockedState: boolean
) {
  const currentUser = await requireUser();

  if (currentUser.role !== "admin") {
    return { error: "Unauthorized" };
  }

  if (!targetUserId || targetUserId === currentUser.id) {
    return { error: "Cannot change block status for your own account." };
  }

  const supabase = await createClient();

  const { data: targetProfile, error: fetchError } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", targetUserId)
    .single();

  if (fetchError || !targetProfile) {
    return { error: "User profile not found." };
  }

  if (targetProfile.role === "admin") {
    return { error: "Admin accounts cannot be blocked here." };
  }

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      is_blocked: nextBlockedState,
      updated_at: new Date().toISOString(),
    })
    .eq("id", targetUserId);

  if (updateError) {
    return { error: updateError.message };
  }

  revalidatePath("/admin/users");
  return { success: true };
}