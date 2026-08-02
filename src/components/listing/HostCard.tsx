import Image from "next/image";
import { ShieldCheck, Clock3, MessageCircle } from "lucide-react";

type HostCardProps = {
  hostName?: string;
  avatar?: string;
};

export default function HostCard({
  hostName = "Sahara Touch Host",
 avatar = "https://ui-avatars.com/api/?name=Sahara+Touch&background=C9956B&color=ffffff&size=200",
}: HostCardProps) {
  return (
    <section>

      <div className="mb-8 h-px bg-[#ECE7DE]" />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-5">

          <Image
            src={avatar}
            alt={hostName}
            width={90}
            height={90}
            className="rounded-full object-cover border-4 border-[#F6EFE7]"
          />

          <div>

            <h3 className="text-2xl font-bold">
              Hosted by {hostName}
            </h3>

            <p className="mt-2 text-gray-500">
              Superhost • 5 years hosting
            </p>

          </div>

        </div>

        <button
          className="
            rounded-2xl
            border
            border-[#C9956B]
            px-6
            py-3
            font-semibold
            text-[#C9956B]
            transition
            hover:bg-[#C9956B]
            hover:text-white
          "
        >
          Contact Host
        </button>

      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#ECE7DE] bg-white p-5">

          <ShieldCheck
            className="mb-3 text-[#C9956B]"
            size={24}
          />

          <h4 className="font-semibold">
            Verified Host
          </h4>

          <p className="mt-2 text-sm text-gray-500">
            Identity and listing verified by Sahara Touch.
          </p>

        </div>

        <div className="rounded-2xl border border-[#ECE7DE] bg-white p-5">

          <Clock3
            className="mb-3 text-[#C9956B]"
            size={24}
          />

          <h4 className="font-semibold">
            Fast Response
          </h4>

          <p className="mt-2 text-sm text-gray-500">
            Usually replies within one hour.
          </p>

        </div>

        <div className="rounded-2xl border border-[#ECE7DE] bg-white p-5">

          <MessageCircle
            className="mb-3 text-[#C9956B]"
            size={24}
          />

          <h4 className="font-semibold">
            Excellent Communication
          </h4>

          <p className="mt-2 text-sm text-gray-500">
            Highly rated by previous guests.
          </p>

        </div>

      </div>

    </section>
  );
}