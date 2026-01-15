"use client";

import { useState, useEffect } from "react";
import AppImage from "@/src/components/ui/AppImage";
import Icon from "@/src/components/ui/AppIcon";

interface InstagramPost {
  id: number;
  image: string;
  alt: string;
  likes: number;
  caption: string;
}

const instagramPosts: InstagramPost[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1589632707321-72bbab9f1249",
    alt: "Beautifully plated breakfast dish with poached eggs and avocado on artisan toast",
    likes: 342,
    caption: "Sunday brunch perfection",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1630783397198-c64d9e87fb65",
    alt: "Steaming cup of latte art with heart design in white ceramic cup",
    likes: 289,
    caption: "Morning coffee ritual",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1670650850872-652ed66a9097",
    alt: "Colorful fresh salad bowl with mixed greens and grilled chicken strips",
    likes: 421,
    caption: "Fresh & healthy choices",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1703219343408-02e2098c9eb9",
    alt: "Gourmet pizza with melted cheese and fresh basil leaves on wooden board",
    likes: 567,
    caption: "Pizza night done right",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1583359123664-104b748ebe04",
    alt: "Decadent chocolate dessert with whipped cream and berry garnish",
    likes: 398,
    caption: "Sweet endings",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1734027851931-6e06637151ed",
    alt: "Elegant dinner table setting with multiple gourmet dishes and wine glasses",
    likes: 512,
    caption: "Dinner with friends",
  },
];

export default function InstagramFeed() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-96 bg-muted animate-pulse rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-background"
      aria-labelledby="instagram-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-cta font-semibold mb-4">
            Follow Us
          </span>
          <h2
            id="instagram-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-foreground mb-4"
          >
            @ShilanuiCafe on Instagram
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Join our community and share your ShilanuiCafe moments
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <div
              key={post.id}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
            >
              <AppImage
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Icon name="HeartIcon" size={20} variant="solid" />
                    <span className="font-cta font-semibold">{post.likes}</span>
                  </div>
                  <p className="text-xs font-body px-4">{post.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Follow Button */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com/ShilanuiCafe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md font-cta font-semibold text-lg hover:shadow-warm-lg hover:-translate-y-1 transition-smooth"
          >
            <Icon name="CameraIcon" size={20} />
            Follow @ShilanuiCafe
          </a>
        </div>
      </div>
    </section>
  );
}
