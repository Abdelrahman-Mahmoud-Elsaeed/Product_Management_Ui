import React, { useState, useEffect } from 'react';
import { HeartIcon, EyeOpenIcon, StarFilledIcon, StarIcon } from '@radix-ui/react-icons';
import { useNavigate } from 'react-router-dom';

// Match this with the DB schema we created
interface ProductImage {
  large?: string;
  medium?: string;
  small?: string;
  low?: string;
  webp?: string;
  avif?: string;
  placeholder?: string;
}

interface ProductCardProps {
  _id: string; 
  name: string;
  price: number;
  oldPrice?: number;
  rating?: number;
  reviews?: number;
  discount?: string;
  isNew?: boolean;
  image?: ProductImage | string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  _id, 
  name, 
  price, 
  oldPrice, 
  rating = 0, 
  reviews = 0, 
  discount, 
  isNew, 
  image
}) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const navigate = useNavigate();
  const displayImage = typeof image === 'string' ? image : (image?.medium || image?.large || '/placeholder.jpg');
const placeholderImage = typeof image === "string"
  ? image
  : (image?.placeholder || image?.low || image?.small || '/placeholder.jpg');

  useEffect(() => {
    const currentWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const isSaved = currentWishlist.some((item: any) => item._id === _id);
    setIsInWishlist(isSaved);
  }, [_id]);
  
  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = currentCart.findIndex((item: any) => item._id === _id);

    if (existingItemIndex >= 0) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({ _id, name, price, image: placeholderImage, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(currentCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleToggleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation(); 
    
    let currentWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const existingItemIndex = currentWishlist.findIndex((item: any) => item._id === _id);

    if (existingItemIndex >= 0) {
      currentWishlist.splice(existingItemIndex, 1);
      setIsInWishlist(false);
    } else {
      currentWishlist.push({ _id, name, price, image: placeholderImage });
      setIsInWishlist(true);
    }

    localStorage.setItem('wishlist', JSON.stringify(currentWishlist));
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  return (
    <div className="flex flex-col group cursor-pointer w-full"   onClick={() => navigate(`/product/${_id}`)}>
      <div className="relative bg-bg-input rounded-sm flex items-center justify-center h-64 p-8 mb-4 overflow-hidden">
        {discount && (
          <span className="absolute top-3 left-3 z-10 bg-secondary-red text-text-1 text-xs px-3 py-1 rounded">
            {discount}
          </span>
        )}
        {isNew && (
          <span className="absolute top-3 left-3 z-10 bg-btn-1 text-text-1 text-xs px-3 py-1 rounded">
            NEW
          </span>
        )}
        
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button 
            onClick={handleToggleWishlist}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isInWishlist 
                ? 'bg-secondary-red text-text-1'
                : 'bg-bg-main text-primary-dark hover:bg-secondary-red hover:text-text-1' 
            }`}
          >
            <HeartIcon className="w-5 h-5" />
          </button>
          
          <button className="bg-bg-main text-primary-dark w-8 h-8 rounded-full flex items-center justify-center hover:bg-secondary-red hover:text-text-1 transition-colors">
            <EyeOpenIcon className="w-5 h-5" />
          </button>
        </div>

        <img 
          src={displayImage} 
          alt={name} 
          className="max-h-full object-contain group-hover:scale-110 transition-transform duration-300" 
        />
        
        <button 
          onClick={handleAddToCart}
          className={`absolute cursor-pointer bottom-0 left-0 w-full text-text-1 py-2 rounded-b-sm font-medium z-10 transition-all duration-300 ${
            isAdded 
              ? 'bg-green-600 opacity-100' 
              : 'bg-black opacity-0 group-hover:opacity-100'
          }`}
        >
          {isAdded ? 'Added!' : 'Add To Cart'}
        </button>
      </div>

      <h3 className="text-primary-dark font-medium mb-1 truncate">{name}</h3>
      <div className="flex items-center gap-3 mb-1">
        <span className="text-secondary-red font-medium">${price}</span>
        {oldPrice && <span className="text-text-2 line-through">${oldPrice}</span>}
      </div>
      
      <div className="flex items-center gap-2">
        <div className="flex text-[#FFAD33]">
          {[...Array(5)].map((_, i) => (
            i < rating ? <StarFilledIcon key={i} className="w-4 h-4" /> : <StarIcon key={i} className="w-4 h-4" />
          ))}
        </div>
        <span className="text-text-2 text-sm font-medium">({reviews})</span>
      </div>
    </div>
  );
};