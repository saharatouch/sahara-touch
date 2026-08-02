"use client";

import Image from "next/image";
import { BadgeCheck, ShieldCheck, Clock3 } from "lucide-react";

export default function ApartmentHost() {
  return (
    <section className="mt-14">

      <div
        className="
        rounded-[34px]
        border
        border-[#ECE7DE]
        bg-white
        p-10
        shadow-sm
      "
      >

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

          {/* Avatar */}

          <div className="relative h-28 w-28 overflow-hidden rounded-full">

            <Image
              src="/images/avatar.jpg"
              alt="Host"
              fill
              className="object-cover"
            />

          </div>

          {/* Content */}

          <div className="flex-1">

            <h2
              className="
              text-3xl
              font-bold
              tracking-tight
              text-[#181818]
            "
            >
              Hosted by Sahara Touch
            </h2>

            <p className="mt-3 text-gray-500">
              Luxury Hospitality Partner
            </p>

            <div className="mt-7 grid gap-4 md:grid-cols-3">

              {/* Superhost */}

              <div
                className="
                rounded-2xl
                bg-[#F8F6F3]
                p-5
              "
              >

                <BadgeCheck
                  className="mb-3 text-[#C9956B]"
                  size={26}
                />

                <h3 className="font-semibold">
                  Superhost
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Highly rated by travelers.
                </p>

              </div>

              {/* Verified */}

              <div
                className="
                rounded-2xl
                bg-[#F8F6F3]
                p-5
              "
              >

                <ShieldCheck
                  className="mb-3 text-[#C9956B]"
                  size={26}
                />

                <h3 className="font-semibold">
                  Verified Partner
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Identity and property verified.
                </p>

              </div>

              {/* Experience */}

              <div
                className="
                rounded-2xl
                bg-[#F8F6F3]
                p-5
              "
              >

                <Clock3
                  className="mb-3 text-[#C9956B]"
                  size={26}
                />

                <h3 className="font-semibold">
                  5+ Years Experience
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Hosting premium stays in Southern Morocco.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}