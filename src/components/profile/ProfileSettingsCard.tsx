"use client";

import { useState, useTransition } from "react";
import { Camera, CheckCircle2, Phone, User } from "lucide-react";
import { updateUserProfile } from "@/actions/profile";

interface ProfileFormData {
  full_name?: string | null;
  phone?: string | null;
  city?: string | null;
  avatar_url?: string | null;
  business_name?: string | null;
  bio?: string | null;
  role?: string | null;
}

export default function ProfileSettingsCard({
  initialProfile,
}: {
  initialProfile: ProfileFormData;
}) {
  const isPartner = initialProfile.role === "partner";

  const [fullName, setFullName] = useState(initialProfile.full_name ?? "");
  const [phone, setPhone] = useState(initialProfile.phone ?? "");
  const [city, setCity] = useState(initialProfile.city ?? "");
  const [avatarUrl, setAvatarUrl] = useState(initialProfile.avatar_url ?? "");
  const [businessName, setBusinessName] = useState(
    initialProfile.business_name ?? ""
  );
  const [bio, setBio] = useState(initialProfile.bio ?? "");

  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setErrorMsg(null);

    startTransition(async () => {
      const res = await updateUserProfile({
        full_name: fullName,
        phone,
        city,
        ...(isPartner
          ? {
              avatar_url: avatarUrl,
              business_name: businessName,
              bio,
            }
          : {}),
      });

      if (res?.error) {
        setErrorMsg(res.error);
      } else {
        setMessage("Profile updated successfully.");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-5"
    >
      <div className="flex items-center justify-between gap-4 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3.5">
          {isPartner && avatarUrl ? (
            <img
              src={avatarUrl}
              alt={fullName || "Partner"}
              className="w-14 h-14 rounded-full object-cover border border-stone-200 shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#F8F7F4] border border-stone-200 flex items-center justify-center text-[#B88256] shrink-0">
              <User size={22} />
            </div>
          )}
          <div>
            <h2 className="text-base font-bold text-[#181A1F]">
              {isPartner ? "Partner Profile & Info" : "Client Profile"}
            </h2>
            <p className="text-xs text-stone-500">
              {isPartner
                ? "Update your profile photo, business details, and contact info."
                : "Keep your phone number and contact details up to date."}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <Phone
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+212 6XX XXX XXX"
              className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 pl-9 pr-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Laayoune"
            className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
          />
        </div>

        {isPartner && (
          <>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Business / Agency Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Sahara Camp / Car Rental"
                className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Profile Photo URL
              </label>
              <div className="relative">
                <Camera
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://.../avatar.jpg"
                  className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 pl-9 pr-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                About / Partner Bio
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell travelers about your experience, services, and hospitality..."
                className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#181A1F] focus:outline-none focus:border-[#B88256]"
              />
            </div>
          </>
        )}
      </div>

      {errorMsg && (
        <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
      )}
      {message && (
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 size={14} />
          {message}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="px-5 py-2.5 rounded-xl bg-[#B88256] text-white text-xs font-semibold hover:bg-[#9E6E46] disabled:opacity-60 transition"
        >
          {isPending ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </form>
  );
}