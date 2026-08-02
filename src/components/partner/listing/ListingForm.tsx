"use client";

import ProgressSteps from "./ProgressSteps";
import { useListingForm } from "./hooks/useListingForm";

import StepService from "./steps/StepService";
import StepBasicInfo from "./steps/StepBasicInfo";
import StepLocation from "./steps/StepLocation";

export default function ListingForm() {
  const form = useListingForm();

  const steps = [
    <StepService
      key="service"
      value={form.data.type}
      onChange={(value) =>
        form.update({
          type: value,
        })
      }
    />,

    <StepBasicInfo
      key="basic"
      data={form.data}
      onChange={form.update}
    />,

    <StepLocation
      key="location"
      city={form.data.city}
      address={form.data.address}
      onChange={form.update}
    />,
  ];

  return (
    <>
      <ProgressSteps step={form.step} />

      <div className="space-y-8">
        {steps[form.step - 1]}

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={form.previousStep}
            disabled={form.step === 1}
            className="rounded-xl border px-6 py-3 disabled:opacity-50"
          >
            Back
          </button>

          {form.step < steps.length ? (
            <button
              type="button"
              onClick={form.nextStep}
              className="rounded-xl bg-black px-6 py-3 text-white"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              className="rounded-xl bg-[#C9A96E] px-6 py-3 font-semibold text-white"
            >
              Save Listing
            </button>
          )}
        </div>
      </div>
    </>
  );
}