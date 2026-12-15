"use client";

import {
  Check,
  Wifi,
  Car,
  Wind,
  Tv,
  Utensils,
  Waves,
  Coffee,
  Bath,
  WavesIcon,
  Mountain,
  type LucideIcon,
} from "lucide-react";

import type { ListingFormData } from "../types";

interface StepAmenitiesProps {
  data: ListingFormData;
  onChange: (values: Partial<ListingFormData>) => void;
}

type AmenityOption = {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

const amenities: AmenityOption[] = [
  {
    value: "WiFi",
    label: "واي فاي",
    description: "اتصال إنترنت سريع ومستقر",
    icon: Wifi,
  },
  {
    value: "Parking",
    label: "موقف سيارات",
    description: "موقف خاص أو قريب مجاني",
    icon: Car,
  },
  {
    value: "Air conditioning",
    label: "تكييف هواء",
    description: "تكييف ممتاز لتبريد وتدفئة المكان",
    icon: Wind,
  },
  {
    value: "TV",
    label: "تلفزيون",
    description: "شاشة عرض ذكية متوفرة",
    icon: Tv,
  },
  {
    value: "Kitchen",
    label: "مطبخ",
    description: "مطبخ مجهز بالكامل للطبخ",
    icon: Utensils,
  },
  {
    value: "Pool",
    label: "مسبح",
    description: "مسبح خاص أو مشترك",
    icon: Waves,
  },
  {
    value: "Breakfast",
    label: "وجبة الإفطار",
    description: "إفطار متوفر أو مشمول",
    icon: Coffee,
  },
  {
    value: "Private bathroom",
    label: "حمام خاص",
    description: "حمام خاص وداخل الغرفة",
    icon: Bath,
  },
  {
    value: "Ocean view",
    label: "إطلالة بحرية",
    description: "منظر ساحر على البحر أو المحيط",
    icon: WavesIcon,
  },
  {
    value: "Desert view",
    label: "إطلالة صحراوية",
    description: "منظر طبيعي على الكثبان الصحراوية",
    icon: Mountain,
  },
];

export default function StepAmenities({
  data,
  onChange,
}: StepAmenitiesProps) {
  function toggleAmenity(value: string) {
    const selected = data.amenities.includes(value);

    const updatedAmenities = selected
      ? data.amenities.filter((amenity) => amenity !== value)
      : [...data.amenities, value];

    onChange({
      amenities: updatedAmenities,
    });
  }

  // خريطة للحصول على الاسم العربي للعنصر المختار
  const getLabelByValue = (val: string) => {
    return amenities.find((a) => a.value === val)?.label || val;
  };

  return (
    <section dir="rtl" className="space-y-8 text-right">
      {/* Header */}
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          الخطوة 5
        </span>
        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          المميزات والخدمات
        </h2>
        <p className="mt-2 max-w-2xl text-gray-500">
          أخبر المسافرين بما تقدمه في خدمتك. اختر جميع المميزات التي تنطبق على المكان.
        </p>
      </div>

      {/* Selected count */}
      <div className="flex items-center justify-between rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] px-5 py-4">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            المميزات المحددة
          </p>
          <p className="mt-1 text-xs text-gray-500">
            يمكنك تعديل هذه الخيارات في أي وقت لاحقاً.
          </p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-full bg-[#C9956B] text-sm font-bold text-white shadow-sm">
          {data.amenities.length}
        </div>
      </div>

      {/* Amenities Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {amenities.map((amenity) => {
          const selected = data.amenities.includes(amenity.value);
          const Icon = amenity.icon;

          return (
            <button
              key={amenity.value}
              type="button"
              onClick={() => toggleAmenity(amenity.value)}
              aria-pressed={selected}
              className={`group relative rounded-2xl border p-5 text-right transition-all duration-200 ${
                selected
                  ? "border-[#C9956B] bg-[#FBF7F2] shadow-sm"
                  : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-[#C9956B] hover:shadow-sm"
              }`}
            >
              {/* Indicator (Left side for RTL) */}
              <div
                className={`absolute left-4 top-4 flex size-6 items-center justify-center rounded-full border transition ${
                  selected
                    ? "border-[#C9956B] bg-[#C9956B] text-white"
                    : "border-gray-300 bg-white text-transparent"
                }`}
              >
                <Check className="size-3.5" />
              </div>

              {/* Icon */}
              <div
                className={`flex size-11 items-center justify-center rounded-xl transition ${
                  selected
                    ? "bg-white text-[#9A6B3F]"
                    : "bg-gray-50 text-gray-500 group-hover:bg-[#FBF7F2] group-hover:text-[#9A6B3F]"
                }`}
              >
                <Icon className="size-5" />
              </div>

              {/* Content */}
              <div className="mt-4 pl-6">
                <h3 className="text-sm font-semibold text-[#111827]">
                  {amenity.label}
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {amenity.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected List Badge Box */}
      {data.amenities.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-[#111827]">
            المميزات التي اخترتها
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.amenities.map((amenityValue) => (
              <span
                key={amenityValue}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DCCF] bg-[#FBF7F2] px-3 py-1.5 text-xs font-semibold text-[#9A6B3F]"
              >
                <Check className="size-3.5" />
                {getLabelByValue(amenityValue)}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}