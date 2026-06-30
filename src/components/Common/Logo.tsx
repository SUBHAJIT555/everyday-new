import React from "react";
import { Great_Vibes } from "next/font/google";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import BrandIcon from "./BrandIcon";

const brandScript = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  variant?: "default" | "on-accent";
  showWordmark?: boolean;
}

const Logo = ({
  className,
  iconClassName,
  textClassName,
  variant = "default",
  showWordmark = true,
}: LogoProps) => {
  const isOnAccent = variant === "on-accent";

  return (
    <span
      className={cn("brand-logo inline-flex items-center gap-2.5", className)}
      aria-label={siteConfig.brand.name}
    >
      <span
        className={cn(
          "brand-logo__icon relative block size-8 shrink-0 overflow-hidden sm:size-9",
          iconClassName
        )}
        aria-hidden
      >
        <BrandIcon
          variant={isOnAccent ? "on-accent" : "default"}
          className="size-full"
        />
      </span>

      {showWordmark && (
        <span
          className={cn(
            brandScript.className,
            "brand-logo__text whitespace-nowrap text-[1.35rem] leading-none sm:text-[1.5rem]",
            isOnAccent ? "text-white" : "text-white",
            textClassName
          )}
        >
          {siteConfig.brand.name}
        </span>
      )}
    </span>
  );
};

export default Logo;
