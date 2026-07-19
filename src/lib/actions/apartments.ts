"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Apartment } from "@/types/apartment";

type ApartmentInput = Omit<Apartment, "id" | "rating" | "reviews_count" | "created_at">;

export async function createApartment(input: ApartmentInput) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("apartments")
    .insert({ ...input, rating: 0, reviews_count: 0 })
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/apartments");
  return data;
}

export async function updateApartment(id: string, input: Partial<Apartment>) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("apartments")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/apartments");
  return data;
}

export async function deleteApartment(id: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("apartments").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/apartments");
}
