import { Calendar, MapPin, Star, Tag } from "lucide-react";

interface EventHeaderProps {
  title: string;
  location: string;
  date: string;
  category?: string;
  rating?: number;
  reviewsCount?: number;
}

export default function EventHeader({
  title,
  location,
  date,
  category,
  rating,
  reviewsCount,
}: EventHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4">
      {/* BADGES & TAGS */}
      <div className="flex flex-wrap items-center gap-3">
        {category && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9956B]/10 px-3.5 py-1.5 text-xs font-bold text-[#C9956B]">
            <Tag size={13} />
            {category}
          </span>
        )}
        {date && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
            <Calendar size={13} />
            {date}
          </span>
        )}
      </div>

      {/* TITLE */}
      <h1 className="font-absans text-2xl font-black text-[#0F3040] sm:text-4xl leading-tight">
        {title}
      </h1>

      {/* LOCATION & RATING */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-gray-600 border-b border-[#ECE7DE] pb-4">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-[#C9956B] shrink-0" />
          <span className="font-semibold text-[#0F3040]">{location}</span>
        </div>

        {rating !== undefined && rating > 0 && (
          <div className="flex items-center gap-1.5 font-bold text-[#0F3040]">
            <Star size={16} className="fill-[#C9956B] text-[#C9956B]" />
            <span>{rating.toFixed(1)}</span>
            {reviewsCount !== undefined && (
              <span className="text-xs text-gray-400 font-normal">
                ({reviewsCount} avis)
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}