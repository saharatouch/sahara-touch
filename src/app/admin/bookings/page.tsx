import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import CancelBookingButton from "@/components/admin/CancelBookingButton";

export default async function AdminBookingsPage() {
  const user = await requireUser();

  if (user.role !== "admin") {
    redirect("/");
  }

  const supabase = await createClient();

  const { data: rows, error } = await supabase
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
        price,
        currency,
        cities ( name )
      ),
      customer:profiles!bookings_customer_id_fkey (
        id,
        full_name,
        phone,
        city
      ),
      partner:profiles!bookings_partner_id_fkey (
        id,
        full_name,
        phone,
        city,
        business_name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("ADMIN BOOKINGS FETCH ERROR:", error.message);
  }

  const bookings = rows ?? [];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="pb-4 border-b border-[#ECE7DE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#B88256]">
            Admin Control
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F3040]">
            All Bookings
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Inspect every reservation, its listing, the customer, and the partner.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            href="/admin/users"
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#F8F7F4] border border-[#ECE7DE] text-xs font-semibold text-[#0F3040] transition"
          >
            Users & Partners
          </Link>
          <div className="px-4 py-2 rounded-xl bg-white border border-[#ECE7DE] text-xs font-semibold text-stone-700">
            Total: {bookings.length}
          </div>
        </div>
      </header>

      <div className="space-y-4">
        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#ECE7DE] p-10 text-center text-sm text-stone-500">
            No bookings recorded yet.
          </div>
        ) : (
          bookings.map((b: any) => {
            const listing = Array.isArray(b.listings) ? b.listings[0] : b.listings;
            const city = listing?.cities
              ? Array.isArray(listing.cities)
                ? listing.cities[0]?.name
                : listing.cities?.name
              : null;
            const customer = Array.isArray(b.customer) ? b.customer[0] : b.customer;
            const partner = Array.isArray(b.partner) ? b.partner[0] : b.partner;

            return (
              <article
                key={b.id}
                className="rounded-2xl bg-white border border-[#ECE7DE] p-4 sm:p-5 space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-[#0F3040]">
                      {b.booking_number || b.id}
                    </span>
                    <span className="text-stone-300">•</span>
                    <span className="text-stone-500">
                      {b.check_in} → {b.check_out}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#0F3040]">
                      {Number(b.total_price ?? 0).toLocaleString("en-US")}{" "}
                      {b.currency || "MAD"}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F8F7F4] border border-stone-200 text-stone-700 uppercase">
                      {b.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {/* Listing */}
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-stone-200/70 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#B88256]">
                      Listing
                    </p>
                    <p className="font-semibold text-sm text-[#0F3040]">
                      {listing?.title || "—"}
                    </p>
                    <p className="text-stone-500 capitalize">
                      Type: {listing?.type || "—"} {city ? `• ${city}` : ""}
                    </p>
                  </div>

                  {/* Customer */}
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-stone-200/70 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      Customer
                    </p>
                    <p className="font-semibold text-sm text-[#0F3040]">
                      {customer?.full_name || "Unknown Customer"}
                    </p>
                    <p className="text-stone-600">
                      Phone: {customer?.phone || "Not provided"}
                    </p>
                    {customer?.city && (
                      <p className="text-stone-500">City: {customer.city}</p>
                    )}
                  </div>

                  {/* Partner */}
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-stone-200/70 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      Partner
                    </p>
                    <p className="font-semibold text-sm text-[#0F3040]">
                      {partner?.business_name || partner?.full_name || "Unknown Partner"}
                    </p>
                    {partner?.business_name && partner?.full_name && (
                      <p className="text-stone-600">Owner: {partner.full_name}</p>
                    )}
                    <p className="text-stone-600">
                      Phone: {partner?.phone || "Not provided"}
                    </p>
                  </div>
                </div>

                <CancelBookingButton bookingId={b.id} status={b.status} />
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}