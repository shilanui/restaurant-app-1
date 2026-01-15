"use client";

import { useState, useEffect } from "react";
import AppImage from "@/src/components/ui/AppImage";
import Icon from "@/src/components/ui/AppIcon";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  alt: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Food Blogger",
    content:
      "ShilanuiRestaurant1 has become my go-to spot for special occasions. The attention to detail in every dish is remarkable, and the atmosphere is simply perfect for creating lasting memories.",
    rating: 5,
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_116022a91-1763299783599.png",
    alt: "Professional woman with brown hair smiling warmly at camera in casual business attire",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Regular Customer",
    content:
      "The truffle risotto is absolutely divine! I've been coming here for years, and the quality never disappoints. The staff treats you like family, and the food speaks for itself.",
    rating: 5,
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1a2cbc315-1763294639719.png",
    alt: "Asian man with glasses and friendly smile wearing blue shirt against neutral background",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Local Resident",
    content:
      "From the moment you walk in, you feel welcomed. The seasonal menu keeps things exciting, and every dish is crafted with such care. This place truly embodies what a neighborhood cafe should be.",
    rating: 5,
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_17c0179e8-1763295822377.png",
    alt: "Hispanic woman with long dark hair and bright smile in casual white top",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  if (!isHydrated) {
    return (
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <div className="h-96 bg-card animate-pulse rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-muted"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-trust/10 text-trust rounded-full text-sm font-cta font-semibold mb-4">
            Customer Stories
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-foreground mb-4"
          >
            What Our Guests Say
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-card rounded-lg shadow-warm p-8 md:p-12 max-w-4xl mx-auto">
                    {/* Rating Stars */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Icon
                          key={i}
                          name="StarIcon"
                          size={24}
                          variant="solid"
                          className="text-accent"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-center mb-8">
                      <p className="text-lg md:text-xl text-foreground font-body leading-relaxed italic">
                        &ldquo;{testimonial.content}&rdquo;
                      </p>
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden">
                        <AppImage
                          src={testimonial.image}
                          alt={testimonial.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <p className="font-headline font-semibold text-foreground text-lg">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground font-body">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-warm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label="Previous testimonial"
          >
            <Icon name="ChevronLeftIcon" size={24} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-warm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label="Next testimonial"
          >
            <Icon name="ChevronRightIcon" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
