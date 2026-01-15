"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppImage from "@/src/components/ui/AppImage";
import Icon from "@/src/components/ui/AppIcon";

interface Dish {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  alt: string;
  isSpecial: boolean;
}

const featuredDishes: Dish[] = [
  {
    id: 1,
    name: "Truffle Mushroom Risotto",
    description:
      "Creamy arborio rice with wild mushrooms, black truffle oil, and aged parmesan",
    price: "$28",
    category: "Seasonal Special",
    image: "https://images.unsplash.com/photo-1692348023709-47ff577f7277",
    alt: "Creamy mushroom risotto garnished with fresh herbs and truffle shavings in white bowl",
    isSpecial: true,
  },
  {
    id: 2,
    name: "Grilled Atlantic Salmon",
    description:
      "Fresh salmon fillet with lemon butter sauce, roasted vegetables, and herb quinoa",
    price: "$32",
    category: "Chef's Favorite",
    image: "https://images.unsplash.com/photo-1603073162475-cbebff32204e",
    alt: "Perfectly grilled salmon fillet with golden crust served with colorful roasted vegetables",
    isSpecial: false,
  },
  {
    id: 3,
    name: "Artisan Margherita Pizza",
    description:
      "Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil",
    price: "$22",
    category: "House Specialty",
    image: "https://images.unsplash.com/photo-1677357861085-2e5b33fdd8f9",
    alt: "Traditional Margherita pizza with melted mozzarella and fresh basil leaves on wooden board",
    isSpecial: false,
  },
  {
    id: 4,
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with molten center, vanilla ice cream, and berry compote",
    price: "$12",
    category: "Signature Dessert",
    image: "https://images.unsplash.com/photo-1649938787091-061b6a31f27c",
    alt: "Decadent chocolate lava cake with flowing molten center and vanilla ice cream scoop",
    isSpecial: true,
  },
];

export default function FeaturedDishes() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-64 bg-muted animate-pulse rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-background"
      aria-labelledby="featured-dishes-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-cta font-semibold mb-4">
            Featured Menu
          </span>
          <h2
            id="featured-dishes-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-foreground mb-4"
          >
            Seasonal Highlights
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Discover our chef's carefully curated selection of signature dishes,
            crafted with the finest seasonal ingredients
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredDishes.map((dish) => (
            <div
              key={dish.id}
              className="group bg-card rounded-lg overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <AppImage
                  src={dish.image}
                  alt={dish.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />

                {dish.isSpecial && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-cta font-semibold">
                    Special
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-accent font-cta font-semibold uppercase tracking-wide">
                    {dish.category}
                  </span>
                  <span className="text-lg font-headline font-bold text-primary">
                    {dish.price}
                  </span>
                </div>
                <h3 className="text-xl font-headline font-semibold text-foreground mb-2 group-hover:text-primary transition-smooth">
                  {dish.name}
                </h3>
                <p className="text-sm text-muted-foreground font-body line-clamp-2 mb-4">
                  {dish.description}
                </p>
                <button className="w-full py-2 bg-primary/10 text-primary rounded-md font-cta font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center justify-center gap-2">
                  <Icon name="PlusIcon" size={16} />
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-md font-cta font-semibold text-lg hover:shadow-warm-lg hover:-translate-y-1 transition-smooth"
          >
            View Full Menu
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
