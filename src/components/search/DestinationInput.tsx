import { MapPin } from "lucide-react"

import { cn } from "@/lib/utils"

type DestinationInputProps = {
  value: string
  onChange: (value: string) => void
  id?: string
  name?: string
  placeholder?: string
  className?: string
  disabled?: boolean
}

export default function DestinationInput({
  value,
  onChange,
  id = "destination",
  name = "destination",
  placeholder = "Where are you going?",
  className,
  disabled = false,
}: DestinationInputProps) {
  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      <MapPin
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        id={id}
        name={name}
        type="text"
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-lg border border-input bg-background py-2 pr-3 pl-10 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  )
}
