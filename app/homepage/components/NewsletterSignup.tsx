"use client";

import { useState, useEffect } from "react";
import Icon from "@/src/components/ui/AppIcon";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 3000);
    }
  };

  if (!isHydrated) {
    return (
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4">
          <div className="h-64 bg-primary-foreground/10 animate-pulse rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-primary"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/10 rounded-full mb-6">
            <Icon
              name="EnvelopeIcon"
              size={32}
              className="text-primary-foreground"
            />
          </div>

          {/* Heading */}
          <h2
            id="newsletter-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary-foreground mb-4"
          >
            Stay in the Loop
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto font-body mb-8">
            Subscribe to our newsletter for exclusive offers, seasonal menu
            updates, and special event invitations. Plus, get 10% off your first
            online order!
          </p>

          {/* Form */}
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-6 py-4 rounded-md bg-white text-foreground font-body focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-cta text-cta-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg hover:-translate-y-1 transition-smooth whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </div>
              <p className="text-sm text-primary-foreground/70 mt-4 font-body">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          ) : (
            <div className="max-w-md mx-auto bg-success/20 border-2 border-success rounded-md p-6 animate-fade-in">
              <div className="flex items-center justify-center gap-3 text-success-foreground">
                <Icon
                  name="CheckCircleIcon"
                  size={24}
                  variant="solid"
                  className="text-success"
                />
                <p className="font-cta font-semibold">
                  Thank you for subscribing!
                </p>
              </div>
              <p className="text-sm text-primary-foreground/80 mt-2 font-body">
                Check your inbox for your welcome offer.
              </p>
            </div>
          )}

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="flex flex-col items-center">
              <Icon
                name="GiftIcon"
                size={32}
                className="text-primary-foreground mb-3"
              />
              <h3 className="font-headline font-semibold text-primary-foreground mb-1">
                Exclusive Offers
              </h3>
              <p className="text-sm text-primary-foreground/80 font-body">
                Member-only discounts
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Icon
                name="CalendarIcon"
                size={32}
                className="text-primary-foreground mb-3"
              />
              <h3 className="font-headline font-semibold text-primary-foreground mb-1">
                Event Access
              </h3>
              <p className="text-sm text-primary-foreground/80 font-body">
                First to know about events
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Icon
                name="SparklesIcon"
                size={32}
                className="text-primary-foreground mb-3"
              />
              <h3 className="font-headline font-semibold text-primary-foreground mb-1">
                New Menu Items
              </h3>
              <p className="text-sm text-primary-foreground/80 font-body">
                Preview seasonal dishes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
