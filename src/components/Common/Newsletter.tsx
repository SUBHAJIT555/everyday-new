"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Sparkles, Tag, Zap } from "lucide-react";
import { newsletterSchema, type NewsletterFormData } from "@/lib/schemas";
import { CandyButton } from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

const perks = [
  { icon: Tag, label: "Exclusive deals & offers" },
  { icon: Sparkles, label: "New arrival alerts" },
  { icon: Zap, label: "Unsubscribe anytime" },
];

const Newsletter = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("formType", "newsletter");
      formData.append("email", data.email);

      const res = await fetch("/api/submit.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to subscribe");
      }

      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="minimal-newsletter">
      <div className="minimal-newsletter__inner">
        <div className="minimal-newsletter__panel">
          <div className="minimal-newsletter__bg" aria-hidden />
          <div className="minimal-newsletter__accent" aria-hidden />

          <div className="minimal-newsletter__layout">
            <div className="minimal-newsletter__intro">
              <span className="minimal-newsletter__eyebrow">Newsletter</span>
              <h2 className="minimal-newsletter__title">
                Don&apos;t miss the latest trends &amp; offers
              </h2>
              <p className="minimal-newsletter__text">
                Get deals, new arrivals, and updates delivered to your inbox.
                No spam — just premium picks from Everyday New.
              </p>

              <ul className="minimal-newsletter__perks">
                {perks.map((perk) => (
                  <li key={perk.label} className="minimal-newsletter__perk">
                    <perk.icon
                      className="minimal-newsletter__perk-icon"
                      strokeWidth={1.75}
                    />
                    <span>{perk.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="minimal-newsletter__form-wrap">
              <div className="minimal-newsletter__form-head">
                <Mail
                  className="minimal-newsletter__form-icon"
                  strokeWidth={1.75}
                />
                <p className="minimal-newsletter__form-label">
                  Join thousands of happy shoppers
                </p>
              </div>

              <form
                className="minimal-newsletter__form"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <div className="minimal-newsletter__field-row">
                  <div className="minimal-newsletter__input-wrap">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={cn(
                        "minimal-newsletter__input",
                        errors.email && "minimal-newsletter__input--error"
                      )}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="minimal-newsletter__field-error">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <CandyButton
                    type="submit"
                    variant={success ? "success" : "coral"}
                    disabled={submitting}
                    className="minimal-newsletter__submit"
                  >
                    {submitting
                      ? "Subscribing..."
                      : success
                        ? "Subscribed!"
                        : "Subscribe"}
                  </CandyButton>
                </div>

                {error && (
                  <p className="minimal-newsletter__message minimal-newsletter__message--error">
                    {error}
                  </p>
                )}
                {success && (
                  <p className="minimal-newsletter__message minimal-newsletter__message--success">
                    Thank you for subscribing!
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
