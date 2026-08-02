import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
}

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#C9A96E] text-white hover:bg-[#b99658]",
    secondary:
      "bg-black text-white hover:bg-neutral-800",
    outline:
      "border border-gray-300 bg-white hover:bg-gray-50",
    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      {...props}
      className={`rounded-xl px-5 py-3 font-semibold transition ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}