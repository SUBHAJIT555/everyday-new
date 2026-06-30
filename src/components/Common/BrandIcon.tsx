import React from "react";
import { cn } from "@/lib/utils";

export type BrandIconVariant = "default" | "on-accent" | "favicon";

interface BrandIconProps {
  className?: string;
  variant?: BrandIconVariant;
  title?: string;
}

const palettes = {
  default: {
    outer: "#F5C542",
    ring: "#F5C542",
    center: "#0B0B0B",
    letter: "#FFFFFF",
    bg: "transparent",
  },
  "on-accent": {
    outer: "rgba(255,255,255,0.45)",
    ring: "#FFFFFF",
    center: "#0B0B0B",
    letter: "#FFFFFF",
    bg: "transparent",
  },
  favicon: {
    outer: "#F5C542",
    ring: "#F5C542",
    center: "#0B0B0B",
    letter: "#FFFFFF",
    bg: "#0B0B0B",
  },
} as const;

/** Geometric circular EN monogram — inspired by luxury badge lockups */
export function BrandIcon({
  className,
  variant = "default",
  title = "Everyday New",
}: BrandIconProps) {
  const colors = palettes[variant];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-hidden={title ? undefined : true}
      className={cn("block size-full max-h-full max-w-full", className)}
    >
      {title ? <title>{title}</title> : null}
      {colors.bg !== "transparent" && (
        <rect width="100" height="100" rx="18" fill={colors.bg} />
      )}

      {/* Outer hairline */}
      <circle
        cx="50"
        cy="50"
        r="48"
        stroke={colors.outer}
        strokeWidth="1.25"
      />

      {/* Thick ring */}
      <path
        fill={colors.ring}
        fillRule="evenodd"
        d="M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92Zm0 10a36 36 0 1 0 0 72a36 36 0 1 0 0-72Z"
      />

      {/* Center disc */}
      <circle cx="50" cy="50" r="31" fill={colors.center} />

      {/* E — geometric */}
      <path
        fill={colors.letter}
        d="M24 30h5v40h-5V30Zm5 0h17v5H29v11h12v5H29v14h17v5H29V30Z"
      />

      {/* N — geometric */}
      <path
        fill={colors.letter}
        d="M56 30h5v40h-5V30Zm4.5 0h5l13.5 34.5V30h5v40h-5L65.5 35.5V70h-5V30Z"
      />
    </svg>
  );
}

export default BrandIcon;
