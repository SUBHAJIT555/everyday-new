import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Package, RotateCcw, Truck } from "lucide-react";
import { CandyButtonLink } from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

const perks = [
  {
    icon: Truck,
    label: "Free delivery on orders ₹499+",
  },
  {
    icon: RotateCcw,
    label: "Easy 7-day returns",
  },
  {
    icon: Package,
    label: "All-India shipping",
  },
];

const featuredPromo = {
  eyebrow: "Limited time",
  category: "Electronics, Books, Stationery & Garments",
  title: "Up to 30% off — electronics, books & more",
  discount: "30%",
  description:
    "Shop mobile accessories, smart gadgets, computer accessories, home electronics, books, stationery, and fashion for men, women & kids.",
  image: "/images/HomePageImages/6.webp",
  imageAlt: "Electronics and lifestyle products",
  href: "/shop",
  cta: "Shop the sale",
};

const compactPromos = [
  {
    eyebrow: "Books & Stationery",
    title: "Office Essentials",
    highlight: "Flat 20% off",
    description:
      "Notebooks, pens, desk organizers, and everyday office must-haves.",
    image: "/images/HomePageImages/7.webp",
    imageAlt: "Books and stationery",
    href: "/shop",
    cta: "Browse stationery",
    accent: "sage" as const,
  },
  {
    eyebrow: "Men's, Women's & Kids' Wear",
    title: "Up to 40% off fashion",
    highlight: "New season styles",
    description:
      "Fresh garments for the whole family — quality fabric, great fits, honest prices.",
    image: "/images/HomePageImages/5.webp",
    imageAlt: "Fashion apparel",
    href: "/shop",
    cta: "Shop fashion",
    accent: "coral" as const,
  },
];

const PromoBanner = () => {
  return (
    <section className="minimal-promo-banner">
      <div className="minimal-promo-banner__inner">
        <header className="minimal-promo-banner__head">
          <div className="minimal-promo-banner__head-copy">
            <span className="minimal-promo-banner__eyebrow">Special Offers</span>
            <h2 className="minimal-promo-banner__title">Deals You&apos;ll Love</h2>
            <p className="minimal-promo-banner__desc">
              Curated savings across electronics, books, stationery, and fashion
              — honest prices, delivered across India.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            variant="coral"
            className="minimal-promo-banner__head-cta text-sm px-7 py-2.5"
          >
            View all deals
          </CandyButtonLink>
        </header>

        <ul className="minimal-promo-banner__perks" aria-label="Shopping perks">
          {perks.map((perk) => (
            <li key={perk.label} className="minimal-promo-banner__perk">
              <perk.icon className="minimal-promo-banner__perk-icon" strokeWidth={1.75} />
              <span>{perk.label}</span>
            </li>
          ))}
        </ul>

        <article className="promo-feature">
          <div className="promo-feature__bg" aria-hidden />

          <div className="promo-feature__copy">
            <div className="promo-feature__accent" aria-hidden />

            <div className="promo-feature__copy-inner">
              <span className="promo-feature__eyebrow">
                {featuredPromo.eyebrow}
              </span>
              <p className="promo-feature__category">{featuredPromo.category}</p>

              <div className="promo-feature__title-row">
                <h3 className="promo-feature__title">{featuredPromo.title}</h3>
                <span className="promo-feature__discount" aria-hidden>
                  {featuredPromo.discount}
                </span>
              </div>

              <p className="promo-feature__text">{featuredPromo.description}</p>

              <div className="promo-feature__actions">
                <CandyButtonLink
                  href={featuredPromo.href}
                  variant="sage"
                  className="text-sm px-7 py-2.5"
                >
                  {featuredPromo.cta}
                </CandyButtonLink>

                <Link href={featuredPromo.href} className="promo-feature__link">
                  Explore categories
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          <div className="promo-feature__media">
            <Image
              src={featuredPromo.image}
              alt={featuredPromo.imageAlt}
              width={520}
              height={420}
              className="promo-feature__image"
              priority
            />
          </div>
        </article>

        <div className="minimal-promo-banner__tiles">
          {compactPromos.map((promo) => (
            <article
              key={promo.title}
              className={cn(
                "promo-tile",
                promo.accent === "sage" ? "promo-tile--sage" : "promo-tile--coral"
              )}
            >
              <div className="promo-tile__bg" aria-hidden />

              <Link href={promo.href} className="promo-tile__media">
                <Image
                  src={promo.image}
                  alt={promo.imageAlt}
                  width={280}
                  height={220}
                  className="promo-tile__image"
                />
                <span className="promo-tile__pill">{promo.highlight}</span>
              </Link>

              <div className="promo-tile__body">
                <span className="promo-tile__eyebrow">{promo.eyebrow}</span>
                <h3 className="promo-tile__title">{promo.title}</h3>
                <p className="promo-tile__text">{promo.description}</p>

                <div className="promo-tile__foot">
                  <CandyButtonLink
                    href={promo.href}
                    variant={promo.accent}
                    className="text-sm px-6 py-2"
                  >
                    {promo.cta}
                  </CandyButtonLink>

                  <Link href={promo.href} className="promo-tile__arrow" aria-label={promo.cta}>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
