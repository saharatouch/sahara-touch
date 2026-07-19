import type { ListingType } from "@/types/listing";

export interface ListingFormData {
  type: ListingType;
  title: string;
  city: string;
  description: string;
  price: number;
}