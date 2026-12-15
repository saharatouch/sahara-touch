
import { redirectByRole } from "@/lib/auth/redirect";

export default async function AuthRedirectPage() {
  await redirectByRole();

  return null;
}