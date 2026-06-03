import type { ButtonHTMLAttributes } from "react"

export type BtnLabelSize = "text-sm" | "text-md" | "text-base" | "text-xl" | "text-2xl" | "text-3xl"
export type BtnVariant = 'outlined' | 'filled' | 'text'

export interface BtnStyles { style: string, disable?: string }

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  labelSize?: BtnLabelSize
  variant?: BtnVariant
  iconRight?: string
  iconleft?: string
}