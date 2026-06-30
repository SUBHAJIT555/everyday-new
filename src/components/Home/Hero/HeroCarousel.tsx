"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CandyButtonLink,
  candyIconVariantClassName,
  type CandyButtonVariant,
} from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";
import HeroCategoryMarquee from "./HeroCategoryMarquee";

const slides = [
  {
    eyebrow: "New Collection",
    stat: null,
    statLabel: null,
    title: "Elevate your everyday",
    description:
      "Discover premium lifestyle essentials — thoughtfully curated for modern living, crafted with care.",
    cta: "Shop Now",
    ctaVariant: "coral" as CandyButtonVariant,
    secondaryCta: "Explore Collection",
  },
  {
    eyebrow: "Limited Edition",
    stat: "25%",
    statLabel: "off select items",
    title: "Luxury meets daily life",
    description:
      "Refined products for your home, wardrobe, and wellness — exclusive offers for a limited time.",
    cta: "Shop Now",
    ctaVariant: "coral" as CandyButtonVariant,
    secondaryCta: "Explore Collection",
  },
];

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Free Shipping",
    description: "On orders above ₹499",
    variant: "coral" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "Secure Payments",
    description: "UPI, cards & more",
    variant: "coral" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Easy Returns",
    description: "7-day return policy",
    variant: "sage" as CandyButtonVariant,
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "Premium Support",
    description: "We're here to help",
    variant: "sage" as CandyButtonVariant,
  },
];

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="minimal-hero__showcase">
      <div className="minimal-hero__manifest">
        <div className="minimal-hero__manifest-top">
          <span className="minimal-hero__pill">{activeSlide.eyebrow}</span>
          {activeSlide.stat && (
            <span className="minimal-hero__deal-badge">
              <strong>{activeSlide.stat}</strong> {activeSlide.statLabel}
            </span>
          )}
        </div>

        <h1 className="minimal-hero__headline">{activeSlide.title}</h1>
        <p className="minimal-hero__lede">{activeSlide.description}</p>

        <div className="minimal-hero__actions">
          <CandyButtonLink
            href="/shop"
            variant={activeSlide.ctaVariant}
            className="text-sm px-8 py-3"
          >
            {activeSlide.cta}
          </CandyButtonLink>
          <CandyButtonLink
            href="/shop"
            variant="sage"
            className="text-sm px-8 py-3"
          >
            {activeSlide.secondaryCta}
          </CandyButtonLink>
        </div>

        <div className="minimal-hero__trust-row">
          <span>Premium quality</span>
          <span aria-hidden>•</span>
          <span>Worldwide delivery</span>
          <span aria-hidden>•</span>
          <span>Trusted by thousands</span>
        </div>
      </div>

      <div className="minimal-hero__bento">
        <HeroCategoryMarquee />

        <div className="minimal-hero__bento-features">
          {featureData.map((item) => (
            <div key={item.title} className="minimal-hero__perk">
              <span
                className={cn(
                  candyIconVariantClassName(item.variant),
                  "minimal-hero__perk-icon"
                )}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={20}
                  height={20}
                  className="relative z-[1] w-5 h-5 brightness-0 invert"
                />
              </span>
              <div className="minimal-hero__perk-copy">
                <h3 className="minimal-hero__perk-title">{item.title}</h3>
                <p className="minimal-hero__perk-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
