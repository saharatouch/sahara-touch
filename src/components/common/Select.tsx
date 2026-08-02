import { SelectHTMLAttributes } from "react";

interface Option {
  label: string;
  value: string;
}

interface Props
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
}

export default function Select({
  label,
  options,
  className = "",
  ...props
}: Props) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <select
        {...props}
        className={`w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A96E] ${className}`}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

    </div>
  );
}