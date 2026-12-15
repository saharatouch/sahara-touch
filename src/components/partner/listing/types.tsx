import type { ListingType } from "@/types/listing";

export type ListingImageFormData = {
  imageUrl: string;
  altText: string;
  isCover: boolean;
  sortOrder: number;
};

export type AvailabilityDay = {
  enabled: boolean;
  from: string;
  to: string;
};

export type ListingAvailability = {
  monday: AvailabilityDay;
  tuesday: AvailabilityDay;
  wednesday: AvailabilityDay;
  thursday: AvailabilityDay;
  friday: AvailabilityDay;
  saturday: AvailabilityDay;
  sunday: AvailabilityDay;
};

export interface ListingFormData {
  type: ListingType;

  title: string;
  description: string;

  cityId: string;
  address: string;

  hasMapLocation: boolean;
  latitude: number | null;
  longitude: number | null;

  price: number;

  // 🏠 Stay (Apartments) & Camps
  hasGuestLimit: boolean;
  guests: number;
  bedrooms: number;
  bathrooms: number;

  // 📦 Inventory (Cars & Stay/Apartments)
  totalUnits: number;

  // 🚗 Cars
  brand: string;
  model: string;
  year: number | null;
  seats: number;
  transmission: string;
  fuel: string;
  minRentalDays: number;

  // 🎯 Tours & Transfers
  durationValue: number;
  durationType: "hours" | "days";
  duration: string;
  groupSize: number;

  // 🎉 Events
  startDate: string;
  endDate: string;
  startTime: string;
  eventCategory: string;
  artists: string;
  hasTicketLimit: boolean;
  totalTickets: number | null;

  // 🛠️ Shared
  amenities: string[];
  images: ListingImageFormData[];
  availability: ListingAvailability;
}