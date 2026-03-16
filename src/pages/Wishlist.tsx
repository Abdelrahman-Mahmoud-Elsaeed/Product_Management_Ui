import { useState, useEffect, type FC } from 'react';
import { TrashIcon, EyeOpenIcon } from '@radix-ui/react-icons';
import { StarFilledIcon, StarIcon } from '@radix-ui/react-icons';

// Interface matching our standard product data
interface Product {
  id: string | number;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  isNew?: boolean;
  image: string;
  rating?: number;
  reviews?: number;
}

export const Wishlist: FC = () => {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

  // Load wishlist from localStorage
  const loadWishlist = () => {
    const saved = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlistItems(saved);
  };

  useEffect(() => {
    loadWishlist();
    window.addEventListener('wishlistUpdated', loadWishlist);
    return () => window.removeEventListener('wishlistUpdated', loadWishlist);
  }, []);

  // Remove single item from wishlist
  const handleRemove = (id: string | number) => {
    const updatedWishlist = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  // Add single item to cart
  const handleAddToCart = (item: Product) => {
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = currentCart.findIndex((cartItem: any) => cartItem.id === item.id);

    if (existingItemIndex >= 0) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(currentCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Move entire wishlist to cart
  const handleMoveAllToBag = () => {
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    wishlistItems.forEach((wishlistItem) => {
      const existingItemIndex = currentCart.findIndex((cartItem: any) => cartItem.id === wishlistItem.id);
      if (existingItemIndex >= 0) {
        currentCart[existingItemIndex].quantity += 1;
      } else {
        currentCart.push({ ...wishlistItem, quantity: 1 });
      }
    });

    localStorage.setItem('cart', JSON.stringify(currentCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Optional: Clear wishlist after moving
    // setWishlistItems([]);
    // localStorage.setItem('wishlist', JSON.stringify([]));
    // window.dispatchEvent(new Event('wishlistUpdated'));
  };

  // Dummy data for the "Just For You" section to match the design file
  const justForYouItems: Product[] = [
    { id: 'j1', title: 'ASUS FHD Gaming Laptop', price: 960, oldPrice: 1160, discount: '-35%', rating: 5, reviews: 65, image: 'https://via.placeholder.com/150' },
    { id: 'j2', title: 'IPS LCD Gaming Monitor', price: 1160, rating: 5, reviews: 65, image: 'https://via.placeholder.com/150' },
    { id: 'j3', title: 'HAVIT HV-G92 Gamepad', price: 560, isNew: true, rating: 5, reviews: 65, image: 'https://via.placeholder.com/150' },
    { id: 'j4', title: 'AK-900 Wired Keyboard', price: 200, rating: 5, reviews: 65, image: 'https://via.placeholder.com/150' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      
      {/* --- WISHLIST SECTION --- */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-xl font-medium text-primary-dark">Wishlist ({wishlistItems.length})</h2>
        <button 
          onClick={handleMoveAllToBag}
          className="border border-primary-dark/50 py-3 px-10 rounded font-medium text-primary-dark hover:bg-gray-50 transition-colors"
        >
          Move All To Bag
        </button>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 text-primary-dark/60">
          Your wishlist is currently empty.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {wishlistItems.map((item) => (
            <div key={item.id} className="flex flex-col w-full group">
              {/* Image Container */}
              <div className="relative bg-bg-input rounded-sm flex flex-col items-center justify-center h-62.5 mb-4 overflow-hidden">
                {item.discount && (
                  <span className="absolute top-3 left-3 z-10 bg-secondary-red text-white text-xs px-3 py-1 rounded">
                    {item.discount}
                  </span>
                )}
                
                <button 
                  onClick={() => handleRemove(item.id)}
                  className="absolute top-3 right-3 z-10 bg-white w-8 h-8 rounded-full flex items-center justify-center text-primary-dark hover:text-secondary-red transition-colors shadow-sm"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>

                <img src={item.image} alt={item.title} className="max-h-35 object-contain mix-blend-multiply" />
                
                {/* Always-visible Add To Cart button for Wishlist UI */}
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="absolute bottom-0 left-0 w-full bg-black text-white py-2.5 flex items-center justify-center gap-2 font-medium hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  Add To Cart
                </button>
              </div>

              {/* Product Info */}
              <h3 className="text-primary-dark font-medium mb-1 truncate">{item.title}</h3>
              <div className="flex items-center gap-3">
                <span className="text-secondary-red font-medium">${item.price}</span>
                {item.oldPrice && <span className="text-primary-dark/50 line-through">${item.oldPrice}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- JUST FOR YOU SECTION --- */}
      <div className="flex items-center justify-between mb-10 mt-10">
        <div className="flex items-center gap-4">
          <div className="w-5 h-10 bg-secondary-red rounded-sm"></div>
          <h2 className="text-xl font-medium text-primary-dark">Just For You</h2>
        </div>
        <button className="border border-primary-dark/50 py-3 px-10 rounded font-medium text-primary-dark hover:bg-gray-50 transition-colors">
          See All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {justForYouItems.map((item) => (
          <div key={item.id} className="flex flex-col w-full group">
            {/* Image Container */}
            <div className="relative bg-bg-input rounded-sm flex flex-col items-center justify-center h-62.5 mb-4 overflow-hidden">
              {item.discount && (
                <span className="absolute top-3 left-3 z-10 bg-secondary-red text-white text-xs px-3 py-1 rounded">
                  {item.discount}
                </span>
              )}
              {item.isNew && (
                <span className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs px-3 py-1 rounded">
                  NEW
                </span>
              )}
              
              <button className="absolute top-3 right-3 z-10 bg-white w-8 h-8 rounded-full flex items-center justify-center text-primary-dark hover:text-secondary-red transition-colors shadow-sm">
                <EyeOpenIcon className="w-4 h-4" />
              </button>

              <img src={item.image} alt={item.title} className="max-h-35 object-contain mix-blend-multiply" />
              
              <button 
                onClick={() => handleAddToCart(item)}
                className="absolute bottom-0 left-0 w-full bg-black text-white py-2.5 flex items-center justify-center gap-2 font-medium hover:bg-gray-800 transition-colors"
              >
                <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                Add To Cart
              </button>
            </div>

            {/* Product Info */}
            <h3 className="text-primary-dark font-medium mb-1 truncate">{item.title}</h3>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-secondary-red font-medium">${item.price}</span>
              {item.oldPrice && <span className="text-primary-dark/50 line-through">${item.oldPrice}</span>}
            </div>
            {/* Ratings */}
            {item.rating && (
              <div className="flex items-center gap-2">
                <div className="flex text-[#FFAD33]">
                  {[...Array(5)].map((_, i) => (
                    i < item.rating! ? <StarFilledIcon key={i} className="w-4 h-4" /> : <StarIcon key={i} className="w-4 h-4" />
                  ))}
                </div>
                <span className="text-primary-dark/50 text-sm font-medium">({item.reviews})</span>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};