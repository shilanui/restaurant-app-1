"use client";

import { useState } from "react";
import AppImage from "@/src/components/ui/AppImage";
import Icon from "@/src/components/ui/AppIcon";

interface MenuItemProps {
  item: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    alt: string;
    category: string;
    dietary: string[];
    allergens: string[];
    calories: number;
    prepTime: string;
    chefSpecial: boolean;
    seasonal: boolean;
    pairing: string;
    ingredients: string[];
  };
  onFavorite: (id: number) => void;
  isFavorite: boolean;
}

const MenuItem = ({ item, onFavorite, isFavorite }: MenuItemProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const dietaryIcons: Record<string, string> = {
    vegetarian: "LeafIcon",
    vegan: "SparklesIcon",
    "gluten-free": "ShieldCheckIcon",
    keto: "FireIcon",
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-muted">
        <AppImage
          src={item.image}
          alt={item.alt}
          className={`w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setImageLoaded(true)}
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {item.chefSpecial && (
            <span className="px-3 py-1 bg-cta text-cta-foreground text-xs font-cta font-semibold rounded-full shadow-lg">
              Chef's Special
            </span>
          )}
          {item.seasonal && (
            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-cta font-semibold rounded-full shadow-lg">
              Seasonal
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => onFavorite(item.id)}
          className="absolute top-4 right-4 w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-smooth"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Icon
            name="HeartIcon"
            size={20}
            variant={isFavorite ? "solid" : "outline"}
            className={isFavorite ? "text-cta" : "text-foreground"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-headline font-semibold text-foreground mb-1 group-hover:text-primary transition-smooth">
              {item.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              {item.dietary.map((diet) => (
                <div
                  key={diet}
                  className="flex items-center gap-1 text-xs text-muted-foreground"
                  title={diet}
                >
                  <Icon
                    name={dietaryIcons[diet] as any}
                    size={14}
                    variant="outline"
                  />
                  <span className="capitalize">{diet}</span>
                </div>
              ))}
            </div>
          </div>
          <span className="text-2xl font-headline font-bold text-primary ml-4">
            ${item.price.toFixed(2)}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Quick Info */}
        <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Icon name="ClockIcon" size={14} variant="outline" />
            <span>{item.prepTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Icon name="FireIcon" size={14} variant="outline" />
            <span>{item.calories} cal</span>
          </div>
        </div>

        {/* Pairing Suggestion */}
        {item.pairing && (
          <div className="bg-accent/10 rounded-md p-3 mb-4">
            <div className="flex items-start gap-2">
              <Icon
                name="SparklesIcon"
                size={16}
                variant="outline"
                className="text-accent mt-0.5"
              />
              <div>
                <p className="text-xs font-cta font-semibold text-accent mb-1">
                  Perfect Pairing
                </p>
                <p className="text-xs text-foreground">{item.pairing}</p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg hover:-translate-y-0.5 transition-smooth"
          >
            {showDetails ? "Hide Details" : "View Details"}
          </button>
          <button
            className="px-4 py-2.5 bg-cta text-cta-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg hover:-translate-y-0.5 transition-smooth"
            aria-label="Share menu item"
          >
            <Icon name="ShareIcon" size={18} variant="outline" />
          </button>
        </div>

        {/* Expanded Details */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-border space-y-4 animate-slide-up">
            {/* Ingredients */}
            <div>
              <h4 className="text-sm font-cta font-semibold text-foreground mb-2">
                Ingredients
              </h4>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            {/* Allergens */}
            {item.allergens.length > 0 && (
              <div>
                <h4 className="text-sm font-cta font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Icon
                    name="ExclamationTriangleIcon"
                    size={16}
                    variant="outline"
                    className="text-warning"
                  />
                  Allergen Information
                </h4>
                <p className="text-xs text-muted-foreground">
                  Contains: {item.allergens.join(", ")}
                </p>
              </div>
            )}

            {/* Nutritional Info */}
            <div>
              <h4 className="text-sm font-cta font-semibold text-foreground mb-2">
                Nutritional Facts
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between p-2 bg-muted rounded">
                  <span className="text-muted-foreground">Calories</span>
                  <span className="font-semibold text-foreground">
                    {item.calories}
                  </span>
                </div>
                <div className="flex justify-between p-2 bg-muted rounded">
                  <span className="text-muted-foreground">Prep Time</span>
                  <span className="font-semibold text-foreground">
                    {item.prepTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
