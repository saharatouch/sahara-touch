import type { ReactNode } from "react";

import STContainer from "@/components/shared/STContainer";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="border-b border-[#ECE7DE] bg-[radial-gradient(circle_at_top_left,_#F4E8DB,_transparent_40%),#FAF8F5] pb-14 pt-32 sm:pb-20 sm:pt-40">
      <STContainer>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9956B]">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#171411] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#746D66] sm:text-lg">{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </STContainer>
    </section>
  );
}
