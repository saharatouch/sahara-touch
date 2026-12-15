import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PartnerHeader from "@/components/partner/PartnerHeader";
import { 
  MapPin, 
  Tag, 
  Bed, 
  Bath, 
  Users, 
  Car, 
  Calendar, 
  CheckCircle, 
  Clock, 
  XCircle,
  ArrowLeft
} from "lucide-react";

// 🔴 منع التخزين المؤقت لضمان تحديث البيانات فوراً
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function PartnerListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  const resolvedParams = await params;
  const listingId = resolvedParams.id;

  const supabase = await createClient();

  // 1. التحقق من تسجيل الدخول
  const { data: authData } = await supabase.auth.getUser();
  if (!authData?.user) {
    redirect("/auth/login");
  }

  const userId = authData.user.id;

  // 2. جلب الإعلان الخاص بـ Partner
  const { data: listing, error } = await supabase
    .from("listings")
    .select(`
      *,
      listing_images(*),
      apartment_details(*),
      car_details(*),
      camp_details(*),
      experience_details(*)
    `)
    .eq("id", listingId)
    .eq("owner_id", userId)
    .single();

  if (error || !listing) {
    notFound();
  }

  const images = listing.listing_images || [];
  const coverImage = images.find((img: any) => img.is_cover)?.image_url || images[0]?.image_url || "/placeholder.jpg";
  
  const apt = listing.apartment_details?.[0] || listing.apartment_details;
  const car = listing.car_details?.[0] || listing.car_details;
  const camp = listing.camp_details?.[0] || listing.camp_details;
  const exp = listing.experience_details?.[0] || listing.experience_details;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <PartnerHeader
          title={listing.title}
          description="View and review your listing status and details."
        />
        <Link
          href="/partner/listings"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 font-medium transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </Link>
      </div>

      {/* Status Bar */}
      <div className="rounded-xl border p-4 transition shadow-sm bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {listing.status === "pending" && (
              <div className="flex items-center gap-2 text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full text-sm font-medium border border-amber-200">
                <Clock className="w-4 h-4" /> Under Admin Review (Pending)
              </div>
            )}
            {listing.status === "approved" && (
              <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full text-sm font-medium border border-emerald-200">
                <CheckCircle className="w-4 h-4" /> Approved & Published
              </div>
            )}
            {listing.status === "rejected" && (
              <div className="flex items-center gap-2 text-red-700 bg-red-50 px-3 py-1.5 rounded-full text-sm font-medium border border-red-200">
                <XCircle className="w-4 h-4" /> Rejected
              </div>
            )}
          </div>
          <span className="text-xs text-neutral-400 font-mono">ID: {listing.id}</span>
        </div>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative h-72 md:h-96 rounded-2xl overflow-hidden border bg-neutral-100">
          <Image
            src={coverImage}
            alt={listing.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 h-72 md:h-96 overflow-y-auto pr-1">
          {images.map((img: any, idx: number) => (
            <div key={img.id || idx} className="relative h-32 rounded-xl overflow-hidden border bg-neutral-50">
              <Image
                src={img.image_url}
                alt={img.alt_text || "Listing Image"}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-lg font-semibold text-neutral-900">Description</h3>
            <p className="text-neutral-600 whitespace-pre-line leading-relaxed">
              {listing.description || "No description provided."}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-lg font-semibold text-neutral-900">Specifications</h3>

            {apt && (
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Bed className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Bedrooms</span>
                  <span className="font-semibold">{apt.bedrooms || 0}</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Bath className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Bathrooms</span>
                  <span className="font-semibold">{apt.bathrooms || 0}</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Users className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Guests</span>
                  <span className="font-semibold">{apt.guests || 1}</span>
                </div>
              </div>
            )}

            {car && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Car className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Brand</span>
                  <span className="font-semibold">{car.brand}</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <span className="block text-xs text-neutral-500 mt-6">Model</span>
                  <span className="font-semibold">{car.model}</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Users className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Seats</span>
                  <span className="font-semibold">{car.seats || "N/A"}</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-xl">
                  <Calendar className="w-5 h-5 mx-auto text-neutral-600 mb-1" />
                  <span className="block text-xs text-neutral-500">Year</span>
                  <span className="font-semibold">{car.year || "N/A"}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-lg font-semibold text-neutral-900">Pricing & Info</h3>
            <div className="flex items-baseline justify-between border-b pb-3">
              <span className="text-neutral-500 text-sm">Price</span>
              <span className="text-2xl font-bold text-neutral-900">{listing.price} {listing.currency || "MAD"}</span>
            </div>
            <div className="space-y-2 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-neutral-400" />
                <span className="capitalize">Type: {listing.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-neutral-400" />
                <span>Address: {listing.address || "N/A"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}