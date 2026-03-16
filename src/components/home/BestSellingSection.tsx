import type { FC } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProductCard } from "../shop/ProductCard";
import { useProducts } from "../../hooks/useProducts";




export const BestSellingSection: FC = () => {
  const { products} = useProducts();
  return (
    <section className="mb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <SectionHeader subtitle="This Month" title="Best Selling Products" />
        <button className="bg-secondary-red cursor-pointer text-text-1 px-8 py-3 sm:py-4 rounded font-medium transition-colors w-max">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product._id} {...product} />
        ))}
      </div>
    </section>
  );
};
