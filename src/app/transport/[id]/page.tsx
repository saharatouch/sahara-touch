import TransportHeader from "@/components/transport-details/transportHeader";
import TransportGallery from "@/components/transport-details/transportGallery";
import TransportDescription from "@/components/transport-details/transportDescription";
import TransportAmenities from "@/components/transport-details/transportAmenities";
import TransportHost from "@/components/transport-details/transportHost";
import TransportMap from "@/components/transport-details/transportMap";
import TransportReviews from "@/components/transport-details/transportReviews";
import TransportActions from "@/components/transport-details/transportActions";
import SimilarTransport from "@/components/transport-details/Similartransport";

export default function TransportDetailPage({ params }: { params: { id: string } }) {
  const transportData = {
    id: params.id,
    title: "Location Toyota Hilux 4x4 Sahara Edition",
    location: "Avenue Makkah, Laâyoune",
    price: 850,
    rating: 4.8,
    reviewsCount: 19,
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80",
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F6F3] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <TransportHeader
          title={transportData.title}
          location={transportData.location}
          rating={transportData.rating}
          reviewsCount={transportData.reviewsCount}
        />

        <TransportGallery images={transportData.images} title={transportData.title} />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <TransportDescription />
            <TransportAmenities />
            <TransportHost />
            <TransportMap />
            <TransportReviews rating={transportData.rating} reviewsCount={transportData.reviewsCount} />
          </div>

          <div className="lg:col-span-1">
            <TransportActions pricePerDay={transportData.price} />
          </div>
        </div>

        <SimilarTransport />
      </div>
    </main>
  );
}