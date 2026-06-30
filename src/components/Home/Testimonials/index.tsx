"use client";

import { useCallback, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SwiperRef } from "swiper/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import testimonialsData from "./testimonialsData";
import TestimonialCard from "./TestimonialCard";

import "swiper/css";

const trustStats = [
  { value: "4.9", label: "Average rating" },
  { value: "6K+", label: "Happy shoppers" },
  { value: "98%", label: "Would recommend" },
];

const Testimonials = () => {
  const sliderRef = useRef<SwiperRef | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = useCallback(() => {
    sliderRef.current?.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    sliderRef.current?.swiper.slideNext();
  }, []);

  const featured = testimonialsData[activeIndex];
  const supporting = testimonialsData.filter((_, index) => index !== activeIndex);

  return (
    <section className="minimal-testimonials">
      <div className="minimal-testimonials__inner">
        <header className="minimal-testimonials__head">
          <div className="minimal-testimonials__head-copy">
            <span className="minimal-testimonials__eyebrow">Testimonials</span>
            <h2 className="minimal-testimonials__title">
              What Our Customers Say
            </h2>
            <p className="minimal-testimonials__desc">
              Real feedback from shoppers across India — fast delivery, fair
              prices, and products they trust.
            </p>
          </div>
        </header>

        <ul className="minimal-testimonials__stats" aria-label="Customer trust metrics">
          {trustStats.map((stat) => (
            <li key={stat.label} className="minimal-testimonials__stat">
              <Star
                className="minimal-testimonials__stat-icon"
                strokeWidth={1.75}
                fill="currentColor"
              />
              <span className="minimal-testimonials__stat-value">{stat.value}</span>
              <span className="minimal-testimonials__stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className="minimal-testimonials__desktop">
          <div className="minimal-testimonials__spotlight">
            <TestimonialCard
              testimonial={featured}
              variant="featured"
              key={featured.authorName + activeIndex}
            />

            <div className="minimal-testimonials__spotlight-nav">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + testimonialsData.length) %
                      testimonialsData.length
                  )
                }
                aria-label="Previous featured testimonial"
                className="minimal-testimonials__nav-btn"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <div
                className="minimal-testimonials__dots"
                role="tablist"
                aria-label="Featured testimonials"
              >
                {testimonialsData.map((item, index) => (
                  <button
                    key={item.authorName}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Show testimonial from ${item.authorName}`}
                    className={
                      index === activeIndex
                        ? "minimal-testimonials__dot is-active"
                        : "minimal-testimonials__dot"
                    }
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % testimonialsData.length)
                }
                aria-label="Next featured testimonial"
                className="minimal-testimonials__nav-btn"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="minimal-testimonials__wall">
            {supporting.slice(0, 4).map((item, index) => (
              <TestimonialCard
                testimonial={item}
                variant="compact"
                key={`${item.authorName}-${index}`}
                accent={index % 2 === 0 ? "sage" : "coral"}
              />
            ))}
          </div>
        </div>

        <div className="minimal-testimonials__mobile">
          <div className="minimal-testimonials__mobile-nav">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="minimal-testimonials__nav-btn"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="minimal-testimonials__nav-btn"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <Swiper
            ref={sliderRef}
            className="minimal-testimonials-swiper"
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              640: {
                slidesPerView: 1.15,
                spaceBetween: 18,
              },
            }}
          >
            {testimonialsData.map((item, index) => (
              <SwiperSlide key={`${item.authorName}-${index}`}>
                <TestimonialCard testimonial={item} variant="default" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
