import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Mail, MapPin, Phone, ShieldCheck, User } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import ProfileSettingsForm from "@/components/profile/ProfileSettingsForm";

export const metadata = {
  title: "My Profile | Sahara Touch",
  description: "Manage your traveler profile, photo, phone number, and city.",
};

export default async function ClientProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/dashboard/profile");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, city, avatar_url, role")
    .eq("id", user.id)
    .single();

  const fullName = profile?.full_name ?? user.user_metadata?.full_name ?? "";
  const phone = profile?.phone ?? user.user_metadata?.phone ?? "";
  const city = profile?.city ?? user.user_metadata?.city ?? "";
  const avatarUrl = profile?.avatar_url ?? "";
  const role = profile?.role ?? "client";
  const email = user.email ?? "";

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#0F3040] px-4 py-8 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-bold text-[#0F3040] hover:border-[#C9956B] transition shadow-2xs"
          >
            <ArrowLeft size={14} className="text-[#C9956B]" />
            <span>Back to Dashboard</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE7DE] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C9956B]">
            <ShieldCheck size={12} />
            {role}
          </span>
        </div>

        <header className="rounded-3xl border border-[#ECE7DE] bg-white p-6 sm:p-7 shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#C9956B]">
            Traveler Account
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040] mt-1">
            My Profile
          </h1>
          <p className="text-xs sm:text-sm text-[#0F3040]/65 mt-1">
            View and update your personal details, contact info, and profile photo on Sahara Touch.
          </p>

          <div className="mt-5 pt-5 border-t border-[#ECE7DE] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2.5 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] px-3.5 py-2.5">
              <User size={14} className="text-[#C9956B] shrink-0" />
              <span className="text-[#0F3040]/55 font-medium">Name:</span>
              <span className="font-bold text-[#0F3040] truncate">
                {fullName || "Not set"}
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] px-3.5 py-2.5">
              <Mail size={14} className="text-[#C9956B] shrink-0" />
              <span className="text-[#0F3040]/55 font-medium">Email:</span>
              <span className="font-bold text-[#0F3040] truncate">
                {email || "Not set"}
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] px-3.5 py-2.5">
              <Phone size={14} className="text-[#C9956B] shrink-0" />
              <span className="text-[#0F3040]/55 font-medium">Phone:</span>
              <span className="font-bold text-[#0F3040] truncate">
                {phone || "Not set"}
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] px-3.5 py-2.5">
              <MapPin size={14} className="text-[#C9956B] shrink-0" />
              <span className="text-[#0F3040]/55 font-medium">City:</span>
              <span className="font-bold text-[#0F3040] truncate">
                {city || "Not set"}
              </span>
            </div>
          </div>
        </header>

        <ProfileSettingsForm
          profile={{
            userId: user.id,
            fullName,
            phone,
            city,
            avatarUrl,
            role,
            email,
          }}
        />
      </div>
    </main>
  );
}