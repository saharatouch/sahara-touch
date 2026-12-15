import { createClient } from "@/lib/supabase/server";

export const BLOCKED_ACCOUNT_MESSAGE =
  "تم إيقاف حسابك. يرجى التواصل مع دعم Sahara Touch.";

export async function isUserBlocked(userId: string): Promise<boolean> {
  if (!userId) return false;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("is_blocked")
    .eq("id", userId)
    .single();

  if (error || !data) {
    return false;
  }

  return Boolean(data.is_blocked);
}

export async function assertCurrentUserNotBlocked(): Promise<{
  blocked: boolean;
  userId?: string;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { blocked: false };
  }

  const blocked = await isUserBlocked(user.id);
  return { blocked, userId: user.id };
}