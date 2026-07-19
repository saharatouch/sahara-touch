import TransferCard from "./TransferCard";
import type { Transfer } from "@/types/transfer";

type Props = {
  transfers: Transfer[];
};

export default function TransferGrid({
  transfers,
}: Props) {
  if (transfers.length === 0) {
    return (
      <p className="mt-6 text-muted-foreground">
        No transfers found.
      </p>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {transfers.map((transfer) => (
        <TransferCard
          key={transfer.id}
          transfer={transfer}
        />
      ))}
    </div>
  );
}