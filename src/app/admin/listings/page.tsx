import AdminCategoryTabs from "@/components/admin/AdminCategoryTabs";
import AdminTabbedView from "@/components/admin/AdminTabbedView";
import { getAllAdminListings } from "@/lib/supabase/services/admin";
import { ShieldCheck } from "lucide-react";

export const revalidate = 0;

export default async function AdminListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const currentCategory = params?.category || "apartments";

  const allListings = await getAllAdminListings();

  // دالة مطابقة متطورة لشمل جميع أنواع الخدمات
  const categoryFiltered = allListings.filter((item: any) => {
    if (!item || !item.type) return false;

    const itemType = String(item.type).toLowerCase().trim();
    const cat = currentCategory.toLowerCase().trim();

    // إزالة s الجمع للتطابق (مثلاً: apartments -> apartment)
    const cleanCat = cat.endsWith("s") ? cat.slice(0, -1) : cat;
    const cleanType = itemType.endsWith("s") ? itemType.slice(0, -1) : itemType;

    // تطابق مباشر أو جزئي
    if (cleanType === cleanCat) return true;
    if (itemType.includes(cleanCat) || cat.includes(cleanType)) return true;

    // حالات خاصة للأنواع المشتركة
    if ((cleanCat === "transport" || cleanCat === "transfer") && (cleanType === "transport" || cleanType === "transfer")) return true;
    if ((cleanCat === "tour" || cleanCat === "experience") && (cleanType === "tour" || cleanType === "experience")) return true;

    return false;
  });

  const pendingListings = categoryFiltered.filter(
    (item: any) => item.status === "pending" || item.status === "in_review"
  );

  const activeListings = categoryFiltered.filter(
    (item: any) =>
      item.status === "approved" ||
      item.status === "active" ||
      item.status === "published" ||
      (item.is_published && item.status !== "rejected")
  );

  const rejectedListings = categoryFiltered.filter(
    (item: any) => item.status === "rejected"
  );

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div className="border-b border-[#ECE7DE] pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-[#C9956B] uppercase tracking-wider mb-2">
          <ShieldCheck size={18} />
          <span>Management & Moderation</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#0F3040]">
          Service Listings & Moderation
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Review pending submissions, manage active listings, and review rejected services.
        </p>
      </div>

      {/* CATEGORY TABS */}
      <AdminCategoryTabs activeTab={currentCategory} />

      {/* MODERATION TABS & CARDS LIST */}
      <AdminTabbedView
        pendingListings={pendingListings}
        activeListings={activeListings}
        rejectedListings={rejectedListings}
      />
    </div>
  );
}