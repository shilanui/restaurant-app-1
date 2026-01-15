"use client";

import { useState, useEffect } from "react";
import MenuFilters from "./MenuFilters";
import MenuItem from "./MenuItem";
import Icon from "@/src/components/ui/AppIcon";

interface FilterState {
  dietary: string[];
  category: string;
  priceRange: [number, number];
  searchQuery: string;
}

interface MenuItemData {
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
}

const MenuInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    dietary: [],
    category: "all",
    priceRange: [0, 50],
    searchQuery: "",
  });
  const [favorites, setFavorites] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<"name" | "price" | "popular">("popular");

  useEffect(() => {
    setIsHydrated(true);
    const savedFavorites = localStorage.getItem("cafevista_favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const menuItems: MenuItemData[] = [
    {
      id: 1,
      name: "Truffle Mushroom Risotto",
      description:
        "Creamy Arborio rice with wild mushrooms, aged parmesan, and black truffle oil. A luxurious vegetarian masterpiece that celebrates earthy flavors.",
      price: 28.0,
      image: "https://images.unsplash.com/photo-1692348023709-47ff577f7277",
      alt: "Creamy mushroom risotto garnished with fresh herbs and truffle shavings in white ceramic bowl",
      category: "mains",
      dietary: ["vegetarian", "gluten-free"],
      allergens: ["dairy"],
      calories: 520,
      prepTime: "25 mins",
      chefSpecial: true,
      seasonal: false,
      pairing: "Pair with our 2019 Pinot Noir for an elevated experience",
      ingredients: [
        "Arborio Rice",
        "Wild Mushrooms",
        "Parmesan",
        "Truffle Oil",
        "Vegetable Stock",
        "White Wine",
        "Butter",
        "Shallots",
      ],
    },
    {
      id: 2,
      name: "Grilled Atlantic Salmon",
      description:
        "Fresh Atlantic salmon fillet with lemon herb butter, served with roasted vegetables and quinoa pilaf. Sustainably sourced and perfectly grilled.",
      price: 32.0,
      image: "https://images.unsplash.com/photo-1621362641986-999b4eb0f5ca",
      alt: "Perfectly grilled salmon fillet with golden-brown crust on bed of colorful roasted vegetables",
      category: "mains",
      dietary: ["gluten-free", "keto"],
      allergens: ["fish"],
      calories: 480,
      prepTime: "20 mins",
      chefSpecial: false,
      seasonal: true,
      pairing: "Complements beautifully with our Chardonnay selection",
      ingredients: [
        "Atlantic Salmon",
        "Lemon",
        "Herbs",
        "Butter",
        "Quinoa",
        "Bell Peppers",
        "Zucchini",
        "Asparagus",
      ],
    },
    {
      id: 3,
      name: "Mediterranean Mezze Platter",
      description:
        "An abundant selection of hummus, baba ganoush, falafel, dolmas, olives, and warm pita bread. Perfect for sharing and exploring flavors.",
      price: 24.0,
      image: "https://images.unsplash.com/photo-1577576156366-14e9d9454511",
      alt: "Colorful Mediterranean appetizer platter with various dips, olives, and fresh vegetables arranged artistically",
      category: "appetizers",
      dietary: ["vegan", "vegetarian"],
      allergens: ["sesame", "gluten"],
      calories: 420,
      prepTime: "15 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Enjoy with our house-made mint lemonade",
      ingredients: [
        "Chickpeas",
        "Tahini",
        "Eggplant",
        "Grape Leaves",
        "Olives",
        "Pita Bread",
        "Olive Oil",
        "Garlic",
      ],
    },
    {
      id: 4,
      name: "Wagyu Beef Burger",
      description:
        "Premium Wagyu beef patty with aged cheddar, caramelized onions, truffle aioli, and arugula on a brioche bun. Served with hand-cut fries.",
      price: 26.0,
      image: "https://images.unsplash.com/photo-1721304856151-5dce7a4aa714",
      alt: "Gourmet burger with thick beef patty, melted cheese, and fresh toppings on toasted brioche bun",
      category: "mains",
      dietary: [],
      allergens: ["gluten", "dairy", "eggs"],
      calories: 780,
      prepTime: "18 mins",
      chefSpecial: true,
      seasonal: false,
      pairing: "Best enjoyed with our craft IPA or Cabernet Sauvignon",
      ingredients: [
        "Wagyu Beef",
        "Cheddar Cheese",
        "Brioche Bun",
        "Arugula",
        "Caramelized Onions",
        "Truffle Aioli",
        "Tomato",
        "Pickles",
      ],
    },
    {
      id: 5,
      name: "Thai Green Curry Bowl",
      description:
        "Aromatic coconut curry with vegetables, tofu, and jasmine rice. A vegan delight bursting with authentic Thai flavors and fresh herbs.",
      price: 22.0,
      image: "https://images.unsplash.com/photo-1650581062864-0b3c2f884dc8",
      alt: "Vibrant green curry in white bowl with colorful vegetables and fresh basil garnish",
      category: "mains",
      dietary: ["vegan", "vegetarian", "gluten-free"],
      allergens: [],
      calories: 380,
      prepTime: "22 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Pairs wonderfully with our Thai iced tea",
      ingredients: [
        "Coconut Milk",
        "Green Curry Paste",
        "Tofu",
        "Bell Peppers",
        "Bamboo Shoots",
        "Thai Basil",
        "Jasmine Rice",
        "Lime",
      ],
    },
    {
      id: 6,
      name: "Chocolate Lava Cake",
      description:
        "Decadent dark chocolate cake with a molten center, served warm with vanilla bean ice cream and fresh berries. Pure indulgence.",
      price: 12.0,
      image: "https://images.unsplash.com/photo-1457823622778-ccdb4b7aa62d",
      alt: "Rich chocolate lava cake with molten center flowing out, topped with vanilla ice cream and berries",
      category: "desserts",
      dietary: ["vegetarian"],
      allergens: ["gluten", "dairy", "eggs"],
      calories: 520,
      prepTime: "12 mins",
      chefSpecial: true,
      seasonal: false,
      pairing: "Divine with our espresso or dessert wine",
      ingredients: [
        "Dark Chocolate",
        "Butter",
        "Eggs",
        "Sugar",
        "Flour",
        "Vanilla Ice Cream",
        "Fresh Berries",
        "Cocoa Powder",
      ],
    },
    {
      id: 7,
      name: "Caesar Salad",
      description:
        "Crisp romaine lettuce with house-made Caesar dressing, parmesan crisps, and garlic croutons. Classic preparation with premium ingredients.",
      price: 14.0,
      image: "https://images.unsplash.com/photo-1598148147935-05b3518efe32",
      alt: "Fresh Caesar salad with crispy romaine lettuce, parmesan shavings, and golden croutons",
      category: "appetizers",
      dietary: ["vegetarian"],
      allergens: ["gluten", "dairy", "eggs", "fish"],
      calories: 280,
      prepTime: "10 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Light and refreshing with our house white wine",
      ingredients: [
        "Romaine Lettuce",
        "Parmesan",
        "Croutons",
        "Caesar Dressing",
        "Anchovies",
        "Garlic",
        "Lemon",
        "Black Pepper",
      ],
    },
    {
      id: 8,
      name: "Artisan Coffee",
      description:
        "Single-origin Ethiopian coffee, expertly roasted and brewed to perfection. Notes of blueberry and chocolate with a smooth finish.",
      price: 5.0,
      image: "https://images.unsplash.com/photo-1634709170162-23a76022e9c9",
      alt: "Steaming cup of artisan coffee with latte art in white ceramic cup on wooden table",
      category: "beverages",
      dietary: ["vegan", "vegetarian", "gluten-free", "keto"],
      allergens: [],
      calories: 5,
      prepTime: "5 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Perfect companion to any of our desserts",
      ingredients: ["Ethiopian Coffee Beans", "Filtered Water"],
    },
    {
      id: 9,
      name: "Lobster Bisque",
      description:
        "Rich and creamy lobster soup with cognac, finished with fresh cream and herbs. A luxurious start to your dining experience.",
      price: 18.0,
      image: "https://images.unsplash.com/photo-1712407881629-a8ca82a3c64f",
      alt: "Creamy orange lobster bisque in elegant white bowl garnished with fresh herbs and lobster meat",
      category: "appetizers",
      dietary: ["gluten-free"],
      allergens: ["shellfish", "dairy"],
      calories: 320,
      prepTime: "15 mins",
      chefSpecial: true,
      seasonal: true,
      pairing: "Exceptional with our French Chablis",
      ingredients: [
        "Lobster",
        "Heavy Cream",
        "Cognac",
        "Tomato Paste",
        "Fish Stock",
        "Butter",
        "Shallots",
        "Thyme",
      ],
    },
    {
      id: 10,
      name: "Vegan Buddha Bowl",
      description:
        "Nourishing bowl with quinoa, roasted chickpeas, avocado, kale, sweet potato, and tahini dressing. Wholesome and satisfying plant-based meal.",
      price: 20.0,
      image: "https://images.unsplash.com/photo-1568588849986-44e45a5bb5f2",
      alt: "Colorful Buddha bowl with arranged sections of quinoa, roasted vegetables, and creamy tahini dressing",
      category: "mains",
      dietary: ["vegan", "vegetarian", "gluten-free"],
      allergens: ["sesame"],
      calories: 450,
      prepTime: "20 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Refreshing with our cold-pressed green juice",
      ingredients: [
        "Quinoa",
        "Chickpeas",
        "Avocado",
        "Kale",
        "Sweet Potato",
        "Tahini",
        "Lemon",
        "Olive Oil",
      ],
    },
    {
      id: 11,
      name: "Tiramisu",
      description:
        "Classic Italian dessert with espresso-soaked ladyfingers, mascarpone cream, and cocoa powder. Made fresh daily using traditional recipe.",
      price: 11.0,
      image: "https://images.unsplash.com/photo-1723597784457-4c4b304e6830",
      alt: "Layered tiramisu dessert with cocoa powder dusting and coffee-soaked ladyfingers visible in glass",
      category: "desserts",
      dietary: ["vegetarian"],
      allergens: ["gluten", "dairy", "eggs"],
      calories: 420,
      prepTime: "10 mins",
      chefSpecial: false,
      seasonal: false,
      pairing: "Perfect finale with our espresso or cappuccino",
      ingredients: [
        "Ladyfingers",
        "Mascarpone",
        "Espresso",
        "Eggs",
        "Sugar",
        "Cocoa Powder",
        "Marsala Wine",
        "Vanilla",
      ],
    },
    {
      id: 12,
      name: "Fresh Fruit Smoothie",
      description:
        "Blend of seasonal fruits, Greek yogurt, and honey. Refreshing and nutritious beverage packed with vitamins and natural sweetness.",
      price: 8.0,
      image: "https://images.unsplash.com/photo-1687369470142-115cbfd43b82",
      alt: "Vibrant pink smoothie in tall glass with fresh berries and mint garnish on top",
      category: "beverages",
      dietary: ["vegetarian", "gluten-free"],
      allergens: ["dairy"],
      calories: 220,
      prepTime: "5 mins",
      chefSpecial: false,
      seasonal: true,
      pairing: "Great with our breakfast items or as a healthy snack",
      ingredients: [
        "Mixed Berries",
        "Banana",
        "Greek Yogurt",
        "Honey",
        "Orange Juice",
        "Ice",
      ],
    },
  ];

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleFavorite = (id: number) => {
    if (!isHydrated) return;

    const newFavorites = favorites.includes(id)
      ? favorites.filter((fav) => fav !== id)
      : [...favorites, id];

    setFavorites(newFavorites);
    localStorage.setItem(
      "shilanui_cafe_favorites",
      JSON.stringify(newFavorites)
    );
  };

  const filteredItems = menuItems.filter((item) => {
    // Category filter
    if (filters.category !== "all" && item.category !== filters.category) {
      return false;
    }

    // Dietary filter
    if (filters.dietary.length > 0) {
      const hasAllDietary = filters.dietary.every((diet) =>
        item.dietary.includes(diet)
      );
      if (!hasAllDietary) return false;
    }

    // Price filter
    if (item.price > filters.priceRange[1]) {
      return false;
    }

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesName = item.name.toLowerCase().includes(query);
      const matchesDescription = item.description.toLowerCase().includes(query);
      const matchesIngredients = item.ingredients.some((ing) =>
        ing.toLowerCase().includes(query)
      );
      if (!matchesName && !matchesDescription && !matchesIngredients) {
        return false;
      }
    }

    return true;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "price":
        return a.price - b.price;
      case "popular":
        return (b.chefSpecial ? 1 : 0) - (a.chefSpecial ? 1 : 0);
      default:
        return 0;
    }
  });

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-muted rounded w-1/3"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-foreground mb-4">
            Our Menu
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully crafted dishes, made with the finest
            ingredients and passion for culinary excellence
          </p>
        </div>

        {/* Filters */}
        <MenuFilters onFilterChange={handleFilterChange} />

        {/* Sort & Results */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <p className="text-sm text-muted-foreground">
            Showing {sortedItems.length} of {menuItems.length} items
          </p>
          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="text-sm font-cta font-semibold text-foreground"
            >
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "name" | "price" | "popular")
              }
              className="px-4 py-2 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="popular">Most Popular</option>
              <option value="name">Name (A-Z)</option>
              <option value="price">Price (Low to High)</option>
            </select>
          </div>
        </div>

        {/* Menu Grid */}
        {sortedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                onFavorite={handleFavorite}
                isFavorite={favorites.includes(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <Icon
                name="MagnifyingGlassIcon"
                size={48}
                variant="outline"
                className="text-muted-foreground"
              />
            </div>
            <h3 className="text-xl font-headline font-semibold text-foreground mb-2">
              No items found
            </h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() =>
                handleFilterChange({
                  dietary: [],
                  category: "all",
                  priceRange: [0, 50],
                  searchQuery: "",
                })
              }
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg transition-smooth"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Print Menu CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg hover:-translate-y-0.5 transition-smooth"
          >
            <Icon name="PrinterIcon" size={20} variant="outline" />
            Print Full Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuInteractive;
