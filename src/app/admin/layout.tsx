import Link from "next/link";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { requireUser } from "@/lib/auth/permissions";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();

  if (user.role !== "admin") {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen bg-[#FAF8F5] font-sans text-[#0F3040] antialiased">
      {/* 1. SIDEBAR (AUTO RESPONSIVE) */}
      <AdminSidebar />

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex flex-1 flex-col w-full min-h-screen pt-16 lg:pt-0 lg:pl-72 transition-all duration-300">
        {/* DESKTOP HEADER */}
        <header className="sticky top-0 z-30 hidden lg:flex h-20 items-center justify-between border-b border-[#ECE7DE] bg-[#FAF8F5]/90 px-8 backdrop-blur-md">
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#0F3040]">
              Admin Control Center
            </h1>
            <p className="text-xs text-[#0F3040]/60">
              Manage listings, experiences, users, commissions, and platform bookings
            </p>
          </div>

          <div className="flex items-center gap-3">
            <nav className="flex items-center gap-2">
              <Link
                href="/admin"
                className="rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3040] hover:border-[#C9956B] transition"
              >
                Overview
              </Link>
              <Link
                href="/admin?tab=commissions"
                className="rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3040] hover:border-[#C9956B] transition"
              >
                Commissions
              </Link>
              <Link
                href="/admin/bookings"
                className="rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3040] hover:border-[#C9956B] transition"
              >
                Bookings
              </Link>
              <Link
                href="/admin/users"
                className="rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3040] hover:border-[#C9956B] transition"
              >
                Users & Partners
              </Link>
            </nav>

            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Operations
            </div>

            <form action="/api/auth/signout" method="post">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}