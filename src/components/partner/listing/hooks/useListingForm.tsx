"use client";

import { useState, useEffect } from "react";
import type { ListingAvailability, ListingFormData } from "../types";

const TOTAL_STEPS = 8;

export function createDefaultAvailability(): ListingAvailability {
  return {
    monday: { enabled: true, from: "12:00", to: "12:00" },
    tuesday: { enabled: true, from: "12:00", to: "12:00" },
    wednesday: { enabled: true, from: "12:00", to: "12:00" },
    thursday: { enabled: true, from: "12:00", to: "12:00" },
    friday: { enabled: true, from: "12:00", to: "12:00" },
    saturday: { enabled: true, from: "12:00", to: "12:00" },
    sunday: { enabled: true, from: "12:00", to: "12:00" },
  };
}

export const INITIAL_DATA: ListingFormData = {
  type: "apartment",
  title: "",
  description: "",
  cityId: "",
  address: "",
  hasMapLocation: false,
  latitude: null,
  longitude: null,
  price: 0,
  hasGuestLimit: false,
  guests: 1,
  bedrooms: 1,
  bathrooms: 1,
  totalUnits: 1,
  brand: "",
  model: "",
  year: null,
  seats: 5,
  transmission: "",
  fuel: "",
  minRentalDays: 1,
  durationValue: 1,
  durationType: "hours",
  duration: "1 hour",
  groupSize: 1,
  startDate: "",
  endDate: "",
  startTime: "",
  eventCategory: "",
  artists: "",
  hasTicketLimit: false,
  totalTickets: 50,
  amenities: [],
  images: [],
  availability: createDefaultAvailability(),
};

export function useListingForm(initialData?: ListingFormData) {
  const [step, setStep] = useState(1);

  const [data, setData] = useState<ListingFormData>(
    initialData ?? { ...INITIAL_DATA, availability: createDefaultAvailability() }
  );

  useEffect(() => {
    if (initialData) {
      setData(initialData);
    }
  }, [initialData]);

  function update(values: Partial<ListingFormData>) {
    setData((previous) => {
      const updated = { ...previous, ...values };

      if (values.durationValue !== undefined || values.durationType !== undefined) {
        const val = updated.durationValue || 1;
        const type = updated.durationType || "hours";
        updated.duration = `${val} ${
          type === "hours" ? (val > 1 ? "hours" : "hour") : val > 1 ? "days" : "day"
        }`;
      }

      return updated;
    });
  }

  function nextStep() {
    setStep((previous) => Math.min(previous + 1, TOTAL_STEPS));
  }

  function previousStep() {
    setStep((previous) => Math.max(previous - 1, 1));
  }

  function goToStep(stepNumber: number) {
    setStep(Math.min(Math.max(stepNumber, 1), TOTAL_STEPS));
  }

  function reset(values?: ListingFormData) {
    setStep(1);
    setData(
      values ?? initialData ?? { ...INITIAL_DATA, availability: createDefaultAvailability() }
    );
  }

  return {
    step,
    totalSteps: TOTAL_STEPS,
    data,
    update,
    nextStep,
    previousStep,
    goToStep,
    reset,
  };
}