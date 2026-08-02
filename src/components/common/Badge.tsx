interface BadgeProps {
  children: React.ReactNode;
  color?: "gold" | "green" | "red" | "blue";
}

export default function Badge({
  children,
  color = "gold",
}: BadgeProps) {
  const colors = {
    gold: "bg-[#C9A96E] text-white",
    green: "bg-green-600 text-white",
    red: "bg-red-600 text-white",
    blue: "bg-blue-600 text-white",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${colors[color]}`}
    >
      {children}
    </span>
  );
}