"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
} from "react";

import {
  ImagePlus,
  Star,
  Trash2,
  Upload,
  Loader2,
} from "lucide-react";

import type {
  ListingFormData,
  ListingImageFormData,
} from "../types";

import { createClient } from "@/lib/supabase/client";

interface StepImagesProps {
  data: ListingFormData;

  onChange: (
    values: Partial<ListingFormData>
  ) => void;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const STORAGE_BUCKET = "listing-images";

export default function StepImages({
  data,
  onChange,
}: StepImagesProps) {
  const inputRef =
    useRef<HTMLInputElement>(null);

  const [isUploading, setIsUploading] =
    useState(false);

  const [uploadError, setUploadError] =
    useState<string | null>(null);

  /*
  |--------------------------------------------------------------------------
  | UPLOAD FILE
  |--------------------------------------------------------------------------
  */

  async function uploadFile(
    file: File
  ): Promise<string> {
    const supabase =
      createClient();

    const extension =
      file.name
        .split(".")
        .pop()
        ?.toLowerCase() || "jpg";

    const filePath =
      `temporary/${crypto.randomUUID()}.${extension}`;

    const {
      error,
    } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(
        filePath,
        file,
        {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        }
      );

    if (error) {
      throw new Error(
        `Failed to upload ${file.name}: ${error.message}`
      );
    }

    const {
      data: publicUrlData,
    } =
      supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(
          filePath
        );

    const publicUrl =
      publicUrlData.publicUrl;

    if (!publicUrl) {
      throw new Error(
        `Failed to generate image URL for ${file.name}.`
      );
    }

    return publicUrl;
  }

  /*
  |--------------------------------------------------------------------------
  | HANDLE FILE CHANGE
  |--------------------------------------------------------------------------
  */

  async function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.target.files ?? []
    );

