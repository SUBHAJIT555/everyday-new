import React from "react";
import HeroCarousel from "./HeroCarousel";

const Hero = () => {
  return (
    <section className="minimal-hero pb-12 lg:pb-16 pt-36 xl:pt-32 -mt-[68px] xl:-mt-[76px]">
      <div className="minimal-hero__bg" aria-hidden>
        <div className="minimal-hero__bg-blob minimal-hero__bg-blob--coral" />
        <div className="minimal-hero__bg-blob minimal-hero__bg-blob--sage" />
        <div className="minimal-hero__bg-grid" />
      </div>
      <div className="minimal-hero__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0">
        <HeroCarousel />
      </div>
    </section>
  );
};

export default Hero;
