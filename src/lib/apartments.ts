import { supabase } from "./supabase";
import type { Apartment } from "@/types/apartment";

export async function getApartments(city?: string): Promise<Apartment[]> {
  let query = supabase.from("apartments").select("*");

  if (city && city.trim() !== "") {
    query = query.ilike("city", `%${city}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return [];
  }

  return data as Apartment[];
}

export async function getApartment(id: string): Promise<Apartment | null> {
  const { data, error } = await supabase
    .from("apartments")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Apartment;
}