import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import DashboardClient, { type ClientBookingItem } from "./DashboardClient";

function formatDateRange(checkIn?: string | null, checkOut?: string | null) {
  if (!checkIn) return "Dates pending";
  const fmt = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const start = fmt.format(new Date(checkIn));
  if (!checkOut || checkOut === checkIn) return start;
  const end = fmt.format(new Date(checkOut));
  return `${start} – ${end}`;
}

function normalizeType(raw?: string | null): ClientBookingItem["type"] {
  const val = (raw || "").toLowerCase();
  if (
    val === "apartment" ||
    val === "hotel" ||
    val === "car" ||
    val === "camp" ||
    val === "experience" ||
    val === "event"
  ) {
    return val;
  }
  if (val === "tour") return "experience";
  return "apartment";
}

function normalizeStatus(raw?: string | null): ClientBookingItem["status"] {
  const val = (raw || "").toLowerCase();
  if (
    val === "pending" ||
    val === "confirmed" ||
    val === "completed" ||
    val === "cancelled"
  ) {
    return val;
  }
  return "pending";
}

export default async function DashboardPage() {
  const user = await requireUser();

  if (user.role === "partner") {
    redirect("/partner/dashboard");
  }

  if (user.role === "admin") {
    redirect("/admin/dashboard");
  }

  if (user.role !== "customer" && user.role !== "client") {
    redirect("/");
  }

  const supabase = await createClient();

  const { data: profileRow } = await supabase
    .from("profiles")
    .select("id, full_name, phone, avatar_url, role, city, business_name, bio")
    .eq("id", user.id)
    .single();

  const { data: rawBookings, error } = await supabase
    .from("bookings")
    .select(`
      id,
      booking_number,
      status,
      check_in,
      check_out,
      nights,
      total_price,
      currency,
      created_at,
      listings (
        id,
        title,
        type,
        cities ( name ),
        listing_images ( image_url, is_cover, sort_order )
      ),
      booking_status_history (
        status,
        notes,
        created_at
      )
    `)
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("CLIENT BOOKINGS FETCH ERROR:", error.message);
  }

  const bookings: ClientBookingItem[] = (rawBookings ?? []).map((row: any) => {
    const listing = Array.isArray(row.listings) ? row.listings[0] : row.listings;
    const cityObj = listing?.cities
      ? Array.isArray(listing.cities)
        ? listing.cities[0]
        : listing.cities
      : null;

    const images = Array.isArray(listing?.listing_images)
      ? [...listing.listing_images].sort(
          (a, b) =>
            Number(Boolean(b.is_cover)) - Number(Boolean(a.is_cover)) ||
            (a.sort_order ?? 0) - (b.sort_order ?? 0)
        )
      : [];

    const history = Array.isArray(row.booking_status_history)
      ? [...row.booking_status_history].sort(
          (a, b) =>
            new Date(b.created_at ?? 0).getTime() -
            new Date(a.created_at ?? 0).getTime()
        )
      : [];

    const currency = row.currency || "MAD";
    const amount = Number(row.total_price ?? 0).toLocaleString("en-US");

    return {
      id: row.id,
      booking_number: row.booking_number,
      title: listing?.title || "Sahara Touch Reservation",
      type: normalizeType(listing?.type),
      city: cityObj?.name || undefined,
      dates: formatDateRange(row.check_in, row.check_out),
      status: normalizeStatus(row.status),
      status_note: history[0]?.notes || undefined,
      total_price: `${amount} ${currency}`,
      image: images[0]?.image_url || undefined,
    };
  });

  const hydratedUser = {
    ...user,
    full_name: profileRow?.full_name ?? user.full_name ?? null,
    phone: profileRow?.phone ?? null,
    avatar_url: profileRow?.avatar_url ?? null,
    city: profileRow?.city ?? null,
    business_name: profileRow?.business_name ?? null,
    bio: profileRow?.bio ?? null,
  };

  return <DashboardClient user={hydratedUser} bookings={bookings} />;
}