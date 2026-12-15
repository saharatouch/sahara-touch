"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Event } from "@/types/event";

type EventInput = Omit<
  Event,
  "id" | "rating" | "reviews_count" | "is_active" | "created_at" | "updated_at"
>;

export async function createEvent(input: EventInput) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("events")
    .insert({
      ...input,
      rating: 0,
      reviews_count: 0,
      is_active: true,
    })
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/events");
  return data;
}

export async function updateEvent(id: string, input: Partial<Event>) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("events")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/events");
  return data;
}

export async function deleteEvent(id: string) {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/events");
}
