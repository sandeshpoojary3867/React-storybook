import React from "react";

export type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  label,
  variant = "primary",
  disabled,
  onClick,
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded font-semibold text-white transition disabled:opacity-60 disabled:cursor-not-allowed";
  const map = {
    primary: "bg-blue-600 hover:bg-blue-700",
    secondary: "bg-gray-600 hover:bg-gray-700",
    danger: "bg-red-600 hover:bg-red-700",
  } as const;

  return (
    <button
      type="button"
      className={`${base} ${map[variant]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
