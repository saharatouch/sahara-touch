import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import PartnerHeader from "@/components/partner/PartnerHeader";
import ProfileSettingsForm from "@/components/profile/ProfileSettingsForm";

export const metadata = {
  title: "Partner Profile | Sahara Touch Partner",
  description: "Manage your partner photo, business name, contact phone, and city.",
};

export default async function PartnerProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/partner/profile");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, city, business_name, avatar_url, role")
    .eq("id", user.id)
    .single();

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <Link
          href="/partner/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#181A1F] transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Partner Dashboard</span>
        </Link>
      </div>

      <PartnerHeader
        title="Partner Profile"
        description="Update your photo, business details, phone number, and city."
      />

      <div className="max-w-3xl">
        <ProfileSettingsForm
          profile={{
            userId: user.id,
            fullName: profile?.full_name ?? user.user_metadata?.full_name ?? "",
            phone: profile?.phone ?? user.user_metadata?.phone ?? "",
            city: profile?.city ?? user.user_metadata?.city ?? "",
            businessName: profile?.business_name ?? "",
            avatarUrl: profile?.avatar_url ?? "",
            role: profile?.role ?? "partner",
            email: user.email ?? "",
          }}
        />
      </div>
    </div>
  );
}