import { useState, useEffect, type FC } from 'react';
import { Link } from 'react-router-dom';

export interface CartItem {
  id: string | number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export const Checkout: FC = () => {
  // 2. Set up state for your cart items
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // 3. Fetch from localStorage on component mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    } else {
      // Fallback dummy data just so the page isn't empty while you're testing
      setCartItems([
        { id: 1, title: 'LCD Monitor', price: 650, quantity: 1, image: 'https://via.placeholder.com/50' },
        { id: 2, title: 'H1 Gamepad', price: 550, quantity: 2, image: 'https://via.placeholder.com/50' }
      ]);
    }
  }, []);

  // 4. Dynamically calculate the subtotal
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 0; // Free shipping per your design
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to clear localStorage and route to a success page would go here
    console.log("Order Placed for total: $", total);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-32">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-20 flex-wrap">
        <Link to="/account" className="text-primary-dark/50 hover:text-primary-dark transition-colors">Account</Link>
        <span className="text-primary-dark/50">/</span>
        <Link to="/account/profile" className="text-primary-dark/50 hover:text-primary-dark transition-colors">My Account</Link>
        <span className="text-primary-dark/50">/</span>
        <Link to="/product" className="text-primary-dark/50 hover:text-primary-dark transition-colors">Product</Link>
        <span className="text-primary-dark/50">/</span>
        <Link to="/cart" className="text-primary-dark/50 hover:text-primary-dark transition-colors">View Cart</Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">CheckOut</span>
      </div>

      <h1 className="text-3xl font-medium text-primary-dark mb-10">Billing Details</h1>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-24">
        
        {/* Left Side: Billing Form */}
        <div className="flex-1 max-w-117.5">
          <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">
                First Name<span className="text-secondary-red ml-1">*</span>
              </label>
              <input type="text" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">Company Name</label>
              <input type="text" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">
                Street Address<span className="text-secondary-red ml-1">*</span>
              </label>
              <input type="text" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">Apartment, floor, etc. (optional)</label>
              <input type="text" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">
                Town/City<span className="text-secondary-red ml-1">*</span>
              </label>
              <input type="text" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">
                Phone Number<span className="text-secondary-red ml-1">*</span>
              </label>
              <input type="tel" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-primary-dark/50 text-sm">
                Email Address<span className="text-secondary-red ml-1">*</span>
              </label>
              <input type="email" className="bg-secondary-light h-12 rounded px-4 outline-none focus:ring-1 focus:ring-gray-300 transition-all" required />
            </div>

            <div className="flex items-center gap-3 mt-4">
              <input 
                type="checkbox" 
                id="save-info" 
                defaultChecked
                className="w-5 h-5 rounded border-gray-300 text-secondary-red accent-secondary-red focus:ring-secondary-red cursor-pointer" 
              />
              <label htmlFor="save-info" className="text-primary-dark text-sm cursor-pointer">
                Save this information for faster check-out next time
              </label>
            </div>
          </form>
        </div>

        {/* Right Side: Order Summary & Payment */}
        <div className="w-full lg:w-112.5 lg:mt-6">
          
          {/* 5. Map over the dynamic cartItems state */}
          <div className="flex flex-col gap-6 mb-8 max-h-75 overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                  <span className="text-primary-dark">{item.title} {item.quantity > 1 && `(x${item.quantity})`}</span>
                </div>
                {/* Dynamically display the price * quantity */}
                <span className="text-primary-dark font-medium">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* 6. Display the calculated dynamic totals */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex justify-between items-center pb-4 border-b border-black/30">
              <span className="text-primary-dark">Subtotal:</span>
              <span className="text-primary-dark font-medium">${subtotal}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-black/30">
              <span className="text-primary-dark">Shipping:</span>
              <span className="text-primary-dark font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-primary-dark">Total:</span>
              <span className="text-primary-dark font-medium">${total}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 cursor-pointer">
                <input type="radio" name="payment" id="bank" className="w-5 h-5 accent-black cursor-pointer" />
                <label htmlFor="bank" className="text-primary-dark cursor-pointer">Bank</label>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-10 bg-gray-200 rounded text-[10px] flex items-center justify-center font-bold text-pink-600">Bkash</div>
                <div className="h-6 w-10 bg-gray-200 rounded text-[10px] flex items-center justify-center font-bold text-blue-800">VISA</div>
                <div className="h-6 w-10 bg-gray-200 rounded text-[10px] flex items-center justify-center font-bold text-red-500">MC</div>
                <div className="h-6 w-10 bg-gray-200 rounded text-[10px] flex items-center justify-center font-bold text-orange-500">Nagad</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 cursor-pointer mt-2">
              <input type="radio" name="payment" id="cod" defaultChecked className="w-5 h-5 accent-black cursor-pointer" />
              <label htmlFor="cod" className="text-primary-dark cursor-pointer">Cash on delivery</label>
            </div>
          </div>

          {/* Coupon */}
          <div className="flex items-center gap-4 mb-8">
            <input 
              type="text" 
              placeholder="Coupon Code" 
              className="flex-1 border border-black/30 rounded px-4 py-3 outline-none focus:border-black transition-colors text-primary-dark"
            />
            <button className="bg-secondary-red text-white px-8 py-3 rounded font-medium hover:bg-red-600 transition-colors whitespace-nowrap">
              Apply Coupon
            </button>
          </div>

          <button 
            type="submit" 
            form="checkout-form"
            className="bg-secondary-red text-white px-12 py-4 rounded font-medium hover:bg-red-600 transition-colors"
          >
            Place Order
          </button>

        </div>

      </div>
    </div>
  );
};