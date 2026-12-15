import Image from "next/image";
import { ShieldCheck, Clock3, MessageCircle, Award, CheckCircle2 } from "lucide-react";

type ApartmentHostProps = {
  hostName?: string;
  hostImage?: string;
  isSuperhost?: boolean;
  rating?: number;
  responseTime?: string;
  reviewsCount?: number;
};

export default function ApartmentHost({
  hostName = "Ahmed",
  hostImage = "https://images.unsplash.com/photo-1500648767791-00dcc994a43?w=500",
  isSuperhost = true,
  rating = 4.96,
  responseTime = "15 min",
  reviewsCount = 320,
}: ApartmentHostProps) {
  return (
    <section>
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
        Meet your host
      </h2>

      <div className="mt-6 rounded-3xl border border-[#ECE7DE] bg-white p-6 sm:p-8 shadow-sm transition hover:shadow-md">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* HOST PROFILE INFO */}
          <div className="flex items-center gap-5">
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#ECE7DE]">
              <Image
                src={hostImage}
                alt={hostName}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-2xl font-bold text-[#0F3040]">
                  {hostName}
                </h3>
                {isSuperhost && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-2.5 py-0.5 text-xs font-semibold text-[#C9956B]">
                    Superhost
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-emerald-700 font-medium">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span>Identity & Property Verified</span>
              </div>
            </div>
          </div>

          {/* STATS HIGHLIGHTS */}
          <div className="grid grid-cols-3 gap-3 border-y border-[#ECE7DE] py-4 lg:border-none lg:py-0">
            <div className="rounded-2xl bg-[#F8F6F3] p-3 text-center sm:p-4">
              <Award className="mx-auto mb-1 text-[#C9956B]" size={20} />
              <div className="font-serif text-lg font-bold text-[#0F3040]">{rating}</div>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Rating</p>
            </div>

            <div className="rounded-2xl bg-[#F8F6F3] p-3 text-center sm:p-4">
              <Clock3 className="mx-auto mb-1 text-[#C9956B]" size={20} />
              <div className="font-serif text-lg font-bold text-[#0F3040]">{responseTime}</div>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Response</p>
            </div>

            <div className="rounded-2xl bg-[#F8F6F3] p-3 text-center sm:p-4">
              <MessageCircle className="mx-auto mb-1 text-[#C9956B]" size={20} />
              <div className="font-serif text-lg font-bold text-[#0F3040]">{reviewsCount}+</div>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Reviews</p>
            </div>
          </div>
        </div>

        {/* HOST BIO */}
        <p className="mt-6 text-sm sm:text-base leading-relaxed text-gray-600">
          Passionate about authentic Sahrawi hospitality and high-end stays. I ensure every property meets strict quality standards so you can relax and enjoy Laayoune.
        </p>

        {/* CTA BUTTON */}
        <div className="mt-6 flex items-center justify-between border-t border-[#ECE7DE] pt-6">
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <span>Responds within an hour</span>
          </div>
          <button className="w-full sm:w-auto rounded-2xl bg-[#0F3040] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#0A222E] active:scale-95">
            Contact Host
          </button>
        </div>
      </div>
    </section>
  );
}