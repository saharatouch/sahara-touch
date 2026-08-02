import Link from "next/link";
import { Heart, Search } from "lucide-react";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";

export const metadata = {
  title: "Saved stays | Sahara Touch",
  description: "View your saved luxury stays and travel experiences in Southern Morocco.",
};

export default function FavoritesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5] pb-20 pt-32 sm:pt-36">
        <STContainer>
          <section className="mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9956B]">
              Your collection
            </p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#171411] sm:text-5xl">
                  Saved for later
                </h1>
                <p className="mt-3 max-w-xl text-base leading-7 text-[#746D66] sm:text-lg">
                  Keep the places that feel right, then return when you are ready to plan your journey.
                </p>
              </div>
              <div className="flex size-14 items-center justify-center rounded-full bg-[#F3E7DC] text-[#C9956B]" aria-hidden="true">
                <Heart className="size-6" />
              </div>
            </div>

            <div className="mt-12 rounded-[32px] border border-dashed border-[#DECDBD] bg-white px-6 py-16 text-center shadow-[0_20px_60px_rgba(37,28,21,0.06)] sm:px-12">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F8F3ED] text-[#C9956B]" aria-hidden="true">
                <Heart className="size-7" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#171411]">
                Your saved places will appear here
              </h2>
              <p className="mx-auto mt-3 max-w-md leading-7 text-[#746D66]">
                Explore our considered collection of stays and save the ones you would like to revisit.
              </p>
              <Link
                href="/apartments"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C9956B] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(201,149,107,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B8875B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9956B]"
              >
                <Search className="size-4" />
                Explore stays
              </Link>
            </div>
          </section>
        </STContainer>
      </main>
    </>
  );
}
