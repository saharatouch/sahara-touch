import { notFound } from "next/navigation";
import Navbar from "@/components/navigation/Navbar";
import CatalogDetailsPage from "@/components/catalog/CatalogDetailsPage";
import { hotels } from "@/data/catalog";
type Props = { params: Promise<{ id: string }> };
export default async function HotelDetailsPage({ params }: Props) { const { id } = await params; const hotel = hotels.find((item) => item.id === id); if (!hotel) notFound(); return <><Navbar /><CatalogDetailsPage listing={hotel} collectionName="hotels" collectionHref="/hotels" /></>; }
