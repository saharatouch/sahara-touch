import ImageUploader from "../gallery/ImageUploader";

export default function StepGallery() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Photos
        </h2>

        <p className="text-gray-500">
          Upload high quality photos.
        </p>
      </div>

      <ImageUploader />
    </div>
  );
}