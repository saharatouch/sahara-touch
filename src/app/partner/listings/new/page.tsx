import ListingForm from "@/components/partner/listing/ListingForm";
import { createClient } from "@/lib/supabase/server";
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewListingPage() {
  const supabase = await createClient();

  const { data: cities, error } = await supabase
    .from("cities")
    .select("id, name, region")
    .eq("is_active", true)
    .order("name");

  if (error) {
    console.error("Failed to load cities:", error);
  }

  const orderedCities = [...(cities ?? [])].sort((a, b) => {
    if (a.name === "Laayoune") {
      return -1;
    }
    if (b.name === "Laayoune") {
      return 1;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6 pt-2 sm:pt-4 pb-16">
      {/* BACK BUTTON */}
      <Link
        href="/partner/listings"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#16191D] transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to listings</span>
      </Link>

      {/* HEADER BANNER */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#16191D] p-6 sm:p-8 text-white shadow-xl border border-[#C9956B]/30">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-[#C9956B]/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9956B]/20 border border-[#C9956B]/40 text-[#C9956B] text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase backdrop-blur-md">
            <Sparkles size={11} className="animate-pulse" />
            <span>New Experience</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white">
            Add New Listing
          </h1>

          <p className="text-xs text-gray-300 font-light max-w-xl">
            Create and publish a new luxury stay, camp, or desert activity on the Sahara Touch marketplace.
          </p>
        </div>
      </div>

      {/* FORM WRAPPER */}
      <div className="rounded-2xl sm:rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-xs">
        <ListingForm cities={orderedCities} />
      </div>
    </div>
  );
}