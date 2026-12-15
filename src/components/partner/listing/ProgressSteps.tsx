interface ProgressStepsProps {
  step: number;
}

const steps = [
  "Service",
  "Basic Info",
  "Location",
  "Details",
  "Gallery",
  "Pricing",
  "Availability",
  "Publish",
];

export default function ProgressSteps({
  step,
}: ProgressStepsProps) {
  const currentStep =
    Math.min(
      Math.max(step, 1),
      steps.length
    );

  const progress =
    (currentStep / steps.length) * 100;

  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center justify-between gap-4 text-sm font-medium">
        <span className="text-gray-500">
          Step {currentStep} of{" "}
          {steps.length}
        </span>

        <span className="font-semibold text-[#111827]">
          {steps[currentStep - 1]}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-[#C9A96B] transition-all duration-300"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <div className="mt-3 grid grid-cols-8 gap-1">
        {steps.map(
          (_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition ${
                index <
                currentStep
                  ? "bg-[#C9956B]"
                  : "bg-gray-200"
              }`}
            />
          )
        )}
      </div>
    </div>
  );
}