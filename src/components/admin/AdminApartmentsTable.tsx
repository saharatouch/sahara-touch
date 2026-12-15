import Image from "next/image";
import Link from "next/link";
import type { Apartment } from "@/types/apartment";

type AdminApartmentsTableProps = {
  apartments: Apartment[];
};

export default function AdminApartmentsTable({ apartments }: AdminApartmentsTableProps) {
  const getCoverImage = (item: any): string => {
    const rawImages = item.images || item.listing_images || [];
    if (Array.isArray(rawImages) && rawImages.length > 0) {
      const cover = rawImages.find((img: any) => img?.is_cover || img?.isCover);
      const targetImg = cover || rawImages[0];
      if (typeof targetImg === "string") return targetImg;
      if (targetImg?.image_url) return targetImg.image_url;
      if (targetImg?.url) return targetImg.url;
    }
    if (typeof item.image_url === "string" && item.image_url) return item.image_url;
    return "/images/placeholder.jpg";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#ECE7DE] bg-[#FDFBF7] px-6 py-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-[#0F3040]">Property Listings</h2>
          <p className="text-xs text-gray-500">Manage and publish apartments on Sahara Touch</p>
        </div>
        <span className="text-xs font-bold text-[#C9956B]">
          Total: {apartments.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="border-b border-[#ECE7DE] bg-[#FDFBF7]/50 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-6 py-4">Property</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Price / Night</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE7DE]">
            {apartments.map((item) => {
              const imageUrl = getCoverImage(item);
              const targetId = item.id || item.slug;

              return (
                <tr key={item.id} className="transition-colors hover:bg-[#FDFBF7]/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 border border-gray-200">
                        <Image
                          src={imageUrl}
                          alt={item.title || "Apartment"}
                          fill
                          unoptimized={imageUrl.startsWith("http")}
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F3040] line-clamp-1">{item.title}</p>
                        <p className="text-xs text-gray-400 line-clamp-1">{item.address || "No address provided"}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-700">
                    {item.city || "Laâyoune"}
                  </td>

                  <td className="px-6 py-4 font-bold text-[#0F3040]">
                    {item.price} {item.currency || "MAD"}
                  </td>

                  <td className="px-6 py-4">
                    {item.is_published ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                        Pending
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/apartments/${targetId}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#ECE7DE] bg-white px-3 py-1.5 text-xs font-bold text-[#C9956B] shadow-sm transition-all hover:border-[#C9956B] hover:bg-[#FDFBF7]"
                    >
                      Preview ↗
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}