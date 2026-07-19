type SearchResultsProps = {
  total: number;
  query?: string;
};

export default function SearchResults({
  total,
  query,
}: SearchResultsProps) {
  return (
    <p className="text-sm text-muted-foreground">
      {total} result{total !== 1 ? "s" : ""}
      {query ? ` for "${query}"` : ""}
    </p>
  );
}
