import ImageGallery from "@/components/ui/ImageGallery";

type ListingHeroProps = {
  title: string;
  images: string[];
};

export default function ListingHero({
  title,
  images,
}: ListingHeroProps) {
  return (
    <section className="mb-10">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <span className="rounded-full bg-[#C9956B]/10 px-4 py-1 text-sm font-semibold text-[#A36F41]">
            Premium Stay
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight lg:text-5xl">
            {title}
          </h1>

        </div>

      </div>

      <div className="overflow-hidden rounded-[32px] shadow-2xl">

        <ImageGallery
          title={title}
          images={images}
        />

      </div>

    </section>
  );
}