type ResultsHeaderProps = {
  total: number;
};

export default function ResultsHeader({
  total,
}: ResultsHeaderProps) {
  return (
    <section className="py-8">

      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between">

        <div>

          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#C9956B]">
            Available Stays
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {total} luxury stays found
          </h2>

          <p className="mt-2 text-gray-500">
            Carefully selected apartments and premium accommodations
            across Southern Morocco.
          </p>

        </div>

        <div className="flex items-center gap-3">

          <span className="text-sm font-medium text-gray-500">
            Sort by
          </span>

          <select
            className="
              rounded-xl
              border
              border-[#ECE7DE]
              bg-white
              px-4
              py-3
              text-sm
              font-medium
              outline-none
              transition
              focus:border-[#C9956B]
            "
          >
            <option>Recommended</option>
            <option>Lowest price</option>
            <option>Highest price</option>
            <option>Best rating</option>
            <option>Newest</option>
          </select>

        </div>

      </div>

    </section>
  );
}