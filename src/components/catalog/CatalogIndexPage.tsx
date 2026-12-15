import CatalogCard from "@/components/catalog/CatalogCard";
import PageHero from "@/components/common/PageHero";
import STContainer from "@/components/shared/STContainer";
import type { CatalogListing } from "@/data/catalog";

type CatalogIndexPageProps = { 
  eyebrow: string; 
  title: string; 
  description: string; 
  listings: CatalogListing[]; 
  path: string; 
  gridClassName?: string;
};

export default function CatalogIndexPage({ 
  eyebrow, 
  title, 
  description, 
  listings, 
  path,
  gridClassName = "grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
}: CatalogIndexPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <main className="bg-[#FAF8F5] py-6 sm:py-12">
        <STContainer>
          <div className={gridClassName}>
            {listings.map((listing) => (
              <CatalogCard key={listing.id} listing={listing} href={`${path}/${listing.id}`} />
            ))}
          </div>
        </STContainer>
      </main>
    </>
  );
}