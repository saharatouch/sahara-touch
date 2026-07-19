"use client";

type EventFormData = {
  duration: string;
  maxGuests: number;
};

type Props = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

export default function EventForm({ data, onChange }: Props) {
  function set(field: keyof EventFormData, value: string | number) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Event Details</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Duration</label>
          <input
            type="text"
            value={data.duration}
            onChange={(e) => set("duration", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
            placeholder="e.g. 3 hours"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Max Guests</label>
          <input
            type="number"
            min={1}
            max={1000}
            value={data.maxGuests}
            onChange={(e) => set("maxGuests", Number(e.target.value))}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>
    </div>
  );
}
