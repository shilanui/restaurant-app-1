"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppImage from "@/src/components/ui/AppImage";
import Icon from "@/src/components/ui/AppIcon";

interface HeroSlide {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const heroSlides: HeroSlide[] = [
  {
    title: "Where Every Meal Tells a Story",
    subtitle: "Experience culinary artistry in a warm, welcoming atmosphere",
    image: "https://images.unsplash.com/photo-1678019018488-670ce1d6d2c3",
    alt: "Elegant restaurant interior with warm lighting and wooden tables set for dinner",
  },
  {
    title: "Crafted with Care, Served with Heart",
    subtitle: "Fresh ingredients, timeless recipes, unforgettable moments",
    image: "https://images.unsplash.com/photo-1734918693352-774ff2cd3ae5",
    alt: "Chef plating gourmet dish with fresh herbs and colorful vegetables",
  },
  {
    title: "Your Neighborhood Destination",
    subtitle: "For extraordinary moments and everyday celebrations",
    image: "https://images.unsplash.com/photo-1598979180456-29ac0ecef218",
    alt: "Cozy cafe corner with comfortable seating and natural sunlight streaming through windows",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  const handlePrevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  if (!isHydrated) {
    return <div className="h-screen bg-muted animate-pulse" />;
  }

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      aria-label="Hero carousel"
    >
      {/* Slides */}
      <div className="relative h-full w-full">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="relative h-full w-full">
              <AppImage
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-headline font-bold text-white mb-4 md:mb-6 animate-fade-in">
                  {slide.title}
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 font-body animate-fade-in-delay">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-2">
                  <Link
                    href="/menu"
                    className="px-8 py-4 bg-cta text-cta-foreground rounded-md font-cta font-semibold text-lg hover:shadow-warm-lg hover:-translate-y-1 transition-smooth w-full sm:w-auto"
                  >
                    Reserve Your Table
                  </Link>
                  <Link
                    href="/menu"
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-md font-cta font-semibold text-lg hover:bg-white/20 transition-smooth w-full sm:w-auto"
                  >
                    View Menu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-smooth"
        aria-label="Previous slide"
      >
        <Icon name="ChevronLeftIcon" size={24} className="text-white" />
      </button>
      <button
        onClick={handleNextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-smooth"
        aria-label="Next slide"
      >
        <Icon name="ChevronRightIcon" size={24} className="text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <Icon name="ChevronDownIcon" size={32} className="text-white" />
      </div>
    </section>
  );
}
