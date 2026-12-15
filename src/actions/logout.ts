"use server";

import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/auth/server";

export async function logout() {
  const supabase = await createServerClient();

  await supabase.auth.signOut();

  redirect("/");
}