import { supabase } from "./supabase";
import type { Transfer } from "@/types/transfer";

export async function getTransfers(city?: string): Promise<Transfer[]> {
  let query = supabase.from("transfers").select("*");

  if (city && city.trim() !== "") {
    query = query.or(`from_city.ilike.%${city}%,to_city.ilike.%${city}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return [];
  }

  return data as Transfer[];
}

export async function getTransfer(id: string): Promise<Transfer | null> {
  const { data, error } = await supabase
    .from("transfers")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Transfer;
}