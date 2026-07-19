import { supabase } from "./supabase";
import type { Tour } from "@/types/tour";

export async function getTours(city?: string): Promise<Tour[]> {
  let query = supabase.from("tours").select("*");

  if (city && city.trim() !== "") {
    query = query.ilike("city", `%${city}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return [];
  }

  return data as Tour[];
}

export async function getTour(id: string): Promise<Tour | null> {
  const { data, error } = await supabase
    .from("tours")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Tour;
}