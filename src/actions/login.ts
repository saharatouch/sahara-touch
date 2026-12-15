"use server";

import { redirectByRole } from "@/lib/auth/redirect";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/auth/server";

export async function login(email: string, password: string) {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unable to load user.");
  }

  // Query database profile to check the secret role stored safely in DB
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = profile?.role || "client";

  // Role Routing Logic
  switch (role) {
    case "admin":
      redirect("/admin/dashboard");

    case "partner":
      await redirectByRole();
      redirect("/partner/dashboard");

    default:
      redirect("/dashboard");
  }
}