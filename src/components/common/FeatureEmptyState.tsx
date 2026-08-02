import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type FeatureEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
};

export default function FeatureEmptyState({ icon: Icon, title, description, actionHref, actionLabel }: FeatureEmptyStateProps) {
  return (
    <section className="rounded-[32px] border border-dashed border-[#DECDBD] bg-white px-6 py-16 text-center shadow-[0_20px_60px_rgba(37,28,21,0.06)] sm:px-12">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F8F3ED] text-[#C9956B]"><Icon className="size-7" aria-hidden="true" /></div>
      <h2 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#171411]">{title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-7 text-[#746D66]">{description}</p>
      <Link href={actionHref} className="mt-8 inline-flex rounded-full bg-[#C9956B] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#B8875B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9956B]">{actionLabel}</Link>
    </section>
  );
}
