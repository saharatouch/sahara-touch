import type { LucideIcon } from "lucide-react";

type PartnerPlaceholderProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function PartnerPlaceholder({
  icon: Icon,
  title,
  description,
}: PartnerPlaceholderProps) {
  return (
    <section className="rounded-3xl border border-dashed border-[#C9A96E]/50 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#C9A96E]/15 text-[#9A6B3F]">
        <Icon className="size-6" aria-hidden />
      </div>
      <h2 className="mt-5 text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      <span className="mt-6 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
        Coming soon
      </span>
    </section>
  );
}
