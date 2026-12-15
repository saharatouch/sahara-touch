// src/lib/cars.ts
import { CarsRepository, type CarListing } from "@/lib/repositories/cars";

export async function getCars(): Promise<CarListing[]> {
  return await CarsRepository.getAllCars();
}

export async function getCar(id: string): Promise<CarListing | null> {
  return await CarsRepository.getCarById(id);
}