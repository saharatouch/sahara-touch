"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getCars() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("listings")
    .select(`
      *,
      car_details (*),
      listing_images (
        id,
        image_url,
        is_cover,
        sort_order
      )
    `)
    .eq("type", "car")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching cars:", error);
    return [];
  }

  // Format images and nested car details cleanly for the UI
  return data.map((item) => ({
    ...item,
    car_details: item.car_details?.[0] || item.car_details || {},
    images: item.listing_images
      ?.sort((a: any, b: any) => (b.is_cover ? 1 : 0) - (a.is_cover ? 1 : 0))
      .map((img: any) => img.image_url) || [],
  }));
}

export async function deleteCarListing(listingId: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("listings")
    .delete()
    .eq("id", listingId);

  if (error) throw error;
  revalidatePath("/cars");
}