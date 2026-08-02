import { TextareaHTMLAttributes } from "react";

interface Props
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export default function Textarea({
  label,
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

      <textarea
        {...props}
        className={`w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A96E] ${className}`}
      />
    </div>
  );
}