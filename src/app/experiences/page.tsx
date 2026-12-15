import { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import ExperienceHero from "@/components/experiences/ExperienceHero";
import ExperienceFilters from "@/components/experiences/ExperienceFilters";
import ExperienceGrid, { Experience } from "@/components/experiences/ExperienceGrid";
import { getExperiencesListings } from "@/lib/repositories/experiences";

export const metadata: Metadata = {
  title: "Private Experiences | Sahara Touch",
  description: "Curated Saharan activities, private expeditions, and ocean adventures in Southern Morocco.",
};

export const revalidate = 60;

export default async function ExperiencesPage() {
  const dbExperiences = await getExperiencesListings();

  // تحويل ListingItem إلى الشكل الذي يتوقعه ExperienceGrid (Experience)
  const experiences: Experience[] = dbExperiences.map((item) => {
    const details = item.details || {};

    return {
      id: item.id,
      title: item.title,
      category: details.language ? `Tour (${details.language})` : "Private Activity",
      image: item.image_url || "/images/categories/experiences/buggy.jpg",
      duration: details.duration || "Full Day",
      location: item.city || "Moroccan Sahara",
      price: item.price,
      rating: item.rating || 5.0,
      badge: item.rating >= 4.8 ? "Top Rated" : undefined,
    };
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />

      {/* Hero Header */}
      <ExperienceHero />

      {/* Main Content Grid */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ExperienceFilters />
        <ExperienceGrid items={experiences} />
      </main>
    </div>
  );
}