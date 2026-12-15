"use client";

import { useState } from "react";
import { Trash2, X } from "lucide-react";

import { deleteListingAction } from "@/app/partner/listings/actions";

type Props = {
  listingId: string;
  listingTitle: string;
};

export default function DeleteListingButton({
  listingId,
  listingTitle,
}: Props) {
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] =
    useState(false);
  const [error, setError] =
    useState<string | null>(null);

  async function handleDelete() {
    if (isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      const result =
        await deleteListingAction(
          listingId,
        );

      if (!result.success) {
        setError(
          result.error ??
            "Unable to delete the listing.",
        );

        setIsDeleting(false);

        return;
      }

      /*
       * The Server Action already calls
       * revalidatePath().
       *
       * Close the modal after success.
       */
      setOpen(false);
    } catch (error) {
      console.error(
        "DELETE LISTING BUTTON:",
        error,
      );

      setError(
        "Something went wrong. Please try again.",
      );

      setIsDeleting(false);
    }
  }

  return (
    <>
      {/* DELETE BUTTON */}

      <button
        type="button"
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        className="
          inline-flex
          items-center
          gap-2
          rounded-xl
          border
          border-red-200
          bg-white
          px-4
          py-2.5
          text-sm
          font-semibold
          text-red-600
          transition
          hover:bg-red-50
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <Trash2
          size={16}
          strokeWidth={2}
        />

        Delete
      </button>

      {/* CONFIRMATION MODAL */}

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
          onMouseDown={(event) => {
            /*
             * Close only when clicking the
             * backdrop itself.
             */
            if (
              event.target ===
              event.currentTarget
            ) {
              if (!isDeleting) {
                setOpen(false);
              }
            }
          }}
        >
          <div
            className="
              w-full
              max-w-md
              rounded-3xl
              bg-white
              p-6
              shadow-2xl
            "
          >
            {/* HEADER */}

            <div className="flex items-start justify-between gap-4">
              <div>
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-red-50
                    text-red-600
                  "
                >
                  <Trash2 size={22} />
                </div>

                <h2
                  className="
                    mt-5
                    text-xl
                    font-bold
                    text-gray-900
                  "
                >
                  Delete listing?
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!isDeleting) {
                    setOpen(false);
                  }
                }}
                disabled={isDeleting}
                className="
                  rounded-full
                  p-2
                  text-gray-400
                  transition
                  hover:bg-gray-100
                  hover:text-gray-700
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* MESSAGE */}

            <div className="mt-4">
              <p className="text-sm leading-6 text-gray-600">
                Are you sure you want to
                delete{" "}
                <span className="font-semibold text-gray-900">
                  &quot;{listingTitle}&quot;
                </span>
                ?
              </p>

              <p className="mt-3 text-sm leading-6 text-red-600">
                This action cannot be undone.
                All information and images
                associated with this listing
                will also be removed.
              </p>
            </div>

            {/* ERROR */}

            {error && (
              <div
                className="
                  mt-4
                  rounded-xl
                  border
                  border-red-200
                  bg-red-50
                  px-4
                  py-3
                  text-sm
                  text-red-700
                "
              >
                {error}
              </div>
            )}

            {/* ACTIONS */}

            <div
              className="
                mt-6
                flex
                flex-col-reverse
                gap-3
                sm:flex-row
                sm:justify-end
              "
            >
              <button
                type="button"
                onClick={() => {
                  if (!isDeleting) {
                    setOpen(false);
                  }
                }}
                disabled={isDeleting}
                className="
                  rounded-xl
                  border
                  border-gray-200
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-gray-700
                  transition
                  hover:bg-gray-50
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-red-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-red-700
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {isDeleting ? (
                  <>
                    <span
                      className="
                        h-4
                        w-4
                        animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white
                      "
                    />

                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />

                    Delete listing
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
