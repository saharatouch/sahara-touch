"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/*
|--------------------------------------------------------------------------
| 1. APPROVE LISTING ACTION
|--------------------------------------------------------------------------
*/
export async function approveListingAction(listingId: string) {
  const supabase = await createClient();

  try {
    const { error } = await supabase
      .from("listings")
      .update({
        status: "approved",
        is_published: true,
        rejection_reason: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", listingId);

    if (error) {
      console.error("APPROVE LISTING ERROR:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/listings");
    revalidatePath("/partner/listings");
    revalidatePath("/listings");

    return { success: true };
  } catch (error) {
    console.error("APPROVE LISTING EXCEPTION:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to approve listing",
    };
  }
}

/*
|--------------------------------------------------------------------------
| 2. REJECT LISTING ACTION
|--------------------------------------------------------------------------
*/
export async function rejectListingAction(listingId: string, reason?: string) {
  const supabase = await createClient();

  try {
    const { error } = await supabase
      .from("listings")
      .update({
        status: "rejected",
        is_published: false,
        rejection_reason: reason || "تم رفض الإعلان من طرف الإدارة",
        updated_at: new Date().toISOString(),
      })
      .eq("id", listingId);

    if (error) {
      console.error("REJECT LISTING ERROR:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/listings");
    revalidatePath("/partner/listings");
    revalidatePath("/listings");

    return { success: true };
  } catch (error) {
    console.error("REJECT LISTING EXCEPTION:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to reject listing",
    };
  }
}

/*
|--------------------------------------------------------------------------
| 3. ALIASES FOR BACKWARD COMPATIBILITY
|--------------------------------------------------------------------------
*/
export async function approveListing(listingId: string) {
  return approveListingAction(listingId);
}

export async function rejectListing(listingId: string, reason?: string) {
  return rejectListingAction(listingId, reason);
}