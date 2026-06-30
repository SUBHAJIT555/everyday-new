"use client";

import React from "react";
import Link from "next/link";
import Breadcrumb from "../Common/Breadcrumb";
import { siteConfig } from "@/config/site";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { CandyButtonLink } from "@/components/ui/candy-button";
import {
  Clock,
  CreditCard,
  HelpCircle,
  Mail,
  Package,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";

const quickLinks = [
  { icon: Package, label: "Orders & tracking", href: "#orders" },
  { icon: Truck, label: "Delivery", href: "#delivery" },
  { icon: RotateCcw, label: "Returns", href: "#returns" },
  { icon: CreditCard, label: "Payments", href: "#payments" },
  { icon: ShieldCheck, label: "Privacy & security", href: "#privacy" },
  { icon: HelpCircle, label: "General", href: "#general" },
];

const FAQs = () => {
  const brand = siteConfig.brand.name;

  const categories = [
    {
      id: "general",
      title: "General",
      eyebrow: "About us",
      faqs: [
        {
          question: `What does ${brand} sell?`,
          answer: `${brand} is an Indian online store selling electronics (mobile accessories, smart gadgets, computer accessories, home electronics), books, stationery, and garments for men, women, and kids. We focus on honest pricing and great value for Indian customers.`,
        },
        {
          question: `What kind of prices does ${brand} offer?`,
          answer: `${brand} focuses on value for Indian customers. We offer honest prices on electronics, books, stationery, and garments—with regular offers and great deals.`,
        },
        {
          question: `Where is ${brand} based?`,
          answer: `${brand} is an Indian brand. Our registered address is ${siteConfig.brand.address.full}. For business hours and contact details, visit our Contact page.`,
        },
        {
          question: "Do you have offers or discounts?",
          answer:
            "We run regular promotions and seasonal sales. Check the homepage and product pages for current offers. You can also subscribe to our newsletter for updates on deals and new arrivals.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Delivery",
      eyebrow: "Shipping",
      faqs: [
        {
          question: "Do you deliver across India?",
          answer:
            "Yes. We ship to all states and union territories in India. Delivery times vary by location—usually 3–7 business days. Free delivery is available on orders above ₹499.",
        },
      ],
    },
    {
      id: "orders",
      title: "Orders",
      eyebrow: "Your purchase",
      faqs: [
        {
          question: "How do I track my order?",
          answer:
            "After your order is shipped, you'll get an email and SMS with a tracking link. You can track your order on our website or on the courier partner's site using that link.",
        },
        {
          question: "Can I cancel or change my order?",
          answer:
            "You can cancel or change your order before it is shipped. Contact our support as soon as possible with your order number so we can try to update it.",
        },
      ],
    },
    {
      id: "returns",
      title: "Returns",
      eyebrow: "Policy",
      faqs: [
        {
          question: "What is your return policy?",
          answer:
            "We offer a 7-day easy return policy. Items should be unused and in original packaging with tags. For full details, visit our Refund Policy or Terms and Conditions page.",
        },
        {
          question: "What if I receive a damaged or wrong item?",
          answer:
            "If you receive a damaged or incorrect product, contact us within 48 hours with your order number and photos. We will arrange a replacement or refund as per our policy.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments",
      eyebrow: "Checkout",
      faqs: [
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept UPI, debit and credit cards (Visa, MasterCard, RuPay), net banking, and other popular Indian payment options. All payments are processed securely.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy & security",
      eyebrow: "Your data",
      faqs: [
        {
          question: `Is my data safe with ${brand}?`,
          answer:
            "We take privacy seriously. Your personal and payment information is protected. For full details on how we collect, use, and protect your data, see our Privacy Policy and Cookie Policy.",
        },
      ],
    },
    {
      id: "support",
      title: "Support",
      eyebrow: "Contact",
      faqs: [
        {
          question: `How do I contact ${brand}?`,
          answer: `Reach us by email at ${siteConfig.brand.email.general} or use the contact form on ${siteConfig.brand.domain}. We're here to help during ${siteConfig.brand.businessHours}.`,
        },
      ],
    },
  ];

  return (
    <>
      <Breadcrumb
        title="FAQs"
        pages={["FAQs"]}
        description="Answers to common questions about shopping, delivery, returns, and more."
      />

      <section className="minimal-faq-page">
        <div className="minimal-faq-page__inner">
          <div className="minimal-faq-page__intro">
            <span className="minimal-faq-page__eyebrow">Help centre</span>
            <h2 className="minimal-faq-page__title">
              Frequently Asked Questions
            </h2>
            <p className="minimal-faq-page__desc">
              Find answers to common questions about our products, shipping,
              returns, and more. Browse by topic or jump straight to what you
              need.
            </p>
          </div>

          <div className="minimal-faq-page__layout">
            <aside className="minimal-faq-page__sidebar">
              <nav
                className="minimal-faq-page__nav"
                aria-label="FAQ topics"
              >
                <p className="minimal-faq-page__nav-label">Browse topics</p>
                <ul className="minimal-faq-page__nav-list">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="minimal-faq-page__nav-link">
                        <span className="minimal-faq-page__nav-icon" aria-hidden>
                          <link.icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="minimal-faq-page__help-card">
                <div className="minimal-faq-page__help-bg" aria-hidden>
                  <div className="minimal-faq-page__help-texture" />
                </div>
                <div className="minimal-faq-page__help-inner">
                  <p className="minimal-faq-page__help-title">Need more help?</p>
                  <p className="minimal-faq-page__help-text">
                    Our team responds within one business day.
                  </p>
                  <div className="minimal-faq-page__help-detail">
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <a href={`mailto:${siteConfig.brand.email.support}`}>
                      {siteConfig.brand.email.support}
                    </a>
                  </div>
                  <div className="minimal-faq-page__help-detail">
                    <Clock className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span>{siteConfig.brand.businessHours}</span>
                  </div>
                  <CandyButtonLink
                    href="/contact"
                    variant="coral"
                    className="minimal-faq-page__help-btn"
                  >
                    Contact Us
                  </CandyButtonLink>
                </div>
              </div>
            </aside>

            <div className="minimal-faq-page__content">
              {categories.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="minimal-faq-page__category"
                >
                  <header className="minimal-faq-page__category-head">
                    <span className="minimal-faq-page__category-eyebrow">
                      {category.eyebrow}
                    </span>
                    <h3 className="minimal-faq-page__category-title">
                      {category.title}
                    </h3>
                  </header>

                  <div className="minimal-faq-page__accordion-panel">
                    <div
                      className="minimal-faq-page__accordion-bg"
                      aria-hidden
                    >
                      <div className="minimal-faq-page__accordion-texture" />
                    </div>
                    <FaqAccordion
                      items={category.faqs}
                      className="minimal-faq-page__accordion"
                    />
                  </div>
                </section>
              ))}
            </div>
          </div>

          <div className="minimal-faq-page__cta">
            <div className="minimal-faq-page__cta-bg" aria-hidden>
              <div className="minimal-faq-page__cta-texture" />
            </div>
            <div className="minimal-faq-page__cta-inner">
              <span className="minimal-faq-page__cta-eyebrow">
                Still stuck?
              </span>
              <h3 className="minimal-faq-page__cta-title">
                We&apos;re here to help
              </h3>
              <p className="minimal-faq-page__cta-text">
                Can&apos;t find the answer you&apos;re looking for? Reach out
                and our customer service team will get back to you.
              </p>
              <div className="minimal-faq-page__cta-actions">
                <CandyButtonLink
                  href="/contact"
                  variant="coral"
                  className="minimal-faq-page__cta-btn"
                >
                  Contact Us
                </CandyButtonLink>
                <CandyButtonLink
                  href={`mailto:${siteConfig.brand.email.support}`}
                  variant="sage"
                  className="minimal-faq-page__cta-btn"
                >
                  Email Support
                </CandyButtonLink>
              </div>
              <p className="minimal-faq-page__cta-links">
                Or read our{" "}
                <Link href="/refund-policy">Refund Policy</Link>,{" "}
                <Link href="/terms-of-use">Terms</Link>, and{" "}
                <Link href="/privacy-policy">Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQs;
