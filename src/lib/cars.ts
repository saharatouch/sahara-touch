import { supabase } from "./supabase";
import type { Car } from "@/types/car";

export async function getCars(city?: string): Promise<Car[]> {
  let query = supabase.from("cars").select("*");

  if (city && city.trim() !== "") {
    query = query.ilike("city", `%${city}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return [];
  }

  return data as Car[];
}

export async function getCar(id: string): Promise<Car | null> {
  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Car;
}