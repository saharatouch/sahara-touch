import { redirect } from "next/navigation";

import { getProfile } from "./session";

export async function requireUser() {
  const profile = await getProfile();

  if (!profile) {
    redirect("/login");
  }

  return profile;
}

export async function requirePartner() {
  const profile = await requireUser();

  if (profile.role !== "partner") {
    redirect("/");
  }

  return profile;
}

export async function requireAdmin() {
  const profile = await requireUser();

  if (profile.role !== "admin") {
    redirect("/");
  }

  return profile;
}