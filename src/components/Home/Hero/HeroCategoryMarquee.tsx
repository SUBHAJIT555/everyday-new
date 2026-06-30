"use client";

import Link from "next/link";
import Image from "next/image";
import categoriesData from "@/constants/categoryData";

const marqueeItems = [...categoriesData, ...categoriesData];

const HeroCategoryMarquee = () => {
  return (
    <div className="minimal-hero__category-marquee">
      <div className="minimal-hero__category-viewport">
        <div className="minimal-hero__category-track">
          {marqueeItems.map((category, index) => (
            <Link
              key={`${category.id}-${index}`}
              href={`/shop?category=${category.slug}`}
              className="minimal-hero__category-card"
            >
              <div className="minimal-hero__category-card-bg" aria-hidden>
                <div className="minimal-hero__category-card-bg-grid" />
              </div>

              <span className="minimal-hero__category-card-icon">
                <Image
                  src={category.img}
                  alt=""
                  width={28}
                  height={28}
                  className="minimal-hero__category-card-icon-image"
                />
              </span>

              <span className="minimal-hero__category-card-title">
                {category.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroCategoryMarquee;
