"use client";

import { useState } from "react";
import Icon from "@/src/components/ui/AppIcon";

interface MenuFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  dietary: string[];
  category: string;
  priceRange: [number, number];
  searchQuery: string;
}

const MenuFilters = ({ onFilterChange }: MenuFiltersProps) => {
  const [filters, setFilters] = useState<FilterState>({
    dietary: [],
    category: "all",
    priceRange: [0, 50],
    searchQuery: "",
  });

  const [showFilters, setShowFilters] = useState(false);

  const dietaryOptions = [
    { id: "vegetarian", label: "Vegetarian", icon: "LeafIcon" },
    { id: "vegan", label: "Vegan", icon: "SparklesIcon" },
    { id: "gluten-free", label: "Gluten-Free", icon: "ShieldCheckIcon" },
    { id: "keto", label: "Keto", icon: "FireIcon" },
  ];

  const categories = [
    { id: "all", label: "All Items" },
    { id: "appetizers", label: "Appetizers" },
    { id: "mains", label: "Main Courses" },
    { id: "desserts", label: "Desserts" },
    { id: "beverages", label: "Beverages" },
  ];

  const handleDietaryToggle = (dietaryId: string) => {
    const newDietary = filters.dietary.includes(dietaryId)
      ? filters.dietary.filter((d) => d !== dietaryId)
      : [...filters.dietary, dietaryId];

    const newFilters = { ...filters, dietary: newDietary };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCategoryChange = (categoryId: string) => {
    const newFilters = { ...filters, category: categoryId };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearchChange = (query: string) => {
    const newFilters = { ...filters, searchQuery: query };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (value: number) => {
    const newFilters = {
      ...filters,
      priceRange: [0, value] as [number, number],
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      dietary: [],
      category: "all",
      priceRange: [0, 50],
      searchQuery: "",
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="bg-card rounded-lg shadow-warm p-4 md:p-6 mb-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Icon
          name="MagnifyingGlassIcon"
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          variant="outline"
        />
        <input
          type="text"
          placeholder="Search menu items..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
        />
      </div>

      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden w-full flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground rounded-md mb-4"
      >
        <span className="font-cta font-semibold">Filters</span>
        <Icon
          name={showFilters ? "ChevronUpIcon" : "ChevronDownIcon"}
          size={20}
          variant="solid"
        />
      </button>

      {/* Filters Content */}
      <div className={`${showFilters ? "block" : "hidden"} md:block space-y-6`}>
        {/* Category Tabs */}
        <div>
          <h3 className="text-sm font-cta font-semibold text-foreground mb-3">
            Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-md font-body text-sm transition-smooth ${
                  filters.category === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dietary Preferences */}
        <div>
          <h3 className="text-sm font-cta font-semibold text-foreground mb-3">
            Dietary Preferences
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {dietaryOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleDietaryToggle(option.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-md border transition-smooth ${
                  filters.dietary.includes(option.id)
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-background border-border hover:border-primary"
                }`}
              >
                <Icon name={option.icon as any} size={18} variant="outline" />
                <span className="text-sm font-body">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-cta font-semibold text-foreground">
              Price Range
            </h3>
            <span className="text-sm text-muted-foreground">
              Up to ${filters.priceRange[1]}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={filters.priceRange[1]}
            onChange={(e) => handlePriceChange(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>$0</span>
            <span>$50</span>
          </div>
        </div>

        {/* Clear Filters */}
        {(filters.dietary.length > 0 ||
          filters.category !== "all" ||
          filters.searchQuery ||
          filters.priceRange[1] < 50) && (
          <button
            onClick={clearFilters}
            className="w-full px-4 py-2 bg-destructive/10 text-destructive rounded-md font-body text-sm hover:bg-destructive/20 transition-smooth"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default MenuFilters;
