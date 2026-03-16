import React from "react";

import { HeroSection } from "../components/home/HeroSection";
import { FlashSalesSection } from "../components/home/FlashSalesSection";
import { CategoriesSection } from "../components/home/CategoriesSection";
import { BestSellingSection } from "../components/home/BestSellingSection";
import { PromoBannerSection } from "../components/home/PromoBannerSection";
import { ExploreProductsSection } from "../components/home/ExploreProductsSection";
import { NewArrivalsSection } from "../components/home/NewArrivalsSection";

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-main font-sans">
      <main className="container mx-auto max-w-7xl px-4">
        <HeroSection />
        <FlashSalesSection />
        <CategoriesSection />
        <BestSellingSection />
        <PromoBannerSection />
        <ExploreProductsSection />
        <NewArrivalsSection />
      </main>
    </div>
  );
};
