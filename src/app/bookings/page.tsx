import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function BookingsPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
          <STContainer>
            <div className="mx-auto max-w-md text-center">
              <h1 className="text-3xl font-bold">Sign in required</h1>
              <p className="mt-3 text-muted-foreground">
                Please log in to view your bookings.
              </p>
            </div>
          </STContainer>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <h1 className="mb-8 text-4xl font-bold">My Bookings</h1>
          <div className="rounded-2xl border border-dashed border-[#C9A96E]/50 bg-white p-12 text-center">
            <p className="text-lg font-semibold">No bookings yet</p>
            <p className="mt-2 text-muted-foreground">
              Your upcoming reservations will appear here.
            </p>
          </div>
        </STContainer>
      </main>
    </>
  );
}
