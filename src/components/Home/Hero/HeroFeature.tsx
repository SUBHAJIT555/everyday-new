import React from "react";
import Image from "next/image";
import {
  candyIconVariantClassName,
  type CandyButtonVariant,
} from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Free Shipping",
    description: "On orders above ₹499",
    variant: "coral" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Easy Returns",
    description: "7-day return policy",
    variant: "sage" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "Secure Payments",
    description: "UPI, cards & more",
    variant: "coral" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "All-India Support",
    description: "We're here to help",
    variant: "sage" as CandyButtonVariant,
  },
];

const HeroFeature = () => {
  return (
    <div className="minimal-hero__features">
      <div className="minimal-hero__features-grid">
        {featureData.map((item) => (
          <div key={item.title} className="minimal-hero__feature">
            <span className={cn(candyIconVariantClassName(item.variant), "minimal-hero__perk-icon")}>
              <Image
                src={item.img}
                alt={item.title}
                width={20}
                height={20}
                className="relative z-[1] w-5 h-5 brightness-0 invert"
              />
            </span>
            <div className="min-w-0">
              <h3 className="minimal-hero__feature-title">{item.title}</h3>
              <p className="minimal-hero__feature-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;
