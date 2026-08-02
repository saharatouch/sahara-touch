import {
  Wifi,
  Car,
  Tv,
  Snowflake,
  CookingPot,
  Waves,
  ShieldCheck,
  Coffee,
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "Fast Wi-Fi",
  },
  {
    icon: Car,
    title: "Free Parking",
  },
  {
    icon: Snowflake,
    title: "Air Conditioning",
  },
  {
    icon: Tv,
    title: "Smart TV",
  },
  {
    icon: CookingPot,
    title: "Fully Equipped Kitchen",
  },
  {
    icon: Coffee,
    title: "Breakfast Included",
  },
  {
    icon: Waves,
    title: "Swimming Pool",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security",
  },
];

export default function Amenities() {
  return (
    <section>

      <h3 className="text-2xl font-bold">
        What this place offers
      </h3>

      <div
        className="
          mt-8
          grid
          gap-5

          sm:grid-cols-2
          lg:grid-cols-2
        "
      >

        {amenities.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
                flex
                items-center
                gap-4

                rounded-2xl
                border
                border-[#ECE7DE]

                bg-white

                p-5

                transition-all

                hover:border-[#C9956B]
                hover:shadow-lg
              "
            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center

                  rounded-xl

                  bg-[#C9956B]/10
                "
              >

                <Icon
                  size={22}
                  className="text-[#C9956B]"
                />

              </div>

              <span className="font-medium">
                {item.title}
              </span>

            </div>
          );
        })}

      </div>

    </section>
  );
}