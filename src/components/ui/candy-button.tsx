import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const candyButtonBase = cn(
  "relative inline-flex items-center justify-center font-semibold text-base leading-[22px] tracking-[0.02em]",
  "px-9 py-3 rounded-xl cursor-pointer transition-all duration-300 ease-out",
  "active:scale-[0.98]",
  "disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
  "disabled:shadow-none disabled:active:scale-100"
);

export const candyButtonClassName = cn(
  candyButtonBase,
  "border border-[#F5C542] bg-[#F5C542] text-[#0B0B0B]",
  "shadow-glow hover:bg-[#FFD75A] hover:border-[#FFD75A] hover:shadow-[0_0_32px_rgba(245,197,66,0.35)]"
);

export const candyButtonSuccessClassName = cn(
  candyButtonBase,
  "border border-[#2ECC71] bg-[#2ECC71] text-[#0B0B0B]",
  "hover:bg-[#27AE60] hover:border-[#27AE60] hover:shadow-[0_0_24px_rgba(46,204,113,0.25)]"
);

export const candyButtonDangerClassName = cn(
  candyButtonBase,
  "border border-[#E74C3C] bg-[#E74C3C] text-white",
  "hover:bg-[#C0392B] hover:border-[#C0392B]"
);

export const candyButtonCoralClassName = cn(
  candyButtonBase,
  "border border-[#F5C542] bg-[#F5C542] text-[#0B0B0B]",
  "shadow-glow hover:bg-[#FFD75A] hover:border-[#FFD75A] hover:shadow-[0_0_32px_rgba(245,197,66,0.35)]"
);

export const candyButtonSageClassName = cn(
  candyButtonBase,
  "border border-[rgba(255,255,255,0.2)] bg-transparent text-white",
  "hover:border-[#F5C542] hover:text-[#F5C542] hover:shadow-[0_0_20px_rgba(245,197,66,0.15)]"
);

export const candyButtonOutlineClassName = cn(
  candyButtonBase,
  "border border-[rgba(255,255,255,0.2)] bg-transparent text-white",
  "hover:border-[#F5C542] hover:text-[#F5C542]"
);

export type CandyButtonVariant =
  | "default"
  | "success"
  | "danger"
  | "coral"
  | "sage"
  | "outline";

const candyVariantClassName = (variant: CandyButtonVariant = "default") => {
  if (variant === "success") return candyButtonSuccessClassName;
  if (variant === "danger") return candyButtonDangerClassName;
  if (variant === "coral") return candyButtonCoralClassName;
  if (variant === "sage") return candyButtonSageClassName;
  if (variant === "outline") return candyButtonOutlineClassName;
  return candyButtonClassName;
};

const candyIconBase = cn(
  "relative inline-flex items-center justify-center shrink-0",
  "w-12 h-12 rounded-xl border transition-all duration-300"
);

export const candyIconClassName = cn(
  candyIconBase,
  "border-[#F5C542] bg-[rgba(245,197,66,0.12)] text-[#F5C542]"
);

export const candyIconSuccessClassName = cn(
  candyIconBase,
  "border-[#2ECC71] bg-[rgba(46,204,113,0.12)] text-[#2ECC71]"
);

export const candyIconCoralClassName = cn(
  candyIconBase,
  "border-[#F5C542] bg-[rgba(245,197,66,0.12)] text-[#F5C542]"
);

export const candyIconSageClassName = cn(
  candyIconBase,
  "border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.04)] text-[#FFD75A]"
);

export const candyIconVariantClassName = (variant: CandyButtonVariant = "default") => {
  if (variant === "success") return candyIconSuccessClassName;
  if (variant === "coral") return candyIconCoralClassName;
  if (variant === "sage") return candyIconSageClassName;
  return candyIconClassName;
};

export interface CandyButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: CandyButtonVariant;
}

export function CandyButton({
  className,
  children = "Button",
  variant = "default",
  ...props
}: CandyButtonProps) {
  return (
    <button
      className={cn(candyVariantClassName(variant), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface CandyButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children?: React.ReactNode;
  variant?: CandyButtonVariant;
}

export function CandyButtonLink({
  className,
  href,
  children = "Button",
  variant = "default",
  ...props
}: CandyButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(candyVariantClassName(variant), className)}
      {...props}
    >
      {children}
    </Link>
  );
}

export default CandyButton;
