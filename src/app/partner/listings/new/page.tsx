import ListingForm from "@/components/partner/listing/ListingForm";

export default function NewListingPage() {
  return (
    <main className="mx-auto max-w-4xl p-10">

      <h1 className="mb-8 text-4xl font-bold">
        Add New Listing
      </h1>

      <ListingForm />

    </main>
  );
}