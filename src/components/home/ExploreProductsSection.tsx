import type { FC } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProductCard } from "../shop/ProductCard";
import { useProducts } from "../../hooks/useProducts"; // Adjust path if needed

export const ExploreProductsSection: FC = () => {
  // 1. Fetch live data from the API
  const { products, isLoading, error } = useProducts();

  // 2. Handle Loading State
  if (isLoading) {
    return (
      <section className="mb-24 animate-pulse">
        <div className="h-10 bg-gray-200 w-48 mb-10 rounded"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-10">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col gap-2 w-full">
              <div className="bg-gray-200 h-64 rounded-sm w-full"></div>
              <div className="h-6 bg-gray-200 w-3/4 rounded mt-2"></div>
              <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 3. Handle Error State
  if (error) {
    return (
      <section className="mb-24 text-center text-secondary-red">
        <p>Failed to load products: {error}</p>
      </section>
    );
  }

  // 4. Slice the array to only show the first 8 products for this section
  const displayedProducts = products.slice(0, 8);

  return (
    <section className="mb-24">
      <SectionHeader
        subtitle="Our Products"
        title="Explore Our Products"
        hasNavigation={true}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-10">
        {displayedProducts.map((product) => (
          <ProductCard 
            key={product._id} 
            {...product}
          />
        ))}
      </div>

      <div className="flex justify-center mt-14">
        {/* We can eventually wrap this in a <Link to="/products"> */}
        <button className="bg-secondary-red cursor-pointer text-text-1 px-10 py-4 rounded font-medium transition-colors hover:bg-red-600">
          View All Products
        </button>
      </div>
    </section>
  );
};