import type { BtnLabelSize, BtnStyles, BtnVariant } from "../types/buttons";

export const BtnVariants: Record<BtnVariant, BtnStyles> = {
  filled: {
    style: "bg-[var(--color-primary)] text-white hover:opacity-90",
    disable: "bg-[var(--color-text-muted)] text-white cursor-not-allowed!"
  },
  outlined: {
    style:
      "border border-[var(--color-border)] text-[var(--color-primary)] hover:text-white hover:bg-[var(--color-primary-hover)]",
    disable: "text-[var(--color-text-muted)] cursor-not-allowed!"
  },
  text: {
    style:
      "text-[var(--color-primary)] bg-transparent",
  },
};

export const LabelSize: Record<BtnLabelSize, string> = {
  "text-sm": "text-sm",
  "text-md": "text-md",
  "text-base": "text-base",
  "text-xl": "text-xl",
  "text-2xl": "text-2xl",
  "text-3xl": "text-3xl",
};

export const getLabelSize = (
  size: BtnLabelSize = "text-base"
) => {
  return LabelSize[size];
};

