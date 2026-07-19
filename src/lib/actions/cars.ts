"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Car } from "@/types/car";

type CarInput = Omit<Car, "id" | "rating" | "reviews_count" | "created_at">;

export async function createCar(input: CarInput) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("cars")
    .insert({ ...input, rating: 0, reviews_count: 0 })
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/cars");
  return data;
}

export async function updateCar(id: string, input: Partial<Car>) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("cars")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/cars");
  return data;
}

export async function deleteCar(id: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("cars").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/cars");
}
