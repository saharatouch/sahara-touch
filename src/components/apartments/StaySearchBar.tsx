"use client";

import { useState } from "react";
import { format } from "date-fns";

import {
  Search,
  MapPin,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";

const cities = [
  "Laayoune",
  "Dakhla",
  "Es-Smara",
  "Boujdour",
  "Tan-Tan",
  "Tarfaya",
  "Guelmim",
];

export default function StaySearchBar() {
  const [city, setCity] = useState("Laayoune");

  const [openCity, setOpenCity] = useState(false);

  const [checkIn, setCheckIn] = useState<Date>();

  const [checkOut, setCheckOut] = useState<Date>();

  return (
    <div
      className="
      mt-14
      w-full
      max-w-[830px]
      overflow-visible
      rounded-[26px]
      bg-white
      shadow-[0_25px_80px_rgba(0,0,0,.18)]
    "
    >
      <div
        className="
        grid
        items-center
        lg:grid-cols-[2.1fr_1fr_1fr_170px]
      "
      >
        {/* WHERE */}

        <Popover
          open={openCity}
          onOpenChange={setOpenCity}
        >
          <PopoverTrigger
            className="
            flex
            items-center
            justify-between
            px-5
            py-5
            text-left
            transition
            hover:bg-[#FAF8F5]
          "
          >
            <div>

              <p
                className="
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-gray-500
              "
              >
                Where
              </p>

              <div className="mt-2 flex items-center gap-3">

                <MapPin
                  size={18}
                  className="text-[#C9956B]"
                />

                <span className="text-[18px] font-semibold text-[#181818]">
                  {city}
                </span>

              </div>

            </div>

            <ChevronDown
              size={18}
              className="text-gray-400"
            />

          </PopoverTrigger>

          <PopoverContent
            side="bottom"
            sideOffset={10}
            align="start"
            className="
            w-[260px]
            rounded-[22px]
            border
            border-[#ECE7DE]
            bg-white
            p-2
          "
          >
            <div className="max-h-[260px] overflow-y-auto">

              {cities.map((item) => (

                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCity(item);
                    setOpenCity(false);
                  }}
                  className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-2xl
                  px-3
                  py-3
                  transition
                  hover:bg-[#F8F6F3]
                "
                >

                  <MapPin
                    size={17}
                    className="text-[#C9956B]"
                  />

                  <span>{item}</span>

                </button>

              ))}

            </div>

          </PopoverContent>

        </Popover>
        {/* CHECK IN */}

        <Popover>

          <PopoverTrigger
            className="
            border-l
            border-[#ECE7DE]
            px-5
            py-5
            text-left
            transition
            hover:bg-[#FAF8F5]
          "
          >

            <p
              className="
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-gray-500
            "
            >
              Check In
            </p>

            <div className="mt-2 flex items-center gap-3">

              <CalendarDays
                size={18}
                className="text-[#C9956B]"
              />

              <span className="text-[17px] font-semibold text-[#181818]">

                {checkIn
                  ? format(checkIn, "MMM dd")
                  : "Select"}

              </span>

            </div>

          </PopoverTrigger>

          <PopoverContent
            side="bottom"
            sideOffset={10}
            align="center"
            className="
            w-auto
            rounded-[22px]
            border
            border-[#ECE7DE]
            bg-white
            p-0
          "
          >

            <Calendar
              mode="single"
              selected={checkIn}
              onSelect={setCheckIn}
            />

          </PopoverContent>

        </Popover>

        {/* CHECK OUT */}

        <Popover>

          <PopoverTrigger
            className="
            border-l
            border-[#ECE7DE]
            px-5
            py-5
            text-left
            transition
            hover:bg-[#FAF8F5]
          "
          >

            <p
              className="
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-gray-500
            "
            >
              Check Out
            </p>

            <div className="mt-2 flex items-center gap-3">

              <CalendarDays
                size={18}
                className="text-[#C9956B]"
              />

              <span className="text-[17px] font-semibold text-[#181818]">

                {checkOut
                  ? format(checkOut, "MMM dd")
                  : "Select"}

              </span>

            </div>

          </PopoverTrigger>

          <PopoverContent
            side="bottom"
            sideOffset={10}
            align="center"
            className="
            w-auto
            rounded-[22px]
            border
            border-[#ECE7DE]
            bg-white
            p-0
          "
          >

            <Calendar
              mode="single"
              selected={checkOut}
              onSelect={setCheckOut}
            />

          </PopoverContent>

        </Popover>

        {/* SEARCH */}

        <button
          type="button"
          className="
          flex
          h-full
          items-center
          justify-center
          gap-3
          rounded-r-[26px]
          bg-[#C9956B]
          px-8
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-[#B8865E]
        "
        >

          <Search size={20} />

          Search

        </button>

      </div>

    </div>
  );
}