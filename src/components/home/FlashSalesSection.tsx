import { useRef, useState, type FC } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProductCard } from "../shop/ProductCard";
import { useProducts } from "../../hooks/useProducts";

export const FlashSalesSection: FC = () => {
  // 1. Fetch live products
  const { products, isLoading } = useProducts();
  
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

  // 2. Loading State (Skeleton Carousel)
  if (isLoading) {
    return (
      <section className="mb-20 border-b border-line pb-14 animate-pulse">
        <div className="h-10 bg-gray-200 w-64 mb-10 rounded"></div>
        <div className="flex gap-4 sm:gap-6 mt-10 overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="shrink-0 w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)]">
               <div className="bg-gray-200 h-64 rounded-sm mb-4"></div>
               <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
               <div className="h-4 bg-gray-200 w-1/2"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  const flashProducts = products.filter(p => p.discount).slice(0, 10);

  return (
    <section className="mb-20 border-b border-line pb-14">
      <SectionHeader
        subtitle="Today's"
        title="Flash Sales"
        hasTimer={true}
        hasNavigation={true}
        onPrev={scrollLeft}
        onNext={scrollRight}
        isPrevDisabled={!canScrollLeft}
        isNextDisabled={!canScrollRight}
      />

      <div
        ref={carouselRef}
        onScroll={checkScrollPosition}
        className="flex gap-4 sm:gap-6 mt-10 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 scroll-smooth w-full"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {flashProducts.map((product) => (
          <div
            key={product._id}
            className="snap-start shrink-0 w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)]"
          >
            <ProductCard 
              key={product._id}
              {...product}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="bg-secondary-red cursor-pointer text-text-1 px-10 py-4 rounded font-medium transition-colors hover:bg-red-600">
          View All Products
        </button>
      </div>
    </section>
  );
};