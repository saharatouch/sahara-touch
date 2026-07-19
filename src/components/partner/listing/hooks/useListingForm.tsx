"use client";

import { useState } from "react";
import type { ListingFormData } from "../types";

export function useListingForm() {
  const [step, setStep] = useState(1);

  const [data, setData] = useState<ListingFormData>({
    type: "apartment",
    title: "",
    city: "",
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
    setStep((prev) => prev + 1);
  }

  function previousStep() {
    setStep((prev) => Math.max(prev - 1, 1));
  }

  return {
    step,
    data,
    update,
    nextStep,
    previousStep,
  };
}