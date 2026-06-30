import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import Logo from "../Common/Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "FAQ", href: "/faqs" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms and Conditions", href: "/terms-of-use" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="minimal-footer">
      <div className="minimal-footer__topline" aria-hidden />

      <div className="minimal-footer__bg" aria-hidden>
        <div className="minimal-footer__texture" />
      </div>

      <div className="minimal-footer__inner">
        <div className="minimal-footer__main">
          <div className="minimal-footer__brand">
            <Link href="/" className="minimal-footer__logo">
              <Logo variant="on-accent" iconClassName="h-10 w-10" textClassName="text-[1.75rem]" />
            </Link>

            <a
              href={siteConfig.brand.url}
              className="minimal-footer__domain"
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.brand.domain}
            </a>

            <p className="minimal-footer__brand-desc">
              {siteConfig.brand.description}
            </p>
          </div>

          <div className="minimal-footer__col">
            <h2 className="minimal-footer__heading">Quick Links</h2>
            <ul className="minimal-footer__links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="minimal-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="minimal-footer__col">
            <h2 className="minimal-footer__heading">Legal</h2>
            <ul className="minimal-footer__links">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="minimal-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="minimal-footer__col minimal-footer__contact-col">
            <h2 className="minimal-footer__heading">Contact</h2>
            <div className="minimal-footer__contact">
              <p className="minimal-footer__contact-text">
                {siteConfig.brand.address.street}
                <br />
                {siteConfig.brand.address.city}, {siteConfig.brand.address.state}{" "}
                {siteConfig.brand.address.zip}
              </p>

              <div className="minimal-footer__contact-row">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="minimal-footer__contact-value">
                  {siteConfig.brand.address.location}
                </span>
              </div>

              <div className="minimal-footer__contact-row">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div className="minimal-footer__contact-value">
                  <a href={`mailto:${siteConfig.brand.email.general}`}>
                    {siteConfig.brand.email.general}
                  </a>
                </div>
              </div>

              <div className="minimal-footer__contact-row">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <Clock className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="minimal-footer__contact-value">
                  {siteConfig.brand.businessHours}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="minimal-footer__bottom">
          <div className="minimal-footer__bottom-inner">
            <p className="minimal-footer__copyright">
              &copy; {year} {siteConfig.brand.name}. All rights reserved.
            </p>

            <div className="minimal-footer__payments">
              <span className="minimal-footer__payments-label">We accept</span>
              <div className="minimal-footer__payment-icons">
                <Image
                  src="/images/payment/payment-01.svg"
                  alt="Visa"
                  width={66}
                  height={22}
                />
                <Image
                  src="/images/payment/payment-02.svg"
                  alt="PayPal"
                  width={18}
                  height={21}
                />
                <Image
                  src="/images/payment/payment-03.svg"
                  alt="Mastercard"
                  width={33}
                  height={24}
                />
                <Image
                  src="/images/payment/payment-04.svg"
                  alt="Apple Pay"
                  width={53}
                  height={22}
                />
                <Image
                  src="/images/payment/payment-05.svg"
                  alt="Google Pay"
                  width={56}
                  height={22}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
