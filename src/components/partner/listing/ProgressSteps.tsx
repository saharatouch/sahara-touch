interface ProgressStepsProps {
  step: number;
}

const steps = [
  "Service",
  "Basic Info",
  "Location",
  "Gallery",
  "Amenities",
  "Pricing",
  "Availability",
  "Publish",
];

export default function ProgressSteps({
  step,
}: ProgressStepsProps) {
  return (
    <div className="mb-10">

      <div className="mb-3 flex justify-between text-sm font-medium">
        <span>
          Step {step} of {steps.length}
        </span>

        <span>
          {steps[step - 1]}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-200">

        <div
          className="h-full rounded-full bg-[#C9A96E] transition-all duration-300"
          style={{
            width: `${(step / steps.length) * 100}%`,
          }}
        />

      </div>

    </div>
  );
}