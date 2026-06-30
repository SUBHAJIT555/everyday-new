import React from "react";
import { Product } from "@/types/product";
import { CandyButtonLink } from "@/components/ui/candy-button";
import BestSellerCard from "./BestSellerCard";

interface BestSellerProps {
  products: Product[];
}

const BestSeller = ({ products }: BestSellerProps) => {
  return (
    <section className="minimal-best-seller">
      <div className="minimal-best-seller__inner">
        <header className="minimal-best-seller__head">
          <div className="minimal-best-seller__head-copy">
            <span className="minimal-best-seller__eyebrow">This Month</span>
            <h2 className="minimal-best-seller__title">Best Sellers</h2>
            <p className="minimal-best-seller__desc">
              Customer favorites across electronics, books, stationery, and
              fashion — tried, trusted, and top-rated.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            variant="coral"
            className="minimal-best-seller__cta text-sm px-7 py-2.5"
          >
            View All
          </CandyButtonLink>
        </header>

        <div className="minimal-best-seller__grid">
          {products.map((item, index) => (
            <BestSellerCard item={item} rank={index + 1} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
