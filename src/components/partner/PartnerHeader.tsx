type PartnerHeaderProps = {
  title: string;
  description: string;
};

export default function PartnerHeader({
  title,
  description,
}: PartnerHeaderProps) {
  return (
    <header className="mb-8 sm:mb-10">
      <p className="text-sm font-medium text-[#9A6B3F]">Partner workspace</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
    </header>
  );
}
