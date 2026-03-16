import { useRef, useState, type FC } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import * as Icons from "lucide-react";
import { useCategories } from "../../hooks/useCategories";
import type { Category } from "../../types/category.types";

export const CategoriesSection: FC = () => {
  const { categories, isLoading, error } = useCategories();

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      const itemWidth = carouselRef.current.firstElementChild.clientWidth;
      const gap = parseFloat(getComputedStyle(carouselRef.current).gap) || 0;
      carouselRef.current.scrollBy({
        left: -(itemWidth + gap),
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      const itemWidth = carouselRef.current.firstElementChild.clientWidth;
      const gap = parseFloat(getComputedStyle(carouselRef.current).gap) || 0;
      carouselRef.current.scrollBy({
        left: itemWidth + gap,
        behavior: "smooth",
      });
    }
  };

  const checkScrollPosition = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  if (isLoading) {
    return (
      <section className="mb-20 border-b border-line pb-14 animate-pulse">
        <div className="h-10 bg-gray-200 w-48 mb-10 rounded"></div>
        <div className="flex gap-4 sm:gap-6 overflow-hidden w-full">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-gray-100 rounded-sm w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/3)] md:w-[calc((100%-4.5rem)/4)] lg:w-[calc((100%-7.5rem)/6)] shrink-0"
            ></div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-20 border-b border-line pb-14 text-center text-secondary-red">
        <p>Error loading categories: {error}</p>
      </section>
    );
  }

  return (
    <section className="mb-20 border-b border-line pb-14">
      <SectionHeader
        subtitle="Categories"
        title="Browse By Category"
        hasNavigation={true}
        onPrev={scrollLeft}
        onNext={scrollRight}
        isPrevDisabled={!canScrollLeft}
        isNextDisabled={!canScrollRight}
      />

      <div
        ref={carouselRef}
        onScroll={checkScrollPosition}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        className="flex gap-4 sm:gap-6 mt-10 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 scroll-smooth w-full"
      >
        {categories.map((category: Category) => {
          const iconName = category.icon || "Box";
          const LucideIcon = (Icons as any)[iconName];

          return (
            <div
              key={category._id}
              className="snap-start shrink-0 aspect-square flex flex-col items-center justify-center border border-line rounded-sm cursor-pointer hover:bg-secondary-red hover:text-text-1 hover:border-secondary-red transition-all group text-primary-dark
        w-[calc((100%-1rem)/2)] 
        sm:w-[calc((100%-3rem)/3)] 
        md:w-[calc((100%-4.5rem)/4)] 
        lg:w-[calc((100%-7.5rem)/6)]
      "
            >
              {LucideIcon ? (
                <LucideIcon className="w-8 h-8 md:w-10 md:h-10 mb-2 sm:mb-4" />
              ) : (
                <Icons.Box className="w-8 h-8 md:w-10 md:h-10 mb-2 sm:mb-4" />
              )}

              <span className="text-sm center md:text-base font-medium">
                {category.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
