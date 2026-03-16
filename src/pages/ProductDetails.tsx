import { useState, type FC } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Minus, Plus, Heart, Truck, RefreshCcw, Loader2 } from "lucide-react";
import { ProductCard } from "../components/shop/ProductCard";
import { useProduct, useRelatedProducts } from "../hooks/useProducts";
import type { Product } from "../types/product.types";

export const ProductDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { product, isLoading, error } = useProduct(id);
  const {relatedProducts} = useRelatedProducts(product?.categoryId);
  
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");

  if (isLoading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader2 className="animate-spin text-secondary-red" size={48} />
    </div>
  );

  if (error || !product) return (
    <div className="text-center py-20 text-secondary-red font-medium">
      {error || "Product not found"}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-24">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-12">
        <Link to="/" className="text-primary-dark/50 hover:text-primary-dark transition-colors">Home</Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-24">
        {/* Left: Responsive Image Gallery */}
        <div className="w-full lg:w-3/5 flex flex-col-reverse lg:flex-row gap-6">
          <div className="flex lg:flex-col gap-4 overflow-x-auto">
            {[product.image.large, product.image.small].map((img, idx) => (
              <div key={idx} className="w-24 h-24 lg:w-32 lg:h-32 bg-secondary-light rounded flex items-center justify-center border hover:border-secondary-red transition-all cursor-pointer">
                <img src={img} alt="" className="w-full h-full object-contain p-2" />
              </div>
            ))}
          </div>
          
          <div className="w-full bg-secondary-light rounded flex items-center justify-center min-h-100 p-8">
            <picture>
              <source srcSet={product.image.avif} type="image/avif" />
              <source srcSet={product.image.webp} type="image/webp" />
              <img 
                src={product.image.large} 
                alt={product.name} 
                className="max-w-full max-h-full object-contain mix-blend-multiply" 
              />
            </picture>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="w-full lg:w-2/5 flex flex-col">
          <h1 className="text-3xl font-medium text-primary-dark mb-3 uppercase">{product.name}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex text-[#FFAD33]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-primary-dark/50 text-sm">({product.reviews} Reviews)</span>
            <span className="text-primary-dark/50">|</span>
            <span className="text-[#00FF66] text-sm font-medium">In Stock</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <p className="text-2xl text-primary-dark">${product.price.toFixed(2)}</p>
            {product.oldPrice && (
              <p className="text-xl text-primary-dark/50 line-through">${product.oldPrice.toFixed(2)}</p>
            )}
          </div>

          <p className="text-sm text-primary-dark mb-6 leading-relaxed opacity-80 border-b border-black/20 pb-6">
            {product.description || "No description provided for this item."}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4 mb-10 mt-4">
            <div className="flex items-center border border-black/30 rounded h-12 w-32 overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-full flex items-center justify-center hover:bg-secondary-red hover:text-white transition-all"><Minus size={18} /></button>
              <div className="flex-1 flex items-center justify-center font-medium">{quantity}</div>
              <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-full flex items-center justify-center bg-secondary-red text-white"><Plus size={18} /></button>
            </div>
            <button className="flex-1 bg-secondary-red text-white font-medium h-12 rounded hover:brightness-110 transition-all">Buy Now</button>
            <button className="w-12 h-12 border border-black/30 rounded flex items-center justify-center hover:bg-secondary-red hover:text-white hover:border-secondary-red transition-all"><Heart size={22} /></button>
          </div>

          {/* Logistics Box */}
          <div className="border border-black/30 rounded divide-y divide-black/30">
            <div className="flex gap-4 p-4 items-center">
              <Truck size={32} />
              <div>
                <p className="font-medium text-sm">Free Delivery</p>
                <p className="text-[10px] underline">Enter your postal code for availability</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 items-center">
              <RefreshCcw size={32} />
              <div>
                <p className="font-medium text-sm">Return Delivery</p>
                <p className="text-[10px]">Free 30 Days Delivery Returns.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-5 h-10 bg-secondary-red rounded-sm" />
            <h2 className="text-secondary-red font-semibold text-lg">Related Items</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((item:Product) => (
              <ProductCard key={item._id} {...item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};