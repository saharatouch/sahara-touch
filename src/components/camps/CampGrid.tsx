import CampCard, { CampType } from "./CampCard";

type Props = {
  camps: CampType[];
};

export default function CampGrid({ camps }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {camps.map((camp) => (
        <CampCard key={camp.id} camp={camp} />
      ))}
    </div>
  );
}