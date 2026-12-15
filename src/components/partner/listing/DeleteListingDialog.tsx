"use client";

import { useState } from "react";

import {
  Loader2,
  Trash2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type DeleteListingDialogProps = {
  listingId: string;
  listingTitle: string;
  onConfirm: (
    id: string
  ) => void | Promise<void>;
};

export default function DeleteListingDialog({
  listingId,
  listingTitle,
  onConfirm,
}: DeleteListingDialogProps) {
  const [open, setOpen] =
    useState(false);

  const [isDeleting, setIsDeleting] =
    useState(false);

  async function handleConfirm() {
    try {
      setIsDeleting(true);

      await onConfirm(
        listingId
      );

      setOpen(false);
    } catch (error) {
      console.error(
        "Delete listing dialog error:",
        error
      );
    } finally {
      setIsDeleting(false);
    }
  }

  function handleClose() {
    if (isDeleting) {
      return;
    }

    setOpen(false);
  }

  return (
    <>
      {/* DELETE BUTTON */}

      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={isDeleting}
        onClick={() =>
          setOpen(true)
        }
      >
        <Trash2 className="size-4" />

        Delete
      </Button>

      {/* DIALOG */}

      {open && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/50
            p-4
            backdrop-blur-sm
          "
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-listing-title"
        >
          {/* BACKDROP */}

          <button
            type="button"
            aria-label="Close dialog"
            className="absolute inset-0 cursor-default"
            onClick={handleClose}
            disabled={isDeleting}
          />

          {/* MODAL */}

          <div
            className="
              relative
              z-10
              w-full
              max-w-md
              overflow-hidden
              rounded-3xl
              border
              border-gray-200
              bg-white
              shadow-2xl
            "
          >
            {/* HEADER */}

            <div className="flex items-start justify-between border-b border-gray-100 p-6">
              <div className="flex items-center gap-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <Trash2 className="size-5" />
                </div>

                <div>
                  <h2
                    id="delete-listing-title"
                    className="text-lg font-bold text-gray-900"
                  >
                    Delete listing
                  </h2>

                  <p className="mt-0.5 text-sm text-gray-500">
                    Permanent action
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={isDeleting}
                className="
                  flex
                  size-9
                  items-center
                  justify-center
                  rounded-xl
                  text-gray-400
                  transition
                  hover:bg-gray-100
                  hover:text-gray-700
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* CONTENT */}

            <div className="p-6">
              <p className="text-sm leading-6 text-gray-600">
                Are you sure you want to
                delete this listing?
              </p>

              <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <p className="line-clamp-2 font-semibold text-gray-900">
                  {listingTitle}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4">
                <p className="text-sm leading-6 text-red-700">
                  This will permanently
                  remove the listing and
                  its associated images and
                  details. This action
                  cannot be undone.
                </p>
              </div>
            </div>

            {/* FOOTER */}

            <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50/70 p-6">
              <Button
                type="button"
                variant="outline"
                disabled={isDeleting}
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button
                type="button"
                variant="destructive"
                disabled={isDeleting}
                onClick={
                  handleConfirm
                }
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />

                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="size-4" />

                    Delete
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}