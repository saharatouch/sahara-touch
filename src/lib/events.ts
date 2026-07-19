import { supabase } from "./supabase";
import type { Event } from "@/types/event";

export async function getEvents(city?: string): Promise<Event[]> {
  let query = supabase
    .from("events")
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

  return data as Event[];
}

export async function getEvent(id: string): Promise<Event | null> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Event;
}