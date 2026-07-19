import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function BookingDetailPage({ params }: Props) {
  const { id } = await params;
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
            <h1 className="text-2xl font-bold">Sign in required</h1>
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
          <h1 className="mb-8 text-4xl font-bold">Booking #{id}</h1>
          <div className="rounded-2xl border border-dashed border-[#C9A96E]/50 bg-white p-12 text-center">
            <p className="text-lg font-semibold">Booking details</p>
            <p className="mt-2 text-muted-foreground">
              Booking management coming soon.
            </p>
          </div>
        </STContainer>
      </main>
    </>
  );
}
