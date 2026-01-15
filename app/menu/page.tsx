import type { Metadata } from "next";
import Header from "@/src/components/common/Header";
import MenuInteractive from "./components/MenuInteractive";

export const metadata: Metadata = {
  title: "Menu - ShilanuiCafe",
  description:
    "Explore our carefully crafted menu featuring seasonal dishes, dietary options, and chef specials. Filter by preferences, view nutritional information, and discover perfect pairings for an exceptional dining experience.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <MenuInteractive />
    </main>
  );
}
