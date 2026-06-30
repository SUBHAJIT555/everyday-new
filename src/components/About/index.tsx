import React from "react";
import {
  BadgeCheck,
  Headphones,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Target,
  Truck,
  Users,
} from "lucide-react";
import Breadcrumb from "../Common/Breadcrumb";
import Logo from "../Common/Logo";
import { siteConfig } from "@/config/site";
import {
  CandyButtonLink,
  candyIconCoralClassName,
  candyIconSageClassName,
} from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

const stats = [
  { value: "10K+", label: "Happy orders" },
  { value: "500+", label: "Products curated" },
  { value: "Pan-India", label: "Delivery coverage" },
  { value: "7-day", label: "Easy returns" },
];

const milestones = [
  {
    step: "01",
    title: "Built for India",
    text: "A small team set out to offer honest prices on everyday essentials.",
    icon: Sparkles,
    accent: "coral" as const,
  },
  {
    step: "02",
    title: "Expanded our range",
    text: "Electronics, books, stationery, and fashion — all under one roof.",
    icon: Star,
    accent: "sage" as const,
  },
  {
    step: "03",
    title: "Serving nationwide",
    text: "Trusted by shoppers across India with reliable delivery and support.",
    icon: MapPin,
    accent: "coral" as const,
  },
];

const values = [
  {
    title: "Made for India",
    text: "Products and service built for Indian needs",
  },
  {
    title: "Quality & value",
    text: "Curated range at honest prices",
  },
  {
    title: "Transparency",
    text: "Clear pricing, no hidden charges",
  },
  {
    title: "Reliable service",
    text: "Delivery and easy returns across India",
  },
];

const features = [
  {
    icon: BadgeCheck,
    title: "Quality Guaranteed",
    text: "Every product is curated for Indian customers — electronics, stationery, books, and garments that meet our standards.",
    accent: "coral" as const,
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    text: "Shop with confidence — our 7-day return policy and simple process are designed for Indian shoppers.",
    accent: "sage" as const,
  },
  {
    icon: Truck,
    title: "Delivery Across India",
    text: "We ship to every corner of India. Free delivery on orders above ₹499 so you get more value.",
    accent: "coral" as const,
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Pay safely with UPI, cards, and other methods. Your data is protected with secure encryption.",
    accent: "sage" as const,
  },
  {
    icon: Headphones,
    title: "India-Focused Support",
    text: "Our support team understands Indian shoppers. Reach out anytime for help.",
    accent: "coral" as const,
  },
  {
    icon: Tag,
    title: "Honest Prices",
    text: "No inflated prices — just fair value for Indian customers on everything we sell.",
    accent: "sage" as const,
  },
];

const About = () => {
  return (
    <div className="minimal-about">
      <Breadcrumb
        title="About Us"
        pages={["About Us"]}
        description={`The story behind ${siteConfig.brand.name} — India's trusted everyday store.`}
      />

      {/* Hero — asymmetric intro + manifesto card */}
      <section className="minimal-about__hero">
        <div className="minimal-about__inner">
          <div className="minimal-about__hero-grid">
            <div className="minimal-about__hero-copy">
              <span className="minimal-about__eyebrow minimal-about__eyebrow--sage">
                Our brand
              </span>
              <h2 className="minimal-about__hero-title">
                Everyday shopping,{" "}
                <span className="minimal-about__hero-accent">done right</span>
              </h2>
              <p className="minimal-about__hero-text">
                {siteConfig.brand.description}
              </p>
              <div className="minimal-about__hero-actions">
                <CandyButtonLink
                  href="/shop"
                  variant="coral"
                  className="minimal-about__hero-btn"
                >
                  Shop Now
                </CandyButtonLink>
                <CandyButtonLink
                  href="/contact"
                  variant="sage"
                  className="minimal-about__hero-btn"
                >
                  Contact Us
                </CandyButtonLink>
              </div>
            </div>

            <aside className="minimal-about__manifesto">
              <div className="minimal-about__manifesto-bg" aria-hidden>
                <div className="minimal-about__manifesto-texture" />
              </div>
              <div className="minimal-about__manifesto-inner">
                <div className="minimal-about__manifesto-logo">
                  <Logo
                    variant="on-accent"
                    iconClassName="h-11 w-11"
                    textClassName="text-[1.85rem]"
                  />
                </div>
                <span className="minimal-about__manifesto-pill">
                  {siteConfig.brand.domain}
                </span>
                <blockquote className="minimal-about__manifesto-quote">
                  &ldquo;Honest prices, reliable service, products you can
                  trust.&rdquo;
                </blockquote>
                <p className="minimal-about__manifesto-tag">
                  Made in India · For India
                </p>

                <ul className="minimal-about__manifesto-stats">
                  {stats.map((stat) => (
                    <li key={stat.label} className="minimal-about__manifesto-stat">
                      <span className="minimal-about__manifesto-stat-value">
                        {stat.value}
                      </span>
                      <span className="minimal-about__manifesto-stat-label">
                        {stat.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Journey — horizontal milestone cards */}
      <section className="minimal-about__journey">
        <div className="minimal-about__inner">
          <header className="minimal-about__section-head">
            <span className="minimal-about__eyebrow minimal-about__eyebrow--coral">
              Our journey
            </span>
            <h2 className="minimal-about__section-title">
              From a small idea to a nationwide store
            </h2>
            <p className="minimal-about__section-desc">
              How {siteConfig.brand.name} grew by putting quality and customer
              trust first.
            </p>
          </header>

          <div className="minimal-about__milestones">
            {milestones.map((item) => (
              <article
                key={item.title}
                className={cn(
                  "minimal-about__milestone",
                  item.accent === "coral"
                    ? "minimal-about__milestone--coral"
                    : "minimal-about__milestone--sage"
                )}
              >
                <div className="minimal-about__milestone-bg" aria-hidden>
                  <div className="minimal-about__milestone-texture" />
                </div>
                <div className="minimal-about__milestone-inner">
                  <div className="minimal-about__milestone-top">
                    <span className="minimal-about__milestone-step">
                      {item.step}
                    </span>
                    <span
                      className={cn(
                        item.accent === "coral"
                          ? candyIconCoralClassName
                          : candyIconSageClassName,
                        "minimal-about__milestone-icon"
                      )}
                      aria-hidden
                    >
                      <item.icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>
                  <h3 className="minimal-about__milestone-title">
                    {item.title}
                  </h3>
                  <p className="minimal-about__milestone-text">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Story — editorial panel with pull quote */}
      <section className="minimal-about__story">
        <div className="minimal-about__inner">
          <div className="minimal-about__story-panel">
            <div className="minimal-about__story-bg" aria-hidden>
              <div className="minimal-about__story-texture" />
            </div>

            <div className="minimal-about__story-layout">
              <aside className="minimal-about__pullquote">
                <span className="minimal-about__pullquote-mark" aria-hidden>
                  &ldquo;
                </span>
                <p className="minimal-about__pullquote-text">
                  We are here to serve India, one order at a time.
                </p>
                <p className="minimal-about__pullquote-cite">
                  — The {siteConfig.brand.name} team
                </p>
              </aside>

              <div className="minimal-about__prose">
                <p>
                  {siteConfig.brand.name} was born in India with one goal: to
                  give Indian customers a trusted place to shop for
                  electronics, stationery, books, and fashion at honest prices.
                  We started as a small team focused on the Indian market and
                  have grown by putting quality and customer trust first.
                </p>
                <p>
                  We work with trusted suppliers and brands to bring you mobile
                  accessories, smart gadgets, computer accessories, home
                  electronics, books, stationery, and apparel for men, women, and
                  kids. Every product is chosen with Indian homes and budgets in
                  mind.
                </p>
                <p>
                  As an Indian brand, we understand what you need: reliable
                  delivery across the country, easy returns, secure payments
                  including UPI and cards, and support when you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + values — asymmetric bento */}
      <section className="minimal-about__purpose">
        <div className="minimal-about__inner">
          <div className="minimal-about__purpose-grid">
            <article className="minimal-about__mission">
              <div className="minimal-about__mission-bg" aria-hidden>
                <div className="minimal-about__mission-texture" />
              </div>
              <div className="minimal-about__mission-inner">
                <div className="minimal-about__mission-head">
                  <span
                    className={cn(
                      candyIconSageClassName,
                      "minimal-about__mission-icon"
                    )}
                    aria-hidden
                  >
                    <Target className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="minimal-about__eyebrow minimal-about__eyebrow--sage">
                    Our mission
                  </span>
                </div>
                <h2 className="minimal-about__mission-title">
                  India&apos;s trusted everyday store
                </h2>
                <p className="minimal-about__mission-text">
                  To offer quality electronics, stationery, books, and garments
                  at honest prices — with safe payments and service that puts
                  Indian customers first.
                </p>
              </div>
            </article>

            <div className="minimal-about__values-wrap">
              <div className="minimal-about__values-head">
                <span
                  className={cn(
                    candyIconCoralClassName,
                    "minimal-about__values-icon"
                  )}
                  aria-hidden
                >
                  <Users className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="minimal-about__values-title">Our values</h3>
              </div>
              <ul className="minimal-about__values">
                {values.map((value) => (
                  <li key={value.title} className="minimal-about__value">
                    <span className="minimal-about__value-check" aria-hidden>
                      <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <div>
                      <p className="minimal-about__value-title">
                        {value.title}
                      </p>
                      <p className="minimal-about__value-text">{value.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us — feature grid */}
      <section className="minimal-about__features-section">
        <div className="minimal-about__inner">
          <header className="minimal-about__section-head">
            <span className="minimal-about__eyebrow minimal-about__eyebrow--coral">
              Why us
            </span>
            <h2 className="minimal-about__section-title">
              Why choose {siteConfig.brand.name}?
            </h2>
            <p className="minimal-about__section-desc">
              Everything we do is designed around how Indians shop — online and
              offline.
            </p>
          </header>

          <div className="minimal-about__features">
            {features.map((feature) => (
              <article
                key={feature.title}
                className={cn(
                  "minimal-about__feature",
                  feature.accent === "coral"
                    ? "minimal-about__feature--coral"
                    : "minimal-about__feature--sage"
                )}
              >
                <div className="minimal-about__feature-bg" aria-hidden>
                  <div className="minimal-about__feature-texture" />
                </div>
                <div className="minimal-about__feature-inner">
                  <span
                    className={cn(
                      feature.accent === "coral"
                        ? candyIconCoralClassName
                        : candyIconSageClassName,
                      "minimal-about__feature-icon"
                    )}
                    aria-hidden
                  >
                    <feature.icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <h3 className="minimal-about__feature-title">
                    {feature.title}
                  </h3>
                  <p className="minimal-about__feature-text">
                    {feature.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="minimal-about__cta">
        <div className="minimal-about__cta-bg" aria-hidden>
          <div className="minimal-about__cta-texture" />
        </div>
        <div className="minimal-about__inner minimal-about__cta-inner">
          <span className="minimal-about__cta-eyebrow">Start shopping</span>
          <h2 className="minimal-about__cta-title">Ready to explore?</h2>
          <p className="minimal-about__cta-text">
            Browse our collections or get in touch — we&apos;re here to help
            every step of the way.
          </p>
          <div className="minimal-about__cta-actions">
            <CandyButtonLink
              href="/shop"
              variant="coral"
              className="minimal-about__cta-btn"
            >
              Explore Products
            </CandyButtonLink>
            <CandyButtonLink
              href="/contact"
              variant="sage"
              className="minimal-about__cta-btn"
            >
              Get in Touch
            </CandyButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
