import React from "react";
import { Product } from "@/types/product";
import { CandyButtonLink } from "@/components/ui/candy-button";
import NewArrivalCard from "./NewArrivalCard";

interface NewArrivalProps {
  products: Product[];
}

const NewArrival = ({ products }: NewArrivalProps) => {
  return (
    <section className="minimal-new-arrivals">
      <div className="minimal-new-arrivals__inner">
        <header className="minimal-new-arrivals__head">
          <div className="minimal-new-arrivals__head-copy">
            <span className="minimal-new-arrivals__eyebrow">
              This Week&apos;s
            </span>
            <h2 className="minimal-new-arrivals__title">New Arrivals</h2>
            <p className="minimal-new-arrivals__desc">
              Fresh picks just landed — add to cart, save to wishlist, or preview
              without leaving the grid.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            variant="sage"
            className="minimal-new-arrivals__cta text-sm px-7 py-2.5"
          >
            View All
          </CandyButtonLink>
        </header>

        <div className="minimal-new-arrivals__grid">
          {products.map((item) => (
            <NewArrivalCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
