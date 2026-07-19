"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type DeleteListingDialogProps = {
  listingId: string;
  listingTitle: string;
  onConfirm: (id: string) => void;
};

export default function DeleteListingDialog({
  listingId,
  listingTitle,
  onConfirm,
}: DeleteListingDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="destructive"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <Trash2 className="size-4" />
        Delete
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold">Delete listing</h3>
            <p className="mt-2 text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">{listingTitle}</span>?
              This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  onConfirm(listingId);
                  setOpen(false);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
