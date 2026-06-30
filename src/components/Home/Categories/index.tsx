"use client";

import Link from "next/link";
import Image from "next/image";
import categoriesData from "@/constants/categoryData";
import { CandyButtonLink } from "@/components/ui/candy-button";

const Categories = () => {
  return (
    <section className="minimal-categories">
      <div className="minimal-categories__inner">
        <header className="minimal-categories__head">
          <div className="minimal-categories__head-copy">
            <span className="minimal-categories__eyebrow">Categories</span>
            <h2 className="minimal-categories__title">Browse by Category</h2>
            <p className="minimal-categories__desc">
              Explore electronics, books, stationery, fashion, and more — pick a
              collection and start shopping.
            </p>
          </div>
          <CandyButtonLink
            href="/shop"
            variant="coral"
            className="minimal-categories__cta text-sm px-7 py-2.5"
          >
            View All
          </CandyButtonLink>
        </header>

        <div className="minimal-categories__grid">
          {categoriesData.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="minimal-categories__card"
            >
              <div className="minimal-categories__card-bg" aria-hidden />

              <div className="minimal-categories__card-media">
                <Image
                  src={category.img}
                  alt={category.title}
                  width={120}
                  height={90}
                  className="minimal-categories__card-image"
                />
              </div>

              <div className="minimal-categories__card-foot">
                <span className="minimal-categories__card-title">
                  {category.title}
                </span>
                <span className="minimal-categories__card-icon" aria-hidden>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10.987 13.943l1.957 5.016c.563 1.445 2.633 1.367 3.087 -.116l3.895 -12.727c.384 -1.253 -.79 -2.426 -2.042 -2.042l-12.727 3.895c-1.483 .454 -1.56 2.524 -.116 3.087l5.017 1.957c.426 .166 .763 .503 .929 .93" />
                    <path d="M9 20l-1.064 -3.151a1.25 1.25 0 0 0 -.785 -.785l-3.151 -1.064" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
