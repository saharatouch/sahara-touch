"use client";

import { useRef, useState } from "react";

export default function ImageUploader() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<string[]>([]);

  function handleFiles(files: FileList | null) {
    if (!files) return;

    const previews = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );

    setImages((prev) => [...prev, ...previews]);
  }

  return (
    <div className="space-y-6">

      <div
        onClick={() => inputRef.current?.click()}
        className="flex h-52 cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed hover:border-black"
      >
        <p className="text-gray-500">
          Click to upload photos
        </p>
      </div>

      <input
        ref={inputRef}
        hidden
        multiple
        type="file"
        accept="image/*"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            className="h-36 w-full rounded-xl object-cover"
          />
        ))}
      </div>

    </div>
  );
}