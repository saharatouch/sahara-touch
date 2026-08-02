"use client";

import { useState } from "react";
import type { ListingFormData } from "../types";

const TOTAL_STEPS = 8;

export function useListingForm() {
  const [step, setStep] = useState(1);

  const [data, setData] = useState<ListingFormData>({
    type: "apartment",
    title: "",
    city: "",
    address: "",
    description: "",
    price: 0,
  });

  function update(values: Partial<ListingFormData>) {
    setData((prev) => ({
      ...prev,
      ...values,
    }));
  }

  function nextStep() {
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  }

  function previousStep() {
    setStep((prev) => Math.max(prev - 1, 1));
  }

  return {
    step,
    totalSteps: TOTAL_STEPS,
    data,
    update,
    nextStep,
    previousStep,
  };
}