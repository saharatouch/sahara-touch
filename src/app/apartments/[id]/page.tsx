import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";

import ApartmentGallery from "@/components/apartment-details/ApartmentGallery";
import ApartmentHeader from "@/components/apartment-details/ApartmentHeader";
import ApartmentAmenities from "@/components/apartment-details/ApartmentAmenities";
import ApartmentDescription from "@/components/apartment-details/ApartmentDescription";
import ApartmentHost from "@/components/apartment-details/ApartmentHost";
import ApartmentReviews from "@/components/apartment-details/ApartmentReviews";
import ApartmentMap from "@/components/apartment-details/ApartmentMap";
import BookingCard from "@/components/apartment-details/BookingCard";

import {
  getApartmentBySlug,
} from "@/lib/repositories/apartments";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApartmentDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const apartment = await getApartmentBySlug(id);

  if (!apartment) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-[#F8F6F3]">
          <h1 className="text-4xl font-bold">
            Apartment Not Found
          </h1>
        </main>
      </>
    );
  }

  const images = [
    apartment.image_url,
    apartment.image_url_2,
    apartment.image_url_3,
    apartment.image_url_4,
  ].filter(Boolean) as string[];

  return (
    <>
      <Navbar />

      <div className="h-20 bg-[#0F3040]" />

      <main className="bg-[#F8F6F3] py-10">
        <STContainer>

          <ApartmentGallery
            images={images}
          />

          <ApartmentHeader
            title={apartment.title}
            city={apartment.city}
            rating={apartment.rating}
            reviews={apartment.reviews_count}
          />

          <div className="mt-12 grid gap-10 xl:grid-cols-[1fr_430px]">

            <div>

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

              <ApartmentDescription
                description={apartment.description}
              />

              <ApartmentHost />

              <ApartmentReviews />

              <ApartmentMap
                city={apartment.city}
              />

            </div>

            <BookingCard
              price={apartment.price}
              listingId={apartment.id}
            />

          </div>

        </STContainer>
      </main>
    </>
  );
}