import CatalogCard from "@/components/catalog/CatalogCard";
import PageHero from "@/components/common/PageHero";
import STContainer from "@/components/shared/STContainer";
import type { CatalogListing } from "@/data/catalog";

type CatalogIndexPageProps = { eyebrow: string; title: string; description: string; listings: CatalogListing[]; path: string };

export default function CatalogIndexPage({ eyebrow, title, description, listings, path }: CatalogIndexPageProps) {
  return <><PageHero eyebrow={eyebrow} title={title} description={description} /><main className="bg-[#FAF8F5] py-12 sm:py-16"><STContainer><div className="grid gap-7 sm:grid-cols-2">{listings.map((listing) => <CatalogCard key={listing.id} listing={listing} href={`${path}/${listing.id}`} />)}</div></STContainer></main></>;
}
