"use client";

import Image from "next/image";
import { Check, Eye, Heart, ShoppingCart } from "lucide-react";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { addItemToCart } from "@/redux/features/cart-slice";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "@/redux/features/wishlist-slice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { CandyButton } from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

interface BestSellerCardProps {
  item: Product;
  rank: number;
}

const stopCardClick = (event: React.MouseEvent) => {
  event.stopPropagation();
};

const BestSellerCard = ({ item, rank }: BestSellerCardProps) => {
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector(
    (state: RootState) => state.wishlistReducer.items
  );
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const isInWishlist = wishlistItems.some((w) => w.id === item.id);
  const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);

  const discount =
    item.price > 0
      ? Math.round(((item.price - item.discountedPrice) / item.price) * 100)
      : 0;

  const handleQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    openModal();
  };

  const handleAddToCart = () => {
    if (isInCart) {
      return;
    }

    dispatch(
      addItemToCart({
        ...item,
        quantity: 1,
      })
    );
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeItemFromWishlist(item.id));
      return;
    }

    dispatch(
      addItemToWishlist({
        ...item,
        status: "available",
        quantity: 1,
      })
    );
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleQuickView();
    }
  };

  return (
    <article
      className="best-seller-card h-full cursor-pointer"
      onClick={handleQuickView}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${item.title}`}
    >
      <div aria-hidden className="best-seller-card__bg" />

      <div className="best-seller-card__inner">
        <div className="best-seller-card__media">
          <span className="best-seller-card__rank" aria-hidden>
            #{rank}
          </span>
          <span className="best-seller-card__badge">Best Seller</span>

          <div className="best-seller-card__image-wrap">
            <Image
              src={item.img}
              alt={item.title}
              width={220}
              height={220}
              className="best-seller-card__image"
            />
          </div>
        </div>

        <div className="best-seller-card__content">
          <div className="best-seller-card__rating">
            <div className="best-seller-card__stars" aria-hidden>
              {Array.from({ length: 5 }).map((_, index) => (
                <svg
                  key={index}
                  width="12"
                  height="12"
                  viewBox="0 0 14 14"
                  fill="currentColor"
                >
                  <path d="M7 0.5L8.57 4.36L12.73 4.68L9.64 7.36L10.73 11.5L7 9.36L3.27 11.5L4.36 7.36L1.27 4.68L5.43 4.36L7 0.5Z" />
                </svg>
              ))}
            </div>
            <p className="best-seller-card__reviews">
              {item.rating?.toFixed(1) ?? "4.7"} ({item.reviews})
            </p>
          </div>

          <h3 className="best-seller-card__title">{item.title}</h3>

          <div className="best-seller-card__pricing">
            <span className="best-seller-card__price">
              ₹{item.discountedPrice.toLocaleString("en-IN")}
            </span>
            {discount > 0 && (
              <>
                <span className="best-seller-card__price-old">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
                <span className="best-seller-card__discount">-{discount}%</span>
              </>
            )}
          </div>
        </div>

        <div className="best-seller-card__actions" onClick={stopCardClick}>
          <button
            type="button"
            aria-label={`Quick view ${item.title}`}
            className="best-seller-card__icon-btn"
            onClick={handleQuickView}
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <CandyButton
            type="button"
            variant={isInCart ? "success" : "sage"}
            className="best-seller-card__candy-btn"
            onClick={handleAddToCart}
            aria-label={
              isInCart
                ? `${item.title} added to cart`
                : `Add ${item.title} to cart`
            }
          >
            {isInCart ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                added to cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                Add to cart
              </>
            )}
          </CandyButton>

          <button
            type="button"
            aria-label={
              isInWishlist ? "Remove from wishlist" : "Add to wishlist"
            }
            className={cn(
              "best-seller-card__icon-btn",
              isInWishlist && "best-seller-card__icon-btn--active"
            )}
            onClick={handleWishlistToggle}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={isInWishlist ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>
    </article>
  );
};

export default BestSellerCard;
