import { cn } from "@/lib/utils"
import {
  DEFAULT_SEARCH_SERVICE,
  SEARCH_SERVICES,
  type SearchService,
} from "@/lib/search"

type ServiceSelectorProps = {
  value: SearchService
  onChange: (value: SearchService) => void
  id?: string
  name?: string
  className?: string
  disabled?: boolean
}

export default function ServiceSelector({
  value,
  onChange,
  id = "service",
  name = "service",
  className,
  disabled = false,
}: ServiceSelectorProps) {
  return (
    <div className={cn("min-w-0 sm:w-52", className)}>
      <select
        id={id}
        name={name}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value as SearchService)}
        className="h-11 w-full appearance-none rounded-lg border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {SEARCH_SERVICES.map((service) => (
          <option key={service.value} value={service.value}>
            {service.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export { DEFAULT_SEARCH_SERVICE }
