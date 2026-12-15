import Link from "next/link";
import { UserCircle2 } from "lucide-react";

export default function ProfileButton({
  variant = "client",
  label = "My Profile",
}: {
  variant?: "client" | "partner";
  label?: string;
}) {
  const href = variant === "partner" ? "/partner/profile" : "/dashboard/profile";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#F8F7F4] border border-stone-200 text-xs font-semibold text-[#181A1F] transition shadow-2xs"
    >
      <UserCircle2 size={15} className="text-[#B88256]" />
      <span>{label}</span>
    </Link>
  );
}