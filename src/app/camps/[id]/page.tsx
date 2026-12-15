import { notFound } from "next/navigation";
import CampHeader from "@/components/camps-details/campHeader";
import CampGallery from "@/components/camps-details/campGallery";
import CampDescription from "@/components/camps-details/campDescription";
import CampAmenities from "@/components/camps-details/campAmenities";
import CampHost from "@/components/camps-details/campHost";
import CampMap from "@/components/camps-details/campMap";
import CampReviews from "@/components/camps-details/campReviews";
import SimilarCamps from "@/components/camps-details/SimilarCamps";
import BookingCard from "@/components/booking/BookingCard";

export default async function CampDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // افتراض بيانات الإعلان أو جلبه من الـ Repository الخاص بك
  const campData = {
    id: id,
    owner_id: "partner-owner-uuid",
    title: "Bivouac Nomad Dunes Sahara",
    location: "Dunes de Laâyoune",
    price: 450,
    rating: 4.9,
    reviewsCount: 52,
    images: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F6F3] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <CampHeader
          title={campData.title}
          location={campData.location}
          rating={campData.rating}
          reviewsCount={campData.reviewsCount}
        />

        <CampGallery images={campData.images} title={campData.title} />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <CampDescription />
            <CampAmenities />
            <CampHost />
            <CampMap />
            <CampReviews rating={campData.rating} reviewsCount={campData.reviewsCount} />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingCard
                listingId={campData.id}
                partnerId={campData.owner_id}
                price={campData.price}
                unit="/nuit"
                maxGuests={6}
              />
            </div>
          </div>
        </div>

        <SimilarCamps />
      </div>
    </main>
  );
}