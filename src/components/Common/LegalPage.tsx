import React from "react";
import Link from "next/link";
import Breadcrumb from "./Breadcrumb";
import { cn } from "@/lib/utils";
import {
  Cookie,
  FileText,
  RotateCcw,
  Scale,
  Shield,
  type LucideIcon,
} from "lucide-react";

export const LEGAL_PAGES: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: "Privacy Policy", href: "/privacy-policy", icon: Shield },
  { label: "Cookie Policy", href: "/cookie-policy", icon: Cookie },
  { label: "Terms and Conditions", href: "/terms-of-use", icon: FileText },
  { label: "Refund Policy", href: "/refund-policy", icon: RotateCcw },
];

interface LegalPageProps {
  title: string;
  description: string;
  currentPath: string;
  introTitle?: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}

const LegalPage = ({
  title,
  description,
  currentPath,
  introTitle,
  intro,
  children,
}: LegalPageProps) => {
  return (
    <>
      <Breadcrumb title={title} pages={[title]} description={description} />

      <section className="minimal-legal-page">
        <div className="minimal-legal-page__inner">
          <div className="minimal-legal-page__layout">
            <nav className="minimal-legal-page__nav" aria-label="Legal pages">
              <div className="minimal-legal-page__nav-panel">
                <div className="minimal-legal-page__nav-bg" aria-hidden>
                  <div className="minimal-legal-page__nav-texture" />
                </div>

                <div className="minimal-legal-page__nav-inner">
                  <div className="minimal-legal-page__nav-head">
                    <span
                      className="minimal-legal-page__nav-icon-wrap"
                      aria-hidden
                    >
                      <Scale className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <p className="minimal-legal-page__nav-title">Legal</p>
                  </div>

                  <ul className="minimal-legal-page__nav-list">
                    {LEGAL_PAGES.map((page) => {
                      const isActive = currentPath === page.href;
                      const Icon = page.icon;

                      return (
                        <li key={page.href}>
                          <Link
                            href={page.href}
                            className={cn(
                              "minimal-legal-page__nav-link",
                              isActive &&
                                "minimal-legal-page__nav-link--active"
                            )}
                            aria-current={isActive ? "page" : undefined}
                          >
                            <span
                              className="minimal-legal-page__nav-link-icon"
                              aria-hidden
                            >
                              <Icon className="h-4 w-4" strokeWidth={1.75} />
                            </span>
                            {page.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </nav>

            <article className="minimal-legal-page__content">
              <div className="minimal-legal-page__panel">
                <div className="minimal-legal-page__panel-bg" aria-hidden>
                  <div className="minimal-legal-page__panel-texture" />
                </div>

                <div className="minimal-legal-page__panel-inner">
                  {(introTitle || intro) && (
                    <header className="minimal-legal-page__intro">
                      <span className="minimal-legal-page__eyebrow">
                        {title}
                      </span>
                      {introTitle && (
                        <h2 className="minimal-legal-page__intro-title">
                          {introTitle}
                        </h2>
                      )}
                      {intro}
                    </header>
                  )}

                  <div className="minimal-legal-page__body">{children}</div>

                  <p className="minimal-legal-page__updated">
                    <strong>Last updated:</strong>{" "}
                    {new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export default LegalPage;
