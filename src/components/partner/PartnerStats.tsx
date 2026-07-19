import type { LucideIcon } from "lucide-react";

type PartnerStatsProps = {
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
};

export default function PartnerStats({
  title,
  value,
  detail,
  icon: Icon,
}: PartnerStatsProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className="flex size-9 items-center justify-center rounded-xl bg-[#C9A96E]/15 text-[#9A6B3F]">
          <Icon className="size-4" aria-hidden />
        </div>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}
