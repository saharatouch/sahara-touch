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
      <h2 className="font-serif text-lg font-bold text-[#0F3040] sm:text-2xl">
        Meet your host
      </h2>

      <div className="mt-3 rounded-2xl border border-[#ECE7DE] bg-white p-4 shadow-2xs transition hover:shadow-sm sm:mt-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* HOST PROFILE INFO */}
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#ECE7DE] sm:h-16 sm:w-16">
              <Image
                src={hostImage}
                alt={hostName}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate font-serif text-lg font-bold text-[#0F3040] sm:text-xl">
                  {hostName}
                </h3>
                {isSuperhost && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-2 py-0.5 text-[10px] font-semibold text-[#C9956B]">
                    Superhost
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 sm:text-xs">
                <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
                <span className="truncate">Identity &amp; Property Verified</span>
              </div>
            </div>
          </div>

          {/* STATS HIGHLIGHTS */}
          <div className="grid grid-cols-3 gap-2 border-y border-[#ECE7DE] py-3 lg:border-none lg:py-0">
            <div className="rounded-xl bg-[#F8F6F3] p-2 text-center sm:p-3">
              <Award className="mx-auto mb-0.5 text-[#C9956B]" size={16} />
              <div className="font-serif text-sm font-bold text-[#0F3040] sm:text-base">{rating}</div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-500 sm:text-[10px]">Rating</p>
            </div>

            <div className="rounded-xl bg-[#F8F6F3] p-2 text-center sm:p-3">
              <Clock3 className="mx-auto mb-0.5 text-[#C9956B]" size={16} />
              <div className="font-serif text-sm font-bold text-[#0F3040] sm:text-base">{responseTime}</div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-500 sm:text-[10px]">Response</p>
            </div>

            <div className="rounded-xl bg-[#F8F6F3] p-2 text-center sm:p-3">
              <MessageCircle className="mx-auto mb-0.5 text-[#C9956B]" size={16} />
              <div className="font-serif text-sm font-bold text-[#0F3040] sm:text-base">{reviewsCount}+</div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-500 sm:text-[10px]">Reviews</p>
            </div>
          </div>
        </div>

        {/* HOST BIO */}
        <p className="mt-3.5 text-xs leading-relaxed text-gray-600 sm:mt-4 sm:text-sm">
          Passionate about authentic Sahrawi hospitality and high-end stays. I ensure every property meets strict quality standards so you can relax and enjoy Laayoune.
        </p>

        {/* CTA BUTTON */}
        <div className="mt-3.5 flex items-center justify-between border-t border-[#ECE7DE] pt-3.5 sm:mt-4 sm:pt-4">
          <div className="hidden items-center gap-1.5 text-xs text-gray-500 sm:flex">
            <CheckCircle2 size={14} className="text-emerald-600" />
            <span>Responds within an hour</span>
          </div>
          <button
            type="button"
            className="w-full rounded-xl bg-[#0F3040] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-2xs transition hover:bg-[#0A222E] active:scale-95 sm:w-auto sm:px-5 sm:text-xs"
          >
            Contact Host
          </button>
        </div>
      </div>
    </section>
  );
}