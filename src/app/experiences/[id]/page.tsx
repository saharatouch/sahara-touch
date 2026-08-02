import { notFound } from "next/navigation";
import Navbar from "@/components/navigation/Navbar";
import CatalogDetailsPage from "@/components/catalog/CatalogDetailsPage";
import { experiences } from "@/data/catalog";
type Props = { params: Promise<{ id: string }> };
export default async function ExperienceDetailsPage({ params }: Props) { const { id } = await params; const experience = experiences.find((item) => item.id === id); if (!experience) notFound(); return <><Navbar /><CatalogDetailsPage listing={experience} collectionName="experiences" collectionHref="/experiences" /></>; }
