"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  CandyButtonLink,
  candyIconVariantClassName,
  type CandyButtonVariant,
} from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";
import HeroCategoryMarquee from "./HeroCategoryMarquee";

const brandName = siteConfig.brand.name;

const slides = [
  {
    eyebrow: brandName,
    stat: null as string | null,
    statLabel: null as string | null,
    title: "Electronics, stationery, books & garments",
    description:
      "Premium everyday essentials for Indian shoppers — honest prices, fast delivery, and support you can trust.",
    cta: "Shop Now",
    secondaryCta: "Explore Collection",
    image: "/images/HomePageImages/1.webp",
    imageAlt: "Everyday lifestyle products",
  },
  {
    eyebrow: "Limited offer",
    stat: "30%",
    statLabel: "off electronics",
    title: "Big savings on gadgets & daily essentials",
    description:
      "Grab trending electronics, study supplies, and wardrobe picks before the offer ends. Delivered across India.",
    cta: "Shop Now",
    secondaryCta: "Explore Collection",
    image: "/images/HomePageImages/2.webp",
    imageAlt: "Sale collection",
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
    title: "All-India Support",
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
      <div className="minimal-hero__stage">
        <div className="minimal-hero__manifest">
          <div className="minimal-hero__manifest-top">
            <span className="minimal-hero__pill">{activeSlide.eyebrow}</span>
            {activeSlide.stat && (
              <span className="minimal-hero__deal-badge">
                <strong>{activeSlide.stat}</strong> {activeSlide.statLabel}
              </span>
            )}
          </div>

          <p className="minimal-hero__brand" aria-label={brandName}>
            <span className="minimal-hero__brand-lead">Everyday</span>
            <span className="minimal-hero__brand-rest">New</span>
          </p>

          <h1 className="minimal-hero__headline">{activeSlide.title}</h1>
          <p className="minimal-hero__lede">{activeSlide.description}</p>

          <div className="minimal-hero__actions">
            <CandyButtonLink
              href="/shop"
              variant="coral"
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
            <span>COD available</span>
            <span aria-hidden>•</span>
            <span>All-India delivery</span>
            <span aria-hidden>•</span>
            <span>Trusted by thousands</span>
          </div>
        </div>

        <div className="minimal-hero__visual">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={cn(
                "minimal-hero__visual-frame",
                index === activeIndex && "is-active"
              )}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 80vw, 420px"
                className="minimal-hero__visual-image"
              />
            </div>
          ))}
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
