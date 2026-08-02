import { cn } from "@/lib/utils";

type STContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function STContainer({
  children,
  className,
}: STContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-8 xl:px-10",
        className
      )}
    >
      {children}
    </div>
  );
}