import Link from "next/link";
import { MapPin, Star } from "lucide-react";

import ListingImage from "@/components/ui/ListingImage";
import type { CatalogListing } from "@/data/catalog";

type CatalogCardProps = { listing: CatalogListing; href: string };

export default function CatalogCard({ listing, href }: CatalogCardProps) {
  return <Link href={href} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9956B]"><article className="overflow-hidden rounded-[30px] border border-[#ECE7DE] bg-white shadow-[0_16px_50px_rgba(37,28,21,0.06)] transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_70px_rgba(37,28,21,0.12)]"><div className="relative h-72 bg-[#F8F3ED]"><ListingImage src={listing.image} alt={listing.title} className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-x-5 bottom-5 flex items-center justify-between"><span className="rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-[#171411] backdrop-blur">{listing.location}</span><span className="inline-flex items-center gap-1 rounded-full bg-[#171411]/75 px-3 py-1.5 text-sm font-medium text-white backdrop-blur"><Star className="size-3.5 fill-[#C9956B] text-[#C9956B]" />{listing.rating.toFixed(1)}</span></div></div><div className="p-6"><h2 className="text-xl font-semibold tracking-[-0.025em] text-[#171411]">{listing.title}</h2><p className="mt-2 line-clamp-2 leading-6 text-[#746D66]">{listing.description}</p><div className="mt-5 flex items-end justify-between border-t border-[#F0EAE4] pt-5"><span className="inline-flex items-center gap-1 text-sm text-[#746D66]"><MapPin className="size-4 text-[#C9956B]" />Southern Morocco</span><span className="text-lg font-semibold text-[#171411]">{listing.price.toLocaleString()} MAD <span className="text-sm font-normal text-[#746D66]">/ {listing.unit}</span></span></div></div></article></Link>;
}
