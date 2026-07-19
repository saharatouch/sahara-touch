"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Transport } from "@/types/transport";

type TransportInput = Omit<
  Transport,
  "id" | "rating" | "reviews_count" | "is_active" | "created_at" | "updated_at"
>;

export async function createTransport(input: TransportInput) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("transport_services")
    .insert({
      ...input,
      rating: 0,
      reviews_count: 0,
      is_active: true,
    })
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/transport");
  return data;
}

export async function updateTransport(id: string, input: Partial<Transport>) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("transport_services")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/transport");
  return data;
}

export async function deleteTransport(id: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("transport_services")
    .delete()
    .eq("id", id);
  if (error) throw error;
  revalidatePath("/transport");
}
