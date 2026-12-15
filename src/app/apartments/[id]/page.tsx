import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { createClient } from "@/lib/supabase/server";

import ApartmentGallery from "@/components/apartment-details/ApartmentGallery";
import ApartmentHeader from "@/components/apartment-details/ApartmentHeader";
import ApartmentActions from "@/components/apartment-details/ApartmentActions";
import ApartmentAmenities from "@/components/apartment-details/ApartmentAmenities";
import ApartmentDescription from "@/components/apartment-details/ApartmentDescription";
import ApartmentHost from "@/components/apartment-details/ApartmentHost";
import ApartmentReviews from "@/components/apartment-details/ApartmentReviews";
import ApartmentMap from "@/components/apartment-details/ApartmentMap";
import BookingCard from "@/components/booking/BookingCard";
import SimilarApartments from "@/components/apartment-details/SimilarApartments";
import MobileBookingBar from "@/components/apartment-details/MobileBookingBar";

import {
  getApartmentById,
  getApartments,
} from "@/lib/repositories/apartments";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApartmentDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const currentUserId = authData?.user?.id;

  let isAdmin = false;
  if (currentUserId) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", currentUserId)
      .single();

    isAdmin = profile?.role === "admin";
  }

  const apartment = await getApartmentById(id, {
    allowPendingForUser: currentUserId,
    isAdmin: isAdmin,
  });

  if (!apartment) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-6 py-20">
          <div className="mx-auto max-w-md text-center">
            <span className="inline-block rounded-full bg-[#F5EFE8] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C9956B]">
              Sahara Touch
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#0F3040] sm:text-4xl">
              Apartment Not Found
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              The property you are looking for does not exist or has been temporarily unlisted.
            </p>

            <a
              href="/apartments"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0F3040] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#0A222E]"
            >
              Explore Other Properties
            </a>
          </div>
        </main>
      </div>
    );
  }

  const apartments = await getApartments();

  const similarApartments = apartments
    .filter(
      (item) =>
        item.id !== apartment.id &&
        item.city === apartment.city,
    )
    .slice(0, 3);

  const rawImages = (apartment.images ?? [])
    .filter(
      (image: any) =>
        typeof image?.image_url === "string" &&
        image.image_url.trim().length > 0,
    )
    .sort(
      (a: any, b: any) =>
        (a.sort_order ?? 0) - (b.sort_order ?? 0),
    )
    .map((image: any) => image.image_url);

  const images: string[] = Array.from(
    new Set(
      [apartment.image_url, ...rawImages].filter(
        (url): url is string => typeof url === "string" && url.trim().length > 0
      )
    )
  );

  const isPending = apartment.status === "pending" || !apartment.is_published;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1D1A17] pb-24 lg:pb-14">
      <Navbar />

      <div className="h-12 bg-[#0F3040]" />

      {isPending && (
        <div className="bg-amber-500 px-4 py-2 text-center text-xs font-medium text-white shadow-sm sm:text-sm">
          ⏳ <strong>معاينة الإعلان:</strong> هذا الإعلان حالياً قيد مراجعة الإدارة (Pending). تراه أنت فقط بصفتك أدمن أو صاحب الإعلان.
        </div>
      )}

      <main className="py-5 sm:py-8">
        <STContainer>
          {/* HEADER + ACTIONS */}
          <div className="flex flex-col gap-3 border-b border-[#ECE7DE] pb-4 sm:flex-row sm:items-start sm:justify-between">
            <ApartmentHeader
              title={apartment.title}
              city={apartment.city}
              rating={apartment.rating}
              reviews={apartment.reviews_count}
            />

            <div className="shrink-0 self-start sm:self-center">
              <ApartmentActions listingId={apartment.id} />
            </div>
          </div>

          {/* GALLERY */}
          <div className="mt-5">
            <ApartmentGallery
              images={images}
              title={apartment.title}
            />
          </div>

          {/* MAIN CONTENT GRID */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT DETAILS COLUMN */}
            <div className="space-y-8 lg:col-span-7 xl:col-span-8">
              <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4 sm:p-6 shadow-xs">
                <ApartmentAmenities
                  bedrooms={apartment.bedrooms}
                  bathrooms={apartment.bathrooms}
                  guests={apartment.guests}
                  wifi={apartment.wifi}
                  parking={apartment.parking}
                  kitchen={apartment.kitchen}
                  airConditioning={apartment.air_conditioning}
                  tv={apartment.tv}
                  washingMachine={apartment.washing_machine}
                />
              </div>

              {/* MOBILE / PWA BOOKING CARD */}
              <div className="lg:hidden">
                <BookingCard
                  listingId={apartment.id}
                  partnerId={apartment.owner_id ?? ""}
                  price={apartment.price}
                  unit="/nuit"
                  maxGuests={apartment.guests || 4}
                />
              </div>

              <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4 sm:p-6 shadow-xs">
                <ApartmentDescription
                  description={apartment.description}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4 sm:p-5 shadow-xs">
                  <ApartmentHost
                    hostName={apartment.host_name ?? undefined}
                    hostImage={apartment.host_avatar ?? undefined}
                    rating={apartment.rating}
                    reviewsCount={apartment.reviews_count}
                  />
                </div>

                <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4 sm:p-5 shadow-xs">
                  <ApartmentReviews
                    overallRating={apartment.rating}
                    totalReviews={apartment.reviews_count}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4 sm:p-6 shadow-xs">
                <ApartmentMap
                  city={apartment.city}
                  latitude={apartment.latitude}
                  longitude={apartment.longitude}
                />
              </div>
            </div>

            {/* DESKTOP RIGHT SIDEBAR: BOOKING CARD */}
            <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
              <div className="sticky top-20">
                <BookingCard
                  listingId={apartment.id}
                  partnerId={apartment.owner_id ?? ""}
                  price={apartment.price}
                  unit="/nuit"
                  maxGuests={apartment.guests || 4}
                />
              </div>
            </div>
          </div>

          {/* SIMILAR LISTINGS */}
          {similarApartments.length > 0 && (
            <div className="mt-12 border-t border-[#ECE7DE] pt-10">
              <SimilarApartments apartments={similarApartments} />
            </div>
          )}
        </STContainer>
      </main>

      <MobileBookingBar price={apartment.price} />
    </div>
  );
}