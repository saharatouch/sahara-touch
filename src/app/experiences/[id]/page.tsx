import ExperienceHeader from "@/components/experiences-details/experienceHeader";
import ExperienceGallery from "@/components/experiences-details/experienceGallery";
import ExperienceDescription from "@/components/experiences-details/experienceDescription";
import ExperienceAmenities from "@/components/experiences-details/experienceAmenities";
import ExperienceHost from "@/components/experiences-details/experienceHost";
import ExperienceMap from "@/components/experiences-details/experienceMap";
import ExperienceReviews from "@/components/experiences-details/experienceReviews";
import Similarexperiences from "@/components/experiences-details/Similarexperiences";
import BookingCard from "@/components/booking/BookingCard";

export default async function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const experienceData = {
    id: id,
    owner_id: "partner-owner-uuid",
    title: "Circuit Quad & Buggy dans les Dunes du Sahara",
    location: "Dunes de Laâyoune",
    price: 300,
    rating: 4.9,
    reviewsCount: 42,
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F6F3] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ExperienceHeader
          title={experienceData.title}
          location={experienceData.location}
          rating={experienceData.rating}
          reviewsCount={experienceData.reviewsCount}
        />

        <ExperienceGallery images={experienceData.images} title={experienceData.title} />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <ExperienceDescription />
            <ExperienceAmenities />
            <ExperienceHost />
            <ExperienceMap />
            <ExperienceReviews rating={experienceData.rating} reviewsCount={experienceData.reviewsCount} />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingCard
                listingId={experienceData.id}
                partnerId={experienceData.owner_id}
                price={experienceData.price}
                unit="/personne"
                maxGuests={8}
              />
            </div>
          </div>
        </div>

        <Similarexperiences />
      </div>
    </main>
  );
}