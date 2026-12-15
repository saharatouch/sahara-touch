import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Building2, 
  ChevronRight, 
  ShieldCheck,
  MapPin,
  Car,
  Tent,
  Compass
} from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata = {
  title: "My Bookings | Sahara Touch",
  description: "Track and manage your upcoming and past reservations.",
};

export default async function BookingsPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 1. حالة عدم تسجيل الدخول
  if (!user) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-16">
          <STContainer>
            <div className="mx-auto max-w-md text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C9956B]">
                <ShieldCheck size={28} />
              </div>
              <h1 className="text-3xl font-bold text-[#2C323A]">Sign in required</h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Please log in to view and track your reservations.
              </p>
              <Link
                href="/login?redirect=/bookings"
                className="mt-6 inline-block rounded-xl bg-[#2C323A] px-6 py-3 text-xs font-bold text-white transition hover:bg-black"
              >
                Log In
              </Link>
            </div>
          </STContainer>
        </main>
      </>
    );
  }

  // 2. جلب الحجوزات الخاصة بالزبون من قاعدة البيانات
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select(`
      *,
      listings (
        id,
        title,
        type,
        address,
        listing_images (
          image_url,
          is_cover
        )
      )
    `)
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("FETCH USER BOOKINGS ERROR:", error);
  }

  const userBookings = bookings ?? [];

  // شارات التمييز حسب حالة الحجز
  const statusBadges: Record<string, { label: string; icon: any; style: string }> = {
    pending: { 
      label: "Pending Review", 
      icon: Clock, 
      style: "bg-amber-50 text-amber-700 border-amber-200/80" 
    },
    confirmed: { 
      label: "Confirmed", 
      icon: CheckCircle2, 
      style: "bg-emerald-50 text-emerald-700 border-emerald-200/80" 
    },
    checked_in: { 
      label: "In Progress", 
      icon: CheckCircle2, 
      style: "bg-blue-50 text-blue-700 border-blue-200/80" 
    },
    completed: { 
      label: "Completed", 
      icon: CheckCircle2, 
      style: "bg-gray-100 text-gray-700 border-gray-200/80" 
    },
    cancelled: { 
      label: "Cancelled", 
      icon: XCircle, 
      style: "bg-rose-50 text-rose-700 border-rose-200/80" 
    },
  };

  const getListingIcon = (type?: string) => {
    switch (type) {
      case "car":
        return <Car className="size-4 text-[#C9956B]" />;
      case "camp":
        return <Tent className="size-4 text-[#C9956B]" />;
      case "experience":
        return <Compass className="size-4 text-[#C9956B]" />;
      default:
        return <Building2 className="size-4 text-[#C9956B]" />;
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#2C323A]">My Bookings</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Track and manage all your upcoming and past reservations.
            </p>
          </div>

          {/* حالة عدم وجود حجوزات */}
          {userBookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#C9A96E]/50 bg-white p-12 text-center shadow-sm">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C9956B]">
                <Calendar size={28} />
              </div>
              <p className="text-lg font-semibold text-[#2C323A]">No bookings yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your upcoming reservations will appear here. Explore our stays, cars, and desert camps.
              </p>
              <Link
                href="/apartments"
                className="mt-6 inline-block rounded-xl bg-[#2C323A] px-6 py-3 text-xs font-bold text-white transition hover:bg-black"
              >
                Explore Listings
              </Link>
            </div>
          ) : (
            /* قائمة الحجوزات */
            <div className="grid gap-6">
              {userBookings.map((booking) => {
                const listing = booking.listings;
                const statusInfo = statusBadges[booking.status] || {
                  label: booking.status,
                  icon: Clock,
                  style: "bg-gray-100 text-gray-700 border-gray-200",
                };
                const StatusIcon = statusInfo.icon;

                // الصورة الرئيسية
                const coverImage =
                  listing?.listing_images?.find((img: any) => img.is_cover)?.image_url ||
                  listing?.listing_images?.[0]?.image_url ||
                  "/images/placeholder.jpg";

                return (
                  <div
                    key={booking.id}
                    className="overflow-hidden rounded-3xl border border-[#ECE4D8] bg-white shadow-sm transition hover:shadow-md"
                  >
                    {/* Header Bar */}
                    <div className="flex flex-col justify-between gap-3 bg-[#FAF8F5] px-6 py-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-400">Ref:</span>
                        <span className="font-mono font-bold text-[#2C323A]">
                          {booking.booking_number}
                        </span>
                      </div>

                      <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusInfo.style}`}>
                        <StatusIcon size={14} />
                        <span>{statusInfo.label}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                          <img
                            src={coverImage}
                            alt={listing?.title || "Listing"}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C9956B]">
                            {getListingIcon(listing?.type)}
                            <span>{listing?.type || "Listing"}</span>
                          </div>
                          <h3 className="mt-1 text-base font-bold text-[#2C323A]">
                            {listing?.title || "Sahara Touch Service"}
                          </h3>
                          {listing?.address && (
                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                              <MapPin size={12} />
                              <span>{listing.address}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Dates & Price */}
                      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-gray-100 pt-4 md:border-t-0 md:pt-0">
                        <div className="text-xs text-gray-600">
                          <p className="font-medium text-gray-400">Dates</p>
                          <p className="mt-1 font-semibold text-[#2C323A]">
                            From {booking.check_in} to {booking.check_out}
                          </p>
                          <p className="mt-0.5 text-[#C9956B] font-medium">
                            {booking.nights} {listing?.type === "car" ? "day(s)" : "night(s)"}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs font-medium text-gray-400">Total Price</p>
                          <p className="mt-1 text-xl font-black text-[#C9956B]">
                            {booking.total_price} {booking.currency || "MAD"}
                          </p>
                        </div>

                        <Link
                          href={`/bookings/success?ref=${booking.booking_number}`}
                          className="flex items-center gap-1 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-[#2C323A] transition hover:border-[#C9956B] hover:text-[#C9956B]"
                        >
                          <span>Receipt</span>
                          <ChevronRight size={14} />
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 px-6 py-3 text-[11px] text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-600" />
                        <span>Sahara Touch Guarantee</span>
                      </div>
                      <span>
                        Booked on {new Date(booking.created_at).toLocaleDateString("en-US")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </STContainer>
      </main>
    </>
  );
}