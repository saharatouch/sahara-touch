"use client";

import { useRef, useState, useTransition } from "react";
import {
  User,
  Phone,
  MapPin,
  Building2,
  CheckCircle2,
  Camera,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { updateMyProfile } from "@/actions/profile";

export interface EditableProfileData {
  userId: string;
  fullName: string;
  phone: string;
  city: string;
  businessName?: string;
  avatarUrl?: string;
  role: "client" | "partner" | "admin" | string;
  email?: string;
}

export default function ProfileSettingsForm({
  profile,
}: {
  profile: EditableProfileData;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [city, setCity] = useState(profile.city);
  const [businessName, setBusinessName] = useState(profile.businessName ?? "");
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl ?? "");
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const isPartner = profile.role === "partner";

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatusMessage({
        type: "error",
        text: "يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).",
      });
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "حجم الصورة يجب ألا يتجاوز 3 ميغابايت.",
      });
      return;
    }

    setUploadingAvatar(true);
    setStatusMessage(null);

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${profile.userId}/avatar-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data: publicData } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      const newPublicUrl = publicData.publicUrl;
      setAvatarUrl(newPublicUrl);

      // حفظ الرابط مباشرة في profiles حتى لا يضيع إذا لم يضغط المستخدم Save
      const saveRes = await updateMyProfile({
        fullName: fullName.trim() || profile.fullName || "User",
        phone,
        city,
        businessName: isPartner ? businessName : undefined,
        avatarUrl: newPublicUrl,
      });

      if (saveRes?.error) {
        throw new Error(saveRes.error);
      }

      setStatusMessage({
        type: "success",
        text: "تم رفع الصورة الشخصية وحفظها بنجاح.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "تعذر رفع الصورة، حاول مرة أخرى.",
      });
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);

    startTransition(async () => {
      const result = await updateMyProfile({
        fullName,
        phone,
        city,
        businessName: isPartner ? businessName : undefined,
        avatarUrl: avatarUrl || null,
      });

      if (result?.error) {
        setStatusMessage({ type: "error", text: result.error });
      } else {
        setStatusMessage({
          type: "success",
          text: "Profile details updated successfully.",
        });
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-[#ECE7DE] p-6 sm:p-8 shadow-2xs space-y-6"
    >
      {/* Header + Avatar Upload */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
        <div className="flex items-center gap-4">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName || "Profile photo"}
                className="h-20 w-20 rounded-3xl object-cover border border-[#ECE7DE] bg-[#F8F7F4]"
              />
            ) : (
              <div className="h-20 w-20 rounded-3xl bg-[#F8F7F4] border border-[#ECE7DE] flex items-center justify-center text-[#B88256]">
                <User size={30} />
              </div>
            )}

            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1.5 -right-1.5 h-8 w-8 rounded-xl bg-[#B88256] hover:bg-[#A47148] text-white flex items-center justify-center shadow-sm transition disabled:opacity-60"
              title="Change profile photo"
            >
              {uploadingAvatar ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Camera size={14} />
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#181A1F]">
              Personal & Contact Details
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Upload a clear photo and keep your contact details up to date.
            </p>
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 text-xs font-semibold text-[#B88256] hover:underline disabled:opacity-60"
            >
              {uploadingAvatar ? "Uploading photo..." : "Upload new photo"}
            </button>
          </div>
        </div>

        <span className="self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase bg-[#F8F7F4] border border-stone-200 text-[#B88256]">
          {profile.role}
        </span>
      </div>

      {profile.email && (
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={profile.email}
            disabled
            className="w-full rounded-xl border border-stone-200 bg-[#F8F7F4] px-3.5 py-3 text-sm text-stone-500 cursor-not-allowed"
          />
        </div>
      )}

      {isPartner && (
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">
            Business Name
          </label>
          <div className="relative">
            <Building2
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="text"
              placeholder="Sahara Stays & Tours"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#181A1F] outline-none focus:border-[#B88256]"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-stone-700 mb-1">
          Full Name
        </label>
        <div className="relative">
          <User
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            type="text"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#181A1F] outline-none focus:border-[#B88256]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">
            Phone Number
          </label>
          <div className="relative">
            <Phone
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="tel"
              placeholder="+212 6XX XXX XXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#181A1F] outline-none focus:border-[#B88256]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">
            City
          </label>
          <div className="relative">
            <MapPin
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              type="text"
              placeholder="Laayoune"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#181A1F] outline-none focus:border-[#B88256]"
            />
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`flex items-center gap-2 rounded-xl p-3 text-xs font-medium border ${
            statusMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {statusMessage.type === "success" && <CheckCircle2 size={15} />}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={isPending || uploadingAvatar}
          className="px-5 py-3 rounded-xl bg-[#B88256] hover:bg-[#A47148] text-white text-xs sm:text-sm font-bold transition disabled:opacity-60"
        >
          {isPending ? "Saving Changes..." : "Save Profile"}
        </button>
      </div>
    </form>
  );
}