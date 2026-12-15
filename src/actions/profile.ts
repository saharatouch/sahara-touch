"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  assertCurrentUserNotBlocked,
  BLOCKED_ACCOUNT_MESSAGE,
} from "@/lib/auth/block-check";

export interface UpdateProfileInput {
  fullName: string;
  phone?: string;
  city?: string;
  businessName?: string;
  avatarUrl?: string | null;
}

export interface UpdateUserProfilePayload {
  full_name?: string | null;
  phone?: string | null;
  city?: string | null;
  avatar_url?: string | null;
  business_name?: string | null;
}

export async function updateMyProfile(input: UpdateProfileInput) {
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

  const fullName = input.fullName.trim();
  if (!fullName) {
    return { error: "الاسم الكامل مطلوب." };
  }

  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const payload: Record<string, string | null> = {
    full_name: fullName,
    phone: input.phone?.trim() || null,
    city: input.city?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  if (input.avatarUrl !== undefined) {
    payload.avatar_url = input.avatarUrl?.trim() || null;
  }

  if (existingProfile?.role === "partner") {
    payload.business_name = input.businessName?.trim() || null;
  }

  const { error: updateError } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", user.id);

  if (updateError) {
    return { error: updateError.message };
  }

  revalidatePath("/dashboard/profile");
  revalidatePath("/partner/profile");
  revalidatePath("/dashboard");
  revalidatePath("/partner/dashboard");
  revalidatePath("/admin/users");

  return { success: true };
}

export async function updateUserProfile(data: UpdateUserProfilePayload) {
  return updateMyProfile({
    fullName: data.full_name ?? "",
    phone: data.phone ?? undefined,
    city: data.city ?? undefined,
    businessName: data.business_name ?? undefined,
    avatarUrl: data.avatar_url,
  });
}