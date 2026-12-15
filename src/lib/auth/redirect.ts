import { redirect } from "next/navigation";

import { getProfile } from "./session";
import { ROLES } from "./roles";

export async function redirectByRole() {
  const profile = await getProfile();

  if (!profile) {
    redirect("/login");
  }

  switch (profile.role) {
    case ROLES.PARTNER:
      redirect("/partner/dashboard");

    case ROLES.ADMIN:
      redirect("/admin/dashboard");

    case ROLES.CUSTOMER:
    default:
      redirect("/");
  }
}