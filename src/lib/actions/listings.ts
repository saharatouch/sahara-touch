"use server";

import { supabase } from "@/lib/supabase";
import type { Listing } from "@/types/listing";

export async function createListing(
  listing: Omit<
    Listing,
    | "id"
    | "rating"
    | "reviews_count"
    | "created_at"
  >
) {
  const { data, error } = await supabase
    .from("listings")
    .insert({
      ...listing,
      rating: 0,
      reviews_count: 0,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateListing(
  id: string,
  listing: Partial<Listing>
) {
  const { data, error } = await supabase
    .from("listings")
    .update(listing)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteListing(id: string) {
  const { error } = await supabase
    .from("listings")
    .delete()
    .eq("id", id);

  if (error) throw error;
}