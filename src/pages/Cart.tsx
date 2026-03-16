import { useState, useEffect, type FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpIcon, ArrowDownIcon, Cross1Icon } from '@radix-ui/react-icons';

// Define the shape of our cart items based on what we save in localStorage
interface CartItem {
  id: string | number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export const Cart: FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  }, []);

  const saveAndSyncCart = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cartUpdated')); // Updates the Nav badge
  };

  const handleRemoveItem = (id: string | number) => {
    const newCart = cartItems.filter(item => item.id !== id);
    saveAndSyncCart(newCart);
  };

  const handleQuantityChange = (id: string | number, newQuantity: number) => {
    if (newQuantity < 1) return; // Prevent 0 or negative quantities
    
    const newCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    saveAndSyncCart(newCart);
  };

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-12">
        <Link to="/" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
          Home
        </Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">Cart</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-medium text-primary-dark mb-4">Your cart is empty</h2>
          <Link to="/" className="inline-block border border-primary-dark/30 py-4 px-12 rounded font-medium hover:bg-gray-50 transition-colors">
            Return To Shop
          </Link>
        </div>
      ) : (
        <>
          <div className="w-full overflow-x-auto mb-6">
            <div className="min-w-175">
              
              <div className="grid grid-cols-4 items-center py-6 px-10 bg-white rounded shadow-[0_1px_13px_rgba(0,0,0,0.05)] mb-10 text-primary-dark font-medium">
                <div className="justify-self-start">Product</div>
                <div className="justify-self-center">Price</div>
                <div className="justify-self-center">Quantity</div>
                <div className="justify-self-end">Subtotal</div>
              </div>

              <div className="flex flex-col gap-10">
                {cartItems.map((item) => (
                  <div key={item.id} className="grid grid-cols-4 items-center py-6 px-10 bg-white rounded shadow-[0_1px_13px_rgba(0,0,0,0.05)] relative group">
                    
                    <div className="justify-self-start flex items-center gap-5">
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        <button 
                          onClick={() => handleRemoveItem(item.id)}
                          className="absolute -top-2 -left-2 bg-secondary-red text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
                        >
                          <Cross1Icon className="w-3 h-3" />
                        </button>
                        <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" />
                      </div>
                      <span className="text-primary-dark font-medium truncate max-w-37.5">{item.title}</span>
                    </div>

                    <div className="justify-self-center text-primary-dark">
                      ${item.price}
                    </div>

                    <div className="justify-self-center">
                      <div className="flex items-center justify-between w-18 border border-primary-dark/30 rounded px-2 py-1.5">
                        <span className="text-primary-dark font-medium select-none">
                          {String(item.quantity).padStart(2, '0')}
                        </span>
                        <div className="flex flex-col">
                          <button 
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="text-primary-dark hover:text-secondary-red transition-colors"
                          >
                            <ArrowUpIcon className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="text-primary-dark hover:text-secondary-red transition-colors"
                          >
                            <ArrowDownIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="justify-self-end text-primary-dark font-medium">
                      ${item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-20">
            <Link to="/" className="border border-primary-dark/30 py-4 px-12 rounded font-medium hover:bg-gray-50 transition-colors text-primary-dark">
              Return To Shop
            </Link>
            <button className="border border-primary-dark/30 py-4 px-12 rounded font-medium hover:bg-gray-50 transition-colors text-primary-dark">
              Update Cart
            </button>
          </div>

          {/* Bottom Section: Coupon and Totals */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
            
            {/* Coupon Area */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <input 
                type="text" 
                placeholder="Coupon Code" 
                className="w-full sm:w-75 border border-primary-dark/30 rounded py-4 px-6 outline-none focus:border-primary-dark transition-colors text-primary-dark placeholder:text-primary-dark/50"
              />
              <button className="w-full sm:w-auto bg-secondary-red text-white py-4 px-12 rounded font-medium hover:bg-red-600 transition-colors shrink-0">
                Apply Coupon
              </button>
            </div>

            <div className="w-full lg:w-117.5 border border-primary-dark py-8 px-6 rounded">
              <h3 className="text-xl font-medium text-primary-dark mb-6">Cart Total</h3>
              
              <div className="flex items-center justify-between border-b border-primary-dark/20 pb-4 mb-4">
                <span className="text-primary-dark">Subtotal:</span>
                <span className="text-primary-dark font-medium">${subtotal}</span>
              </div>
              
              <div className="flex items-center justify-between border-b border-primary-dark/20 pb-4 mb-4">
                <span className="text-primary-dark">Shipping:</span>
                <span className="text-primary-dark font-medium">Free</span>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <span className="text-primary-dark">Total:</span>
                <span className="text-primary-dark font-medium">${total}</span>
              </div>

              <div className="flex justify-center">
                <Link to="/checkout">
                  <button className="bg-secondary-red text-white py-4 px-10 rounded font-medium hover:bg-red-600 transition-colors">
                    Procees to checkout
                  </button>
                </Link>
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
};