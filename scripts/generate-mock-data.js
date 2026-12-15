/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("fs");
const path = require("path");

const OUTPUT = path.join(__dirname, "../src/data");

if (!fs.existsSync(OUTPUT)) {
  fs.mkdirSync(OUTPUT, { recursive: true });
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[random(0, arr.length - 1)];
}

function slug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function save(file, data) {
  fs.writeFileSync(
    path.join(OUTPUT, file),
    JSON.stringify(data, null, 2),
    "utf8"
  );

  console.log("✔ " + file);
}

const cities = [
  "Laayoune",
  "Dakhla",
  "Boujdour",
  "Smara",
];

const stayTitles = [
  "Luxury Ocean Apartment",
  "Premium City Apartment",
  "Modern Studio",
  "Family Apartment",
  "Executive Apartment",
  "Sea View Apartment",
  "Atlantic Residence",
  "Business Apartment",
  "Comfort Apartment",
  "Luxury Penthouse",

  "Atlantic Boutique Hotel",
  "Sahara Palace Hotel",
  "Premium Hotel",
  "Luxury Suites",
  "Golden Hotel",

  "Golden Dunes Camp",
  "Luxury Desert Camp",
  "Premium Camp",
  "Nomad Camp",
  "Eco Camp",
];

const amenities = [
  "WiFi",
  "Parking",
  "Kitchen",
  "Smart TV",
  "Breakfast",
  "Pool",
  "Restaurant",
  "Air Conditioning",
  "Guide",
  "Airport Transfer",
];

function generateStays() {

  const data = [];

  for (let i = 1; i <= 60; i++) {

    let type = "apartment";

    if (i > 30 && i <= 45) type = "hotel";

    if (i > 45) type = "camp";

    const title = pick(stayTitles);

    data.push({

      id: `stay-${i}`,

      type,

      title,

      slug: slug(title + "-" + i),

      city: pick(cities),

      address: "Southern Morocco",

      description:
        "Beautiful accommodation with premium comfort and excellent service.",

      price: random(350, 1800),

      rating: Number((Math.random() * 1 + 4).toFixed(1)),

      reviews: random(20, 500),

      guests: random(2, 8),

      bedrooms: random(1, 4),

      bathrooms: random(1, 3),

      image: "/images/categories/stay.png",

      gallery: [
        "/images/categories/stay.png",
        "/images/categories/stay.png",
        "/images/categories/stay.png",
      ],

      amenities: [
        pick(amenities),
        pick(amenities),
        pick(amenities),
        pick(amenities),
      ],

      featured: Math.random() > 0.7,

      recommended: Math.random() > 0.5,

      popular: Math.random() > 0.5,

      isNew: Math.random() > 0.8,

      discount: random(0, 25),
    });
  }

  return data;
}
const carBrands = [
  ["Toyota", "Land Cruiser Prado"],
  ["Toyota", "Corolla"],
  ["Toyota", "Hilux"],
  ["Hyundai", "Tucson"],
  ["Hyundai", "Accent"],
  ["Kia", "Sportage"],
  ["Kia", "Picanto"],
  ["Dacia", "Duster"],
  ["Renault", "Clio"],
  ["Ford", "Ranger"],
  ["Mercedes", "V-Class"],
  ["Volkswagen", "Golf"],
];

const carFeatures = [
  "Bluetooth",
  "GPS",
  "Air Conditioning",
  "USB Charger",
  "Rear Camera",
  "Cruise Control",
  "Parking Sensors",
  "Apple CarPlay",
  "Android Auto",
];

function generateCars() {

  const data = [];

  for (let i = 1; i <= 30; i++) {

    const car = pick(carBrands);

    data.push({

      id: `car-${i}`,

      brand: car[0],

      model: car[1],

      slug: slug(`${car[0]}-${car[1]}-${i}`),

      city: pick(cities),

      year: random(2019, 2026),

      pricePerDay: random(250, 1200),

      seats: random(4, 8),

      doors: random(4, 5),

      transmission:
        Math.random() > 0.35 ? "automatic" : "manual",

      fuel: pick([
        "gasoline",
        "diesel",
        "hybrid",
      ]),

      image: "/images/categories/cars.png",

      gallery: [
        "/images/categories/cars.png",
        "/images/categories/cars.png",
        "/images/categories/cars.png",
      ],

      description:
        "Reliable rental vehicle for business and leisure trips across Southern Morocco.",

      features: [
        pick(carFeatures),
        pick(carFeatures),
        pick(carFeatures),
        pick(carFeatures),
        pick(carFeatures),
      ],

      rating: Number((Math.random() + 4).toFixed(1)),

      reviews: random(10, 300),

      featured: Math.random() > 0.7,

      recommended: Math.random() > 0.5,

      popular: Math.random() > 0.5,

      isNew: Math.random() > 0.8,

      discount: random(0, 20),
    });

  }

  return data;

}
const experienceTitles = [
  "Desert Safari",
  "Camel Ride",
  "Quad Adventure",
  "City Tour",
  "Sandboarding",
  "Sunset Tour",
  "Fishing Trip",
  "Surf Experience",
  "Kitesurf Lesson",
  "Traditional Tea Experience",
  "Photography Tour",
  "Nomad Experience",
];

const experienceCategories = [
  "tour",
  "adventure",
  "water",
  "culture",
  "nature",
];

function generateExperiences() {

  const data = [];

  for (let i = 1; i <= 25; i++) {

    const title = pick(experienceTitles);

    data.push({

      id: `experience-${i}`,

      title,

      slug: slug(`${title}-${i}`),

      category: pick(experienceCategories),

      city: pick(cities),

      duration: `${random(2,8)} hours`,

      price: random(150,1200),

      image: "/images/categories/experiences.png",

      gallery: [
        "/images/categories/experiences.png",
        "/images/categories/experiences.png",
        "/images/categories/experiences.png",
      ],

      description:
        "Discover the beauty of Southern Morocco through unforgettable experiences.",

      includes: [
        "Guide",
        "Transportation",
        "Equipment",
        "Snacks",
      ],

      rating: Number((Math.random()+4).toFixed(1)),

      reviews: random(20,250),

      featured: Math.random() > 0.7,

      recommended: Math.random() > 0.5,

      popular: Math.random() > 0.5,

      isNew: Math.random() > 0.8,

      discount: random(0,20),

    });

  }

  return data;

}

const eventTitles = [
  "Sahara Gala Night",
  "Business Conference",
  "Music Festival",
  "Wedding Venue",
  "Art Exhibition",
  "Fashion Show",
  "Private Event",
  "Cultural Festival",
];

const eventCategories = [
  "gala",
  "festival",
  "conference",
  "concert",
  "wedding",
  "exhibition",
  "private",
];

function generateEvents() {

  const data = [];

  for (let i = 1; i <= 20; i++) {

    const title = pick(eventTitles);

    data.push({

      id: `event-${i}`,

      title,

      slug: slug(`${title}-${i}`),

      category: pick(eventCategories),

      city: pick(cities),

      location: "Southern Morocco",

      date: `2026-${String(random(1,12)).padStart(2,"0")}-${String(random(1,28)).padStart(2,"0")}`,

      startTime: "18:00",

      endTime: "23:00",

      price: random(100,1000),

      image: "/images/categories/events.png",

      gallery: [
        "/images/categories/events.png",
        "/images/categories/events.png",
      ],

      description:
        "Premium event organized in Southern Morocco.",

      rating: Number((Math.random()+4).toFixed(1)),

      reviews: random(10,150),

      featured: Math.random() > 0.7,

      recommended: Math.random() > 0.5,

      popular: Math.random() > 0.5,

      isNew: Math.random() > 0.8,

      discount: random(0,15),

    });

  }

  return data;

}
const transferVehicles = [
  "Toyota Prado",
  "Mercedes V-Class",
  "Hyundai H1",
  "Toyota Hiace",
  "Ford Transit",
];

function generateTransfers() {

  const data = [];

  for (let i = 1; i <= 20; i++) {

    data.push({

      id: `transfer-${i}`,

      title: "Private Airport Transfer",

      slug: `private-airport-transfer-${i}`,

      type: pick([
        "airport-pickup",
        "airport-dropoff",
        "private-driver",
        "vip",
        "group",
      ]),

      city: pick(cities),

      from: "Airport",

      to: "City Center",

      duration: `${random(15,90)} min`,

      price: random(100,800),

      image: "/images/categories/transfers.png",

      gallery: [
        "/images/categories/transfers.png",
        "/images/categories/transfers.png",
      ],

      description:
        "Professional transfer service with experienced local drivers.",

      vehicle: pick(transferVehicles),

      passengers: random(2,8),

      features: [
        "Air Conditioning",
        "Free Waiting",
        "Flight Tracking",
        "Professional Driver",
      ],

      rating: Number((Math.random() + 4).toFixed(1)),

      reviews: random(10,200),

      featured: Math.random() > 0.7,

      recommended: Math.random() > 0.5,

      popular: Math.random() > 0.5,

      isNew: Math.random() > 0.8,

      discount: random(0,20),

    });

  }

  return data;

}

/* ---------- Generate جميع الملفات ---------- */

console.log("Generating mock data...");

save("stay.json", generateStays());

save("cars.json", generateCars());

save("experiences.json", generateExperiences());

save("events.json", generateEvents());

save("transfers.json", generateTransfers());

console.log("");

console.log("================================");

console.log("✅ Mock data generated successfully.");

console.log("📁 Output folder : src/data");

console.log("🏠 60 Stays");

console.log("🚗 30 Cars");

console.log("🌍 25 Experiences");

console.log("🎉 20 Events");

console.log("✈️ 20 Transfers");

console.log("================================");