    if (files.length === 0) {
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      /*
       * VALIDATE FILES
       */

      for (const file of files) {
        if (
          !ALLOWED_TYPES.includes(
            file.type
          )
        ) {
          throw new Error(
            `${file.name}: only JPG, PNG and WebP images are allowed.`
          );
        }

        if (
          file.size >
          MAX_FILE_SIZE
        ) {
          throw new Error(
            `${file.name}: image must be smaller than 10MB.`
          );
        }
      }

      /*
       * UPLOAD FILES
       */

      const newImages: ListingImageFormData[] =
        [];

      for (
        let index = 0;
        index < files.length;
        index++
      ) {
        const file =
          files[index];

        if (!file) {
          continue;
        }

        const imageUrl =
          await uploadFile(
            file
          );

        newImages.push({
          imageUrl,

          altText:
            file.name,

          isCover:
            data.images.length ===
              0 &&
            index === 0,

          sortOrder:
            data.images.length +
            index,
        });
      }

      /*
       * UPDATE FORM STATE
       */

      onChange({
        images: [
          ...data.images,
          ...newImages,
        ],
      });
    } catch (error) {
      console.error(
        "Image upload error:",
        error
      );

      setUploadError(
        error instanceof Error
          ? error.message
          : "Failed to upload image."
      );
    } finally {
      setIsUploading(false);

      /*
       * Allow selecting the same
       * file again.
       */

      event.target.value = "";
    }
  }

  /*
  |--------------------------------------------------------------------------
  | DELETE STORAGE IMAGE
  |--------------------------------------------------------------------------
  */

  async function deleteStorageImage(
    imageUrl: string
  ) {
    try {
      const supabase =
        createClient();

      const marker =
        `/storage/v1/object/public/${STORAGE_BUCKET}/`;

      const index =
        imageUrl.indexOf(
          marker
        );

      if (index === -1) {
        return;
      }

      const path =
        imageUrl.slice(
          index +
            marker.length
        );

      if (!path) {
        return;
      }

      const {
        error,
      } =
        await supabase.storage
          .from(
            STORAGE_BUCKET
          )
          .remove([
            path,
          ]);

      if (error) {
        console.error(
          "Storage delete error:",
          error
        );
      }
    } catch (error) {
      console.error(
        "Storage delete exception:",
        error
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | REMOVE IMAGE
  |--------------------------------------------------------------------------
  */

  async function removeImage(
    index: number
  ) {
    const image =
      data.images[index];

    if (!image) {
      return;
    }

    /*
     * Delete from Supabase Storage
     * if this is a real uploaded URL.
     */

    if (
      image.imageUrl &&
      image.imageUrl.startsWith(
        "http"
      )
    ) {
      await deleteStorageImage(
        image.imageUrl
      );
    }

    /*
     * Remove from form state.
     */

    const images =
      data.images
        .filter(
          (
            _,
            imageIndex
          ) =>
            imageIndex !==
            index
        )
        .map(
          (
            item,
            imageIndex
          ) => ({
            ...item,

            sortOrder:
              imageIndex,

            /*
             * First image becomes
             * cover automatically.
             */

            isCover:
              imageIndex ===
              0,
          })
        );

    onChange({
      images,
    });
  }

  /*
  |--------------------------------------------------------------------------
  | SET COVER
  |--------------------------------------------------------------------------
  */

  function setCover(
    index: number
  ) {
    const images =
      data.images.map(
        (
          image,
          imageIndex
        ) => ({
          ...image,

          isCover:
            imageIndex ===
            index,
        })
      );

    onChange({
      images,
    });
  }

  /*
  |--------------------------------------------------------------------------
  | MOVE IMAGE
  |--------------------------------------------------------------------------
  */

  function moveImage(
    index: number,
    direction:
      | "left"
      | "right"
  ) {
    const targetIndex =
      direction ===
      "left"
        ? index - 1
        : index + 1;

    if (
      targetIndex < 0 ||
      targetIndex >=
        data.images.length
    ) {
      return;
    }

    const images = [
      ...data.images,
    ];

    [
      images[index],
      images[targetIndex],
    ] = [
      images[targetIndex],
      images[index],
    ];

    const reordered =
      images.map(
        (
          image,
          imageIndex
        ) => ({
          ...image,

          sortOrder:
            imageIndex,
        })
      );

    /*
     * Check whether a cover exists.
     */

    const hasCover =
      reordered.some(
        (image) =>
          image.isCover
      );

    /*
     * If there is no cover,
     * first image becomes cover.
     */

    if (
      !hasCover &&
      reordered.length > 0
    ) {
      reordered[0] = {
        ...reordered[0],

        isCover: true,
      };
    }

    onChange({
      images:
        reordered,
    });
  }

  /*
  |--------------------------------------------------------------------------
  | OPEN FILE SELECTOR
  |--------------------------------------------------------------------------
  */

  function openFileSelector() {
    if (isUploading) {
      return;
    }

    inputRef.current?.click();
  }

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <section className="space-y-8">

      {/* HEADER */}

      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 5
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Add your photos
        </h2>

        <p className="mt-2 text-gray-500">
          Great photos help travelers
          understand your service and
          make better decisions.
        </p>
      </div>

      {/* UPLOAD */}

      <div
        onClick={
          openFileSelector
        }
        className={`group rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50 p-10 text-center transition ${
          isUploading
            ? "cursor-not-allowed opacity-70"
            : "cursor-pointer hover:border-[#C9956B] hover:bg-[#C9956B]/5"
        }`}
      >
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white shadow-sm">
          {isUploading ? (
            <Loader2 className="size-7 animate-spin text-[#C9956B]" />
          ) : (
            <ImagePlus className="size-7 text-[#C9956B]" />
          )}
        </div>

        <h3 className="mt-5 text-lg font-semibold text-[#111827]">
          {isUploading
            ? "Uploading photos..."
            : "Upload photos"}
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
          Add clear and high-quality
          photos.
          <br />
          JPG, PNG or WebP —
          maximum 10MB per image.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition group-hover:bg-neutral-800">
          {isUploading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="size-4" />
              Choose photos
            </>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={
            handleFileChange
          }
          disabled={isUploading}
          className="hidden"
        />
      </div>

      {/* ERROR */}

      {uploadError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">
            {uploadError}
          </p>
        </div>
      )}

      {/* IMAGES */}

      {data.images.length >
        0 && (
        <div className="space-y-5">

          <div>
            <h3 className="text-lg font-semibold text-[#111827]">
              Your photos
            </h3>

            <p className="text-sm text-gray-500">
              {data.images.length}{" "}
              {data.images.length ===
              1
                ? "photo"
                : "photos"}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {data.images.map(
              (
                image,
                index
              ) => (
                <div
                  key={`${image.imageUrl}-${index}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >

                  {/* IMAGE */}

                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">

                    <img
                      src={
                        image.imageUrl
                      }
                      alt={
                        image.altText ||
                        `Listing photo ${
                          index + 1
                        }`
                      }
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    {/* COVER */}

                    {image.isCover && (
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#9A6B3F] shadow-sm">
                        <Star className="size-3.5 fill-current" />
                        Cover
                      </div>
                    )}

                    {/* NUMBER */}

                    <div className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/70 text-xs font-semibold text-white">
                      {index + 1}
                    </div>

                  </div>

                  {/* CONTROLS */}

                  <div className="space-y-3 p-4">

                    {/* MOVE */}

                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={() =>
                          moveImage(
                            index,
                            "left"
                          )
                        }
                        disabled={
                          index ===
                            0 ||
                          isUploading
                        }
                        className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        ← Move
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          moveImage(
                            index,
                            "right"
                          )
                        }
                        disabled={
                          index ===
                            data.images.length -
                              1 ||
                          isUploading
                        }
                        className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        Move →
                      </button>

                    </div>

                    {/* COVER / DELETE */}

                    <div className="flex gap-2">

                      {!image.isCover && (
                        <button
                          type="button"
                          onClick={() =>
                            setCover(
                              index
                            )
                          }
                          disabled={
                            isUploading
                          }
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#C9956B] px-3 py-2 text-xs font-semibold text-[#9A6B3F] transition hover:bg-[#C9956B]/10 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Star className="size-3.5" />
                          Set cover
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          removeImage(
                            index
                          )
                        }
                        disabled={
                          isUploading
                        }
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 className="size-3.5" />
                        Remove
                      </button>

                    </div>

                  </div>
                </div>
              )
            )}

          </div>
        </div>
      )}

      {/* TIPS */}

      <div className="rounded-2xl bg-[#FBF7F2] p-5">

        <h3 className="font-semibold text-[#111827]">
          Photo tips
        </h3>

        <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">

          <li>
            • Use bright, clear and
            high-quality photos.
          </li>

          <li>
            • Show the most important
            features of your service.
          </li>

          <li>
            • Your cover photo should
            be your best photo.
          </li>

          <li>
            • Avoid blurry or heavily
            edited photos.
          </li>

        </ul>

      </div>

    </section>
  );
}