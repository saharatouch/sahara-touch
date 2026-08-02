type SearchResultsProps = {
  total: number;
  query?: string;
};

export default function SearchResults({
  total,
  query,
}: SearchResultsProps) {
  return (
    <div aria-live="polite" className="rounded-full bg-[#F8F3ED] px-4 py-2 text-sm font-medium text-[#735642]">
      <span className="font-semibold text-[#1B1815]">
        {total} {total === 1 ? "stay" : "stays"}
      </span>
      {query ? ` in ${query}` : " ready to explore"}
    </div>
  );
}
