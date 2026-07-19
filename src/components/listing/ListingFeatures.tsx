type Feature = {
  label: string;
  value: string;
};

type ListingFeaturesProps = {
  features: Feature[];
};

export default function ListingFeatures({ features }: ListingFeaturesProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <div
          key={feature.label}
          className="flex items-center gap-3 rounded-xl border bg-white p-4"
        >
          <span className="text-[#C9A96E]">{feature.value}</span>
          <span className="text-sm font-medium">{feature.label}</span>
        </div>
      ))}
    </div>
  );
}
