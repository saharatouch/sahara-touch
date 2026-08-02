export type CatalogListing = {
  id: string;
  title: string;
  location: string;
  description: string;
  price: number;
  unit: string;
  image?: string;
  rating: number;
  highlights: string[];
};

export const hotels: CatalogListing[] = [
  { id: "laayoune-suite", title: "Laayoune Maison des Dunes", location: "Laayoune", description: "A refined city retreat with calm interiors and attentive local hospitality.", price: 1850, unit: "night", image: "/images/hero.png", rating: 4.9, highlights: ["Breakfast included", "Concierge", "Airport transfer"] },
  { id: "dakhla-ocean", title: "Dakhla Ocean House", location: "Dakhla", description: "An intimate coastal escape designed around light, ocean air and privacy.", price: 2400, unit: "night", rating: 4.8, highlights: ["Ocean view", "Spa access", "Private terrace"] },
];

export const experiences: CatalogListing[] = [
  { id: "laayoune-culture", title: "Laayoune, privately guided", location: "Laayoune", description: "A considered introduction to local craft, cuisine and contemporary Saharan life.", price: 650, unit: "person", image: "/images/hero.png", rating: 4.9, highlights: ["Local guide", "Small group", "Half day"] },
  { id: "dakhla-sunset", title: "Dakhla sunset sailing", location: "Dakhla", description: "A quiet golden-hour sail along the lagoon with a private local crew.", price: 980, unit: "person", rating: 4.8, highlights: ["Private crew", "Sunset departure", "Refreshments"] },
];
