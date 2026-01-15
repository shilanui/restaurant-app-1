"use client";

import { useState, useEffect } from "react";
import HeroSection from "./HeroSection";
import FeaturedDishes from "./FeaturedDishes";
import TestimonialCarousel from "./TestimonialCarousel";
import InstagramFeed from "./InstagramFeed";
import NewsletterSignup from "./NewsletterSignup";
import LocationHours from "./LocationHours";

export default function HomepageInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-screen animate-pulse bg-muted" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pt-16">
      <HeroSection />
      <FeaturedDishes />
      <TestimonialCarousel />
      <InstagramFeed />
      <NewsletterSignup />
      <LocationHours />
    </main>
  );
}
