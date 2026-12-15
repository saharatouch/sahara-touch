import { cache } from "react";

import { createServerClient } from "./server";

export const getUser = cache(async () => {
  const supabase = await createServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
});

export const getProfile = cache(async () => {
  const user = await getUser();

  if (!user) {
    return null;
  }

  const supabase = await createServerClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("PROFILE ERROR:", error.message);
    return null;
  }

  return data;
});