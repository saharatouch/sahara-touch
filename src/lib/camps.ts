import { supabase } from "./supabase";
import type { Camp } from "@/types/camp";

export async function getCamps(city?: string): Promise<Camp[]> {
  let query = supabase
    .from("camps")
    .select("*")
    .eq("is_active", true);

  if (city && city.trim() !== "") {
    query = query.ilike("city", `%${city}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return [];
  }

  return data as Camp[];
}

export async function getCamp(id: string): Promise<Camp | null> {
  const { data, error } = await supabase
    .from("camps")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Camp;
}