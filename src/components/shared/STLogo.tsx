import { cn } from "@/lib/utils"

type STLogoProps = {
  className?: string
}

export default function STLogo({ className }: STLogoProps) {
  return (
    <span
      className={cn(
        "text-xl tracking-tight select-none",
        className
      )}
    >
      <span className="font-bold text-foreground">Sahara</span>{" "}
      <span className="font-medium text-[#C9956B]">Touch</span>
    </span>
  )
}
