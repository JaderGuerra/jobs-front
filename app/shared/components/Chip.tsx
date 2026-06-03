import type { ReactNode } from "react";
import type { ChipVariant } from "../types/chip";

interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
}

const variants: Record<ChipVariant, string> = {
  success: "bg-green-100 text-green-700",
  info: "bg-blue-100 text-blue-700",
  warning: "bg-orange-100 text-orange-700",
};

export function Chip({
  children,
  variant = "info",
}: ChipProps) {
  return (
    <span
      className={`
        w-fit
        rounded-full
        px-3 py-1
        text-sm font-medium
        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
}