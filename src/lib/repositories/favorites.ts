import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export async function isFavorite(
  listingId: string,
  userId: string
) {
  const { data } = await supabase
    .from("favorites")
    .select("id")
    .eq("listing_id", listingId)
    .eq("user_id", userId)
    .maybeSingle();

  return !!data;
}

export async function addFavorite(
  listingId: string,
  userId: string
) {
  return await supabase
    .from("favorites")
    .insert({
      listing_id: listingId,
      user_id: userId,
    });
}

export async function removeFavorite(
  listingId: string,
  userId: string
) {
  return await supabase
    .from("favorites")
    .delete()
    .eq("listing_id", listingId)
    .eq("user_id", userId);
}