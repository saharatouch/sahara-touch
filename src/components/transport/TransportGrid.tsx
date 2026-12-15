import TransportCard from "./TransportCard";
import type { TransportListing } from "@/lib/repositories/transports.repository";

type Props = {
  transports: TransportListing[];
};

export default function TransportGrid({ transports }: Props) {
  if (!transports || transports.length === 0) {
    return (
      <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#ECE7DE] bg-white/50 p-8 text-center">
        <h3 className="font-serif text-lg font-medium text-[#1D1A17]">
          No transport options found
        </h3>
        <p className="mt-1 text-sm text-[#716A63]">
          Try adjusting your search or filters to find available vehicles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {transports.map((transport) => (
        <TransportCard key={transport.id} transport={transport} />
      ))}
    </div>
  );
}