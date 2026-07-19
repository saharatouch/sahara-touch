"use client";

import StepBasicInfo from "./steps/StepBasicInfo";
import StepService from "./steps/StepService";
import { useListingForm } from "./hooks/useListingForm";

export default function ListingForm() {
  const form = useListingForm();

  return (
    <div className="space-y-8">

      {form.step === 1 && (
        <StepService
          value={form.data.type}
          onChange={(value) =>
            form.update({
              type: value,
            })
          }
        />
      )}

      {form.step === 2 && (
        <StepBasicInfo
          data={form.data}
          onChange={form.update}
        />
      )}

      <div className="flex items-center justify-between">

        <button
          type="button"
          onClick={form.previousStep}
          disabled={form.step === 1}
          className="rounded-xl border px-6 py-3 disabled:opacity-50"
        >
          Back
        </button>

        {form.step < 2 ? (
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
  );
}