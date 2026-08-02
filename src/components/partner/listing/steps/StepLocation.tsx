"use client";

interface StepLocationProps {
  city: string;
  address: string;
  onChange: (values: {
    city?: string;
    address?: string;
  }) => void;
}

const cities = [
  "Laayoune",
  "Dakhla",
  "Boujdour",
  "Smara",
  "Agadir",
  "Marrakech",
  "Casablanca",
];

export default function StepLocation({
  city,
  address,
  onChange,
}: StepLocationProps) {
  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold">
          Location
        </h2>

        <p className="text-gray-500">
          Where is your service located?
        </p>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          City
        </label>

        <select
          value={city}
          onChange={(e) =>
            onChange({ city: e.target.value })
          }
          className="w-full rounded-xl border p-3"
        >
          <option value="">
            Select a city
          </option>

          {cities.map((city) => (
            <option
              key={city}
              value={city}
            >
              {city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Address
        </label>

        <input
          value={address}
          onChange={(e) =>
            onChange({
              address: e.target.value,
            })
          }
          placeholder="Street, district..."
          className="w-full rounded-xl border p-3"
        />
      </div>

    </div>
  );
}