import { supabase } from "./supabase";
import { createServerSupabaseClient } from "./supabase/server";
import type { Listing } from "@/types/listing";

export async function getListings() {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Listing[];
}

export async function getListing(id: string) {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Listing;
}
export async function getPartnerListings(ownerId: string) {
  const serverSupabase = await createServerSupabaseClient();
  const { data, error } = await serverSupabase
    .from("listings")
    .select("*")
    .eq("owner_id", ownerId)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Listing[];
}
