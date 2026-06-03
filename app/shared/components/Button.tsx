import clsx from "clsx";
import { BtnVariants, getLabelSize } from "../const/BTN_VARIANTS";
import type { ButtonProps } from "../types/buttons";

export function Button({
  variant = "filled",
  labelSize = "text-base",
  label,
  iconRight,
  iconleft,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "px-4 py-2 rounded-md font-medium transition-colors duration-300 flex items-center justify-center gap-2",
        props.disabled
          ? BtnVariants[variant].disable
          : BtnVariants[variant].style,
        getLabelSize(labelSize),
        className
      )}
    >
      {iconleft && <span className="material-symbols-outlined">
        {iconleft}
      </span>}
      {label}
      {iconRight && <span className="material-symbols-outlined">
        {iconRight}
      </span>}
    </button>
  );
}