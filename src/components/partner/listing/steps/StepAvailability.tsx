"use client";

export default function StepAvailability() {
  return (
    <div className="space-y-6">

      <h2 className="text-2xl font-bold">
        Availability
      </h2>

      <label className="flex items-center gap-3">
        <input type="checkbox" />
        Always Available
      </label>

      <div className="grid gap-4 md:grid-cols-2">

        <input
          type="date"
          className="rounded-xl border p-3"
        />

        <input
          type="date"
          className="rounded-xl border p-3"
        />

      </div>

    </div>
  );
}