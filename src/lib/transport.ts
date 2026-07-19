import { supabase } from "./supabase";
import type { Transport } from "@/types/transport";

export async function getTransportServices(city?: string): Promise<Transport[]> {
  let query = supabase
    .from("transport_services")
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

  return data as Transport[];
}

export async function getTransport(id: string): Promise<Transport | null> {
  const { data, error } = await supabase
    .from("transport_services")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Transport;
}