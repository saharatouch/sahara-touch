"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Camp } from "@/types/camp";

type CampInput = Omit<
  Camp,
  "id" | "rating" | "reviews_count" | "is_active" | "created_at" | "updated_at"
>;

export async function createCamp(input: CampInput) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("camps")
    .insert({
      ...input,
      rating: 0,
      reviews_count: 0,
      is_active: true,
    })
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/camps");
  return data;
}

export async function updateCamp(id: string, input: Partial<Camp>) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("camps")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/camps");
  return data;
}

export async function deleteCamp(id: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("camps").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/camps");
}
