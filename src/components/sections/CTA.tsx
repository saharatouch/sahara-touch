import Link from "next/link";
import { ArrowRight } from "lucide-react";

import STContainer from "@/components/shared/STContainer";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#F8F6F3] py-28">

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C9956B]/5 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#C9956B]/5 blur-3xl" />

      <STContainer>

        <div
          className="
            relative
            overflow-hidden
            rounded-[42px]
            bg-[#111111]
            px-10
            py-20
            text-center
            text-white
            lg:px-20
          "
        >

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C9956B25,transparent_45%)]" />

          <div className="relative mx-auto max-w-4xl">

            <span
              className="
                inline-flex
                rounded-full
                border
                border-[#C9956B]/30
                bg-[#C9956B]/10
                px-5
                py-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#D8B67A]
              "
            >
              Start Your Journey
            </span>

            <h2 className="mt-8 text-4xl font-bold leading-tight lg:text-6xl">
              Discover Southern Morocco
              <br />
              Like Never Before
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/70">
              Book premium apartments, luxury cars,
              unforgettable experiences and airport
              transfers with one trusted platform.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/search"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-[#C9956B]
                  px-10
                  py-4
                  font-semibold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#B8865E]
                "
              >
                Explore Now

                <ArrowRight
                  size={18}
                  className="
                    transition-all
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </Link>

              <Link
                href="/partner"
                className="
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-10
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white/20
                "
              >
                Become Partner
              </Link>

            </div>

          </div>

        </div>

      </STContainer>

    </section>
  );
}