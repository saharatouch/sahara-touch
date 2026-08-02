import Navbar from "@/components/navigation/Navbar";
import CatalogIndexPage from "@/components/catalog/CatalogIndexPage";
import { hotels } from "@/data/catalog";

export const metadata = { title: "Luxury hotels | Sahara Touch", description: "Discover considered luxury hotels across Southern Morocco." };
export default function HotelsPage() { return <><Navbar /><CatalogIndexPage eyebrow="Hotel collection" title="Stay somewhere exceptional" description="A small, discerning collection of hotels chosen for their setting, service and sense of calm." listings={hotels} path="/hotels" /></>; }
