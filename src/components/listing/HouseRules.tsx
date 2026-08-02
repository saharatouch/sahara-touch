import {
  Clock3,
  Ban,
  PartyPopper,
  Cigarette,
  PawPrint,
} from "lucide-react";

const rules = [
  {
    icon: Clock3,
    title: "Check-in",
    value: "From 3:00 PM",
  },
  {
    icon: Clock3,
    title: "Check-out",
    value: "Before 11:00 AM",
  },
  {
    icon: PartyPopper,
    title: "Parties",
    value: "Not allowed",
  },
  {
    icon: Cigarette,
    title: "Smoking",
    value: "Not allowed",
  },
  {
    icon: PawPrint,
    title: "Pets",
    value: "Allowed on request",
  },
  {
    icon: Ban,
    title: "Quiet hours",
    value: "10:00 PM - 8:00 AM",
  },
];

export default function HouseRules() {
  return (
    <section>

      <h2 className="mb-8 text-3xl font-bold">
        House Rules
      </h2>

      <div className="grid gap-5 md:grid-cols-2">

        {rules.map((rule) => {

          const Icon = rule.icon;

          return (

            <div
              key={rule.title}
              className="
                flex
                items-center
                gap-5
                rounded-[24px]
                border
                border-[#ECE4D8]
                bg-white
                p-6
                transition-all
                duration-300
                hover:border-[#C9956B]
                hover:shadow-lg
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#F8F3ED]
                "
              >

                <Icon
                  size={24}
                  className="text-[#C9956B]"
                />

              </div>

              <div>

                <p className="text-sm text-gray-500">
                  {rule.title}
                </p>

                <p className="font-semibold">
                  {rule.value}
                </p>

              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}