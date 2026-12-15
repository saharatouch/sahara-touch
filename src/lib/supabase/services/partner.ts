import { createClient } from "@/lib/supabase/server";

export async function getPartnerDashboard(userId: string) {
  const supabase = await createClient();

  const { data: listings, error } = await supabase
    .from("listings")
    .select("id,is_published,price")
    .eq("owner_id", userId);

  if (error) {
    console.error(error);
    return {
      totalListings: 0,
      publishedListings: 0,
      draftListings: 0,
      totalRevenue: 0,
    };
  }

  const totalListings = listings.length;

  const publishedListings = listings.filter(
    (l) => l.is_published
  ).length;

  const draftListings = totalListings - publishedListings;

  return {
    totalListings,
    publishedListings,
    draftListings,
    totalRevenue: 0,
  };
}