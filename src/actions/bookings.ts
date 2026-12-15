"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { checkListingAvailability } from "@/lib/supabase/services/bookings";
import {
  getServiceCommission,
  type ServiceCategory,
} from "@/lib/commission";

export interface CreateBookingInput {
  listingId: string;
  listingType?: string;
  partnerId?: string | null;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  nights: number;
  adults?: number;
  children?: number;
  infants?: number;
  subtotal: number;
  discount?: number;
  serviceFee?: number;
  taxes?: number;
  totalPrice: number;
  specialRequests?: string;
  guestInfo?: {
    fullName: string;
    email?: string;
    phone?: string;
    nationality?: string;
    passportNumber?: string;
  };
}

function resolveServiceCategory(listingType?: string): ServiceCategory {
  if (listingType === "car") return "car";
  if (listingType === "camp") return "camp";
  if (listingType === "event") return "event";
  if (listingType === "tour") return "tour";
  if (listingType === "transfer") return "transfer";
  return "stay";
}

function toSafeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

export async function createBookingAction(input: CreateBookingInput) {
  const supabase = await createClient();

  // 1. التحقق من حالة تسجيل الدخول
  const { data: authData } = await supabase.auth.getUser();
  if (!authData?.user) {
    return {
      success: false,
      error: "Vous devez être connecté pour effectuer une réservation.",
    };
  }

  const customerId = authData.user.id;

  const listingId = input.listingId?.trim();
  if (!listingId) {
    return {
      success: false,
      error: "Identifiant de l'annonce manquant.",
    };
  }

  if (!input.checkIn || !input.checkOut) {
    return {
      success: false,
      error: "Les dates de réservation sont obligatoires.",
    };
  }

  // 2. التحقق من توفر الإعلان لتفادي الحجز المزدوج
  const availability = await checkListingAvailability(
    listingId,
    input.checkIn,
    input.checkOut
  );

  if (!availability.isAvailable) {
    return {
      success: false,
      error:
        availability.reason ||
        "Les dates sélectionnées ne sont plus disponibles.",
    };
  }

  // 3. تحديد partnerId بشكل آمن (تجنب إرسال "" لعمود UUID)
  let resolvedPartnerId: string | null =
    typeof input.partnerId === "string" && input.partnerId.trim().length > 0
      ? input.partnerId.trim()
      : null;

  if (!resolvedPartnerId) {
    if (input.listingType === "car") {
      const { data: carRow } = await supabase
        .from("cars")
        .select("owner_id, partner_id")
        .eq("id", listingId)
        .maybeSingle();

      resolvedPartnerId =
        (typeof carRow?.owner_id === "string" && carRow.owner_id.trim()) ||
        (typeof carRow?.partner_id === "string" && carRow.partner_id.trim()) ||
        null;
    } else {
      const { data: listingRow } = await supabase
        .from("listings")
        .select("owner_id")
        .eq("id", listingId)
        .maybeSingle();

      resolvedPartnerId =
        (typeof listingRow?.owner_id === "string" &&
          listingRow.owner_id.trim()) ||
        null;
    }
  }

  // 4. حساب المجموع والعمولة بدون أي مصاريف إضافية (العمولة 0 إلا إذا حُددت)
  const safeNights = Math.max(1, Math.floor(toSafeNumber(input.nights, 1)));
  const safeSubtotal = toSafeNumber(input.subtotal, 0);
  const safeDiscount = toSafeNumber(input.discount, 0);

  const computedCommission = getServiceCommission({
    baseAmount: Math.max(0, safeSubtotal - safeDiscount),
    service: resolveServiceCategory(input.listingType),
  });

  // إذا تم تمرير serviceFee صريح من العمولة المحددة نستعمله، وإلا نعتمد على المحسوب (0 افتراضياً)
  const finalServiceFee =
    typeof input.serviceFee === "number" &&
    Number.isFinite(input.serviceFee) &&
    input.serviceFee >= 0
      ? input.serviceFee
      : computedCommission;

  const finalTotalPrice = Math.max(
    0,
    safeSubtotal - safeDiscount + finalServiceFee
  );

  // 5. توليد رقم مرجعي فريد للحجز (مثال: ST-839201)
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  const bookingNumber = `ST-${randomCode}`;

  // 6. إدخال الحجز في قاعدة البيانات
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .insert({
      booking_number: bookingNumber,
      listing_id: listingId,
      customer_id: customerId,
      partner_id: resolvedPartnerId,
      status: "pending",
      check_in: input.checkIn,
      check_out: input.checkOut,
      nights: safeNights,
      adults: Math.max(1, Math.floor(toSafeNumber(input.adults, 1))),
      children: Math.max(0, Math.floor(toSafeNumber(input.children, 0))),
      infants: Math.max(0, Math.floor(toSafeNumber(input.infants, 0))),
      subtotal: safeSubtotal,
      discount: safeDiscount,
      service_fee: finalServiceFee,
      taxes: 0,
      total_price: finalTotalPrice,
      currency: "MAD",
      special_requests: input.specialRequests?.trim() || null,
    })
    .select("id, booking_number")
    .single();

  if (bookingError || !booking) {
    console.error("CREATE BOOKING ACTION ERROR:", bookingError);
    return {
      success: false,
      error:
        bookingError?.message ||
        "Une erreur est survenue lors de la création de la réservation.",
    };
  }

  // 7. إضافة بيانات الضيف في booking_guests إذا كانت متوفرة
  if (input.guestInfo?.fullName) {
    const { error: guestError } = await supabase.from("booking_guests").insert({
      booking_id: booking.id,
      full_name: input.guestInfo.fullName,
      email: input.guestInfo.email || null,
      phone: input.guestInfo.phone || null,
      nationality: input.guestInfo.nationality || null,
      passport_number: input.guestInfo.passportNumber || null,
    });

    if (guestError) {
      console.error("INSERT GUEST ERROR:", guestError);
    }
  }

  // 8. تحديث الكاش للصفحات المرتبطة
  revalidatePath("/dashboard");
  revalidatePath("/partner/bookings");
  revalidatePath(`/bookings/${booking.id}`);

  return {
    success: true,
    bookingId: booking.id,
    bookingNumber: booking.booking_number,
  };
}

/**
 * Update Booking Status Action (For Partner and Admin)
 */
export async function updateBookingStatusAction(
  bookingId: string,
  newStatus: "confirmed" | "cancelled" | "checked_in" | "completed",
  notes?: string
) {
  const supabase = await createClient();

  const { data: authData } = await supabase.auth.getUser();
  if (!authData?.user) {
    return { success: false, error: "Non autorisé." };
  }

  const { error } = await supabase
    .from("bookings")
    .update({
      status: newStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", bookingId);

  if (error) {
    console.error("UPDATE BOOKING STATUS ERROR:", error);
    return { success: false, error: error.message };
  }

  await supabase.from("booking_status_history").insert({
    booking_id: bookingId,
    status: newStatus,
    changed_by: authData.user.id,
    notes: notes || null,
  });

  revalidatePath("/partner/bookings");
  revalidatePath("/dashboard");

  return { success: true };
}