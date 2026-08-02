import Navbar from "@/components/navigation/Navbar";
import CatalogIndexPage from "@/components/catalog/CatalogIndexPage";
import { experiences } from "@/data/catalog";
export const metadata = { title: "Experiences | Sahara Touch", description: "Private, premium experiences in Southern Morocco." };
export default function ExperiencesPage() { return <><Navbar /><CatalogIndexPage eyebrow="Private experiences" title="See Southern Morocco differently" description="Meaningful local experiences, designed with the ease and attention of a private host." listings={experiences} path="/experiences" /></>; }
