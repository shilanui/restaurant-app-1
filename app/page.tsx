import type { Metadata } from "next";
import Header from "@/src/components/common/Header";
import HomepageInteractive from "./homepage/components/HomepageInteractive";

export const metadata: Metadata = {
  title: "ShilanuiCafe - Where Every Meal Tells a Story",
  description:
    "Experience culinary artistry in a warm, welcoming atmosphere. Fresh ingredients, timeless recipes, and unforgettable moments at your neighborhood destination for extraordinary dining.",
};

export default function Homepage() {
  return (
    <>
      <Header />
      <HomepageInteractive />
    </>
  );
}
