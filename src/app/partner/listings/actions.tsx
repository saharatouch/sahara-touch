"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { deleteListing as deleteListingService } from "@/lib/supabase/services/listings";

import type { ListingFormData } from "./types";

/**
 * دالة مساعدة لتوليد slug نظيف ومقبول لقاعدة البيانات من العنوان
 */
function generateSlug(title: string): string {
  const cleanTitle = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // إزالة الرموز الخاصة
    .replace(/[\s_-]+/g, "-") // استبدال المساحات بشرطات
    .replace(/^-+|-+$/g, ""); // إزالة الشرطات الزائدة من البداية والنهاية;

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return cleanTitle ? `${cleanTitle}-${randomSuffix}` : `listing-${Date.now()}`;
}

/*
|--------------------------------------------------------------------------
| 1. CREATE & PUBLISH LISTING (Submits for Admin Approval)
|--------------------------------------------------------------------------
*/
export async function publishListing(formData: Omit<ListingFormData, "images">) {
  const supabase = await createClient();

  // 1. التحقق من تسجيل دخول الشريك
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData?.user) {
    return {
      success: false,
      error: "You must be logged in to create a listing.",
    };
  }

  try {
    const ownerId = authData.user.id;
    const generatedSlug = generateSlug(formData.title);

    // 2. إدخال البيانات الأساسية مع الـ slug المتوافق مع الـ Schema
    const listingPayload = {
      owner_id: ownerId,
      title: formData.title.trim(),
      slug: generatedSlug, // 👈 حل مشكلة الـ slug المفقود
      type: formData.type,
      description: formData.description?.trim() || "",
      city_id: formData.cityId || null,
      address: formData.address?.trim() || "",
      price: Number(formData.price) || 0,
      currency: "MAD",
      latitude: formData.latitude || null,
      longitude: formData.longitude || null,
      status: "pending",
      is_published: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data: listing, error: listingError } = await supabase
      .from("listings")
      .insert(listingPayload)
      .select("id")
      .single();

    if (listingError || !listing) {
      console.error("SUPABASE LISTING INSERT ERROR:", listingError);
      return {
        success: false,
        error: listingError?.message || "Failed to create listing.",
      };
    }

    const listingId = listing.id;

    // 3. إدخال البيانات الفرعية بأبسط شكل ممكن في الجداول المخصصة
    if (formData.type === "apartment" || formData.bedrooms !== undefined) {
      await supabase.from("apartment_details").insert({
        listing_id: listingId,
        bedrooms: Number(formData.bedrooms) || 0,
        bathrooms: Number(formData.bathrooms) || 0,
        guests: formData.hasGuestLimit ? Number(formData.guests) || 1 : 1,
      });
    } else if (formData.type === "car" || formData.brand) {
      await supabase.from("car_details").insert({
        listing_id: listingId,
        brand: formData.brand || "Standard",
        model: formData.model || "Standard",
        year: formData.year ? Number(formData.year) : null,
        seats: formData.seats ? Number(formData.seats) : null,
        transmission: formData.transmission || null,
        fuel: formData.fuel || null,
      });
    } else if (formData.type === "camp") {
      await supabase.from("camp_details").insert({
        listing_id: listingId,
        capacity: formData.groupSize ? Number(formData.groupSize) : null,
      });
    } else if (formData.type === "experience") {
      await supabase.from("experience_details").insert({
        listing_id: listingId,
        duration: formData.duration || null,
        max_people: formData.groupSize ? Number(formData.groupSize) : null,
      });
    }

    revalidatePath("/partner/listings");

    return {
      success: true,
      listingId: listingId,
      message: "Listing submitted successfully!",
    };
  } catch (error) {
    console.error("PUBLISH LISTING ACTION ERROR:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while publishing.",
    };
  }
}

/*
|--------------------------------------------------------------------------
| 2. SAVE LISTING IMAGES
|--------------------------------------------------------------------------
*/
export async function saveListingImages(
  listingId: string,
  images: Array<{
    imageUrl: string;
    altText?: string;
    isCover?: boolean;
    sortOrder?: number;
  }>
) {
  const supabase = await createClient();

  const { data: authData } = await supabase.auth.getUser();
  if (!authData?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    if (!images || images.length === 0) {
      return { success: true };
    }

    const payload = images.map((img, index) => ({
      listing_id: listingId,
      image_url: img.imageUrl,
      alt_text: img.altText || null,
      is_cover: img.isCover || index === 0,
      sort_order: img.sortOrder ?? index,
    }));

    const { error } = await supabase.from("listing_images").insert(payload);

    if (error) {
      console.error("SAVE IMAGES ERROR:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/partner/listings");
    revalidatePath(`/partner/listings/${listingId}`);

    return { success: true };
  } catch (error) {
    console.error("SAVE IMAGES EXCEPTION:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to save images.",
    };
  }
}

/*
|--------------------------------------------------------------------------
| 3. DELETE LISTING ACTION
|--------------------------------------------------------------------------
*/
export async function deleteListingAction(listingId: string) {
  const supabase = await createClient();

  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    return {
      success: false,
      error: "Unauthorized access.",
    };
  }

  try {
    const result = await deleteListingService(listingId, authData.user.id);

    if (result.success) {
      revalidatePath("/partner/listings");
    }

    return result;
  } catch (error) {
    console.error("DELETE LISTING ACTION ERROR:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An error occurred while deleting the listing.",
    };
  }
}