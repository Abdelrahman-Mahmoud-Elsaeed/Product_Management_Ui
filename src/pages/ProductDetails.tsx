import { useState, type FC } from "react";
import { Link } from "react-router-dom";
import { Star, Minus, Plus, Heart, Truck, RefreshCcw } from "lucide-react";
import { ProductCard } from "../components/shop/ProductCard";

const relatedProducts = [
  {
    id: 1,
    title: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    discount: "-40%",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    title: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
    discount: "-35%",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    title: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
    discount: "-30%",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    title: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 4,
    reviews: 65,
    image: "https://via.placeholder.com/150",
  },
];

export const ProductDetails: FC = () => {
  const [quantity, setQuantity] = useState(2);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("blue");

  const sizes = ["XS", "S", "M", "L", "XL"];

  const handleQuantity = (type: "inc" | "dec") => {
    if (type === "dec" && quantity > 1) setQuantity(quantity - 1);
    if (type === "inc") setQuantity(quantity + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-24">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-12">
        <Link
          to="/account"
          className="text-primary-dark/50 hover:text-primary-dark transition-colors"
        >
          Account
        </Link>
        <span className="text-primary-dark/50">/</span>
        <Link
          to="/gaming"
          className="text-primary-dark/50 hover:text-primary-dark transition-colors"
        >
          Gaming
        </Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">
          Havic HV G-92 Gamepad
        </span>
      </div>

      {/* Main Product Section */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-24">
        {/* Left: Image Gallery */}
        <div className="w-full lg:w-3/5 flex flex-col-reverse lg:flex-row gap-6">
          {/* Thumbnails */}
          <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="w-24 h-24 lg:w-32 lg:h-32 bg-secondary-light rounded flex items-center justify-center shrink-0 cursor-pointer border-2 border-transparent hover:border-black/30 transition-all"
              >
                {/* Replace with actual thumbnail images */}
                <img
                  src="https://via.placeholder.com/100"
                  alt="Thumbnail"
                  className="w-3/4 h-3/4 object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>
          {/* Main Large Image */}
          <div className="w-full bg-secondary-light rounded flex items-center justify-center min-h-100 lg:min-h-125">
            <img
              src="https://via.placeholder.com/500"
              alt="Havic HV G-92 Gamepad"
              className="w-3/4 h-auto object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="w-full lg:w-2/5 flex flex-col justify-center">
          <h1 className="text-2xl font-medium text-primary-dark mb-3">
            Havic HV G-92 Gamepad
          </h1>

          {/* Reviews & Stock */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex text-[#FFAD33]">
              <Star size={16} fill="currentColor" className="text-[#FFAD33]" />
              <Star size={16} fill="currentColor" className="text-[#FFAD33]" />
              <Star size={16} fill="currentColor" className="text-[#FFAD33]" />
              <Star size={16} fill="currentColor" className="text-[#FFAD33]" />
              <Star size={16} fill="currentColor" className="text-[#FFAD33]" />
            </div>
            <span className="text-primary-dark/50 text-sm">(150 Reviews)</span>
            <span className="text-primary-dark/50">|</span>
            <span className="text-[#00FF66] text-sm">In Stock</span>
          </div>

          <p className="text-2xl text-primary-dark mb-6">$192.00</p>

          <p className="text-sm text-primary-dark mb-6 leading-relaxed">
            PlayStation 5 Controller Skin High quality vinyl with air channel
            adhesive for easy bubble free install & mess free removal Pressure
            sensitive.
          </p>

          <hr className="border-gray-300 mb-6" />

          {/* Colours */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-primary-dark text-lg">Colours:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedColor("blue")}
                className={`w-5 h-5 rounded-full bg-[#A0BCE0] border-2 flex items-center justify-center ${selectedColor === "blue" ? "border-black" : "border-transparent"}`}
              ></button>
              <button
                onClick={() => setSelectedColor("red")}
                className={`w-5 h-5 rounded-full bg-[#E07575] border-2 ${selectedColor === "red" ? "border-black" : "border-transparent"}`}
              ></button>
            </div>
          </div>

          {/* Size */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-primary-dark text-lg">Size:</span>
            <div className="flex gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 rounded border flex items-center justify-center text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? "bg-secondary-red text-white border-secondary-red"
                      : "border-black/30 text-primary-dark hover:border-secondary-red"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions: Quantity, Buy, Wishlist */}
          <div className="flex items-center gap-4 mb-10">
            {/* Quantity Selector */}
            <div className="flex items-center border border-black/30 rounded h-12 w-32">
              <button
                onClick={() => handleQuantity("dec")}
                className="w-10 h-full flex items-center justify-center hover:bg-secondary-red hover:text-white transition-colors rounded-l"
              >
                <Minus size={20} />
              </button>
              <div className="flex-1 h-full flex items-center justify-center font-medium border-x border-black/30">
                {quantity}
              </div>
              <button
                onClick={() => handleQuantity("inc")}
                className="w-10 h-full flex items-center justify-center bg-secondary-red text-white transition-colors rounded-r"
              >
                <Plus size={20} />
              </button>
            </div>

            <button className="flex-1 bg-secondary-red text-white font-medium h-12 rounded hover:bg-red-600 transition-colors">
              Buy Now
            </button>

            <button className="w-12 h-12 border border-black/30 rounded flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Heart size={24} />
            </button>
          </div>

          {/* Delivery & Returns Box */}
          <div className="border border-black/30 rounded flex flex-col">
            <div className="flex gap-4 p-6 border-b border-black/30">
              <Truck
                size={32}
                strokeWidth={1.5}
                className="text-primary-dark"
              />
              <div>
                <h4 className="font-medium text-primary-dark mb-1">
                  Free Delivery
                </h4>
                <a
                  href="#"
                  className="text-xs text-primary-dark underline font-medium hover:text-secondary-red"
                >
                  Enter your postal code for Delivery Availability
                </a>
              </div>
            </div>
            <div className="flex gap-4 p-6">
              <RefreshCcw
                size={32}
                strokeWidth={1.5}
                className="text-primary-dark"
              />
              <div>
                <h4 className="font-medium text-primary-dark mb-1">
                  Return Delivery
                </h4>
                <p className="text-xs text-primary-dark">
                  Free 30 Days Delivery Returns.{" "}
                  <a
                    href="#"
                    className="underline font-medium hover:text-secondary-red"
                  >
                    Details
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items Section */}
      <div>
        <div className="flex items-center gap-4 mb-10">
          <div className="w-5 h-10 bg-secondary-red rounded-sm"></div>
          <h2 className="text-secondary-red font-semibold text-lg">
            Related Item
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              rating={product.rating}
              reviews={product.reviews}
              discount={product.discount}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
