"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, X, User as UserIcon } from "lucide-react";
import ToggleBlockUserButton from "@/components/admin/ToggleBlockUserButton";

export interface AdminUserProfileItem {
  id: string;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  role: string;
  business_name?: string | null;
  avatar_url?: string | null;
  is_blocked?: boolean | null;
}

export default function AdminUsersInteractiveList({
  users,
}: {
  users: AdminUserProfileItem[];
}) {
  const [selectedUser, setSelectedUser] = useState<AdminUserProfileItem | null>(
    null
  );

  if (users.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-[#ECE7DE] p-10 text-center text-sm text-stone-500">
        No accounts found for this filter.
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {users.map((profile) => {
          const isBlocked = Boolean(profile.is_blocked);
          const isPartner = profile.role === "partner";
          const displayName =
            profile.business_name || profile.full_name || "Unnamed User";

          return (
            <article
              key={profile.id}
              onClick={() => setSelectedUser(profile)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedUser(profile);
                }
              }}
              className="rounded-2xl bg-white border border-[#ECE7DE] hover:border-[#B88256]/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs cursor-pointer transition"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={displayName}
                    className="h-12 w-12 rounded-2xl object-cover border border-[#ECE7DE] shrink-0"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-2xl bg-[#F8F7F4] border border-[#ECE7DE] flex items-center justify-center text-[#B88256] shrink-0">
                    <UserIcon size={20} />
                  </div>
                )}

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm sm:text-base font-bold text-[#0F3040] truncate">
                      {displayName}
                    </h2>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase border ${
                        isPartner
                          ? "bg-[#B88256]/15 text-[#9A683F] border-[#B88256]/30"
                          : "bg-[#F8F7F4] text-stone-700 border-stone-200"
                      }`}
                    >
                      {profile.role}
                    </span>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        isBlocked
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {isBlocked ? "Blocked" : "Active"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
                    <span>Email: {profile.email || "Not provided"}</span>
                    <span>Phone: {profile.phone || "Not provided"}</span>
                    <span>City: {profile.city || "Not provided"}</span>
                  </div>
                </div>
              </div>

              <div
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 self-start sm:self-center"
              >
                <ToggleBlockUserButton
                  userId={profile.id}
                  isBlocked={isBlocked}
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* تفاصيل المستخدم عند النقر */}
      {selectedUser && (
        <div
          onClick={() => setSelectedUser(null)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white border border-[#ECE7DE] p-6 shadow-xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-100">
              <div className="flex items-center gap-3.5">
                {selectedUser.avatar_url ? (
                  <img
                    src={selectedUser.avatar_url}
                    alt={selectedUser.full_name || "User avatar"}
                    className="h-16 w-16 rounded-2xl object-cover border border-[#ECE7DE]"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-2xl bg-[#F8F7F4] border border-[#ECE7DE] flex items-center justify-center text-[#B88256]">
                    <UserIcon size={26} />
                  </div>
                )}

                <div>
                  <h3 className="text-base font-bold text-[#0F3040]">
                    {selectedUser.business_name ||
                      selectedUser.full_name ||
                      "Unnamed User"}
                  </h3>
                  {selectedUser.business_name && selectedUser.full_name && (
                    <p className="text-xs text-stone-500">
                      Owner: {selectedUser.full_name}
                    </p>
                  )}
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase bg-[#F8F7F4] border border-stone-200 text-[#B88256]">
                    {selectedUser.role}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="p-2 rounded-xl text-stone-500 hover:bg-[#F8F7F4] hover:text-[#0F3040] transition"
                aria-label="Close user details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 rounded-2xl bg-[#F8F7F4] border border-stone-200/70 p-3.5">
                <Mail size={16} className="text-[#B88256] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-stone-500">Email</p>
                  <p className="font-semibold text-[#0F3040] truncate">
                    {selectedUser.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-[#F8F7F4] border border-stone-200/70 p-3.5">
                <Phone size={16} className="text-[#B88256] shrink-0" />
                <div>
                  <p className="text-[11px] text-stone-500">Phone Number</p>
                  <p className="font-semibold text-[#0F3040]">
                    {selectedUser.phone || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-[#F8F7F4] border border-stone-200/70 p-3.5">
                <MapPin size={16} className="text-[#B88256] shrink-0" />
                <div>
                  <p className="text-[11px] text-stone-500">City</p>
                  <p className="font-semibold text-[#0F3040]">
                    {selectedUser.city || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
              <ToggleBlockUserButton
                userId={selectedUser.id}
                isBlocked={Boolean(selectedUser.is_blocked)}
              />

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 rounded-xl bg-[#F8F7F4] hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}