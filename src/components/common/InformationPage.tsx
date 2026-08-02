import Link from "next/link";

import PageHero from "@/components/common/PageHero";
import STContainer from "@/components/shared/STContainer";

export type InformationSection = { title: string; body: string };
type InformationPageProps = { eyebrow: string; title: string; description: string; sections: InformationSection[]; cta?: { href: string; label: string } };

export default function InformationPage({ eyebrow, title, description, sections, cta }: InformationPageProps) {
  return <><PageHero eyebrow={eyebrow} title={title} description={description} /><main className="bg-[#FAF8F5] py-12 sm:py-16"><STContainer><article className="mx-auto max-w-3xl rounded-[32px] border border-[#ECE7DE] bg-white p-7 shadow-[0_20px_60px_rgba(37,28,21,0.06)] sm:p-11"><div className="space-y-10">{sections.map((section) => <section key={section.title}><h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#171411]">{section.title}</h2><p className="mt-3 leading-8 text-[#746D66]">{section.body}</p></section>)}</div>{cta ? <Link href={cta.href} className="mt-10 inline-flex rounded-full bg-[#C9956B] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#B8875B]">{cta.label}</Link> : null}</article></STContainer></main></>;
}
