import { useState, useEffect, type FC } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  HeartIcon,
  PersonIcon,
  HamburgerMenuIcon,
  Cross1Icon,
} from "@radix-ui/react-icons";
import { useAuthCheck } from "../../hooks/useAuth";

export const Nav: FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [wishlistItemCount, setWishlistItemCount] = useState(0);

  const { isAuth, loading } = useAuthCheck();
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const totalItems = cart.reduce(
      (total: number, item: any) => total + item.quantity,
      0,
    );
    setCartItemCount(totalItems);
  };

  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistItemCount(wishlist.length);
  };

  useEffect(() => {
    updateCartCount();
    updateWishlistCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("wishlistUpdated", updateWishlistCount);

    const handleStorage = () => {
      updateCartCount();
      updateWishlistCount();
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("wishlistUpdated", updateWishlistCount);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const getDesktopNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    return `cursor-pointer transition-colors pb-1 border-b-2 ${
      isActive
        ? "text-secondary-red border-secondary-red"
        : "text-primary-dark border-transparent hover:text-secondary-red"
    }`;
  };

  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    return `block cursor-pointer transition-colors ${
      isActive
        ? "text-secondary-red font-bold"
        : "text-primary-dark hover:text-secondary-red"
    }`;
  };

  return (
    <nav className="bg-bg-main border-b border-line pt-6 pb-4 px-4 relative z-50">
      <div className="container mx-auto flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden text-primary-dark focus:outline-none hover:text-secondary-red transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <Cross1Icon className="w-6 h-6" />
            ) : (
              <HamburgerMenuIcon className="w-6 h-6" />
            )}
          </button>

          <Link
            to="/"
            className="text-xl md:text-2xl font-bold text-primary-dark tracking-wide"
          >
            Exclusive
          </Link>
        </div>

        <ul className="hidden md:flex gap-6 lg:gap-12 text-primary-dark font-medium">
          <li>
            <NavLink to="/" className={getDesktopNavLinkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={getDesktopNavLinkClass}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={getDesktopNavLinkClass}>
              About
            </NavLink>
          </li>
          <li>
            {!isAuth && (
              <NavLink to="/signup" className={getDesktopNavLinkClass}>
                Sign Up
              </NavLink>
            )}
          </li>
        </ul>

        <div className="flex items-center gap-4 lg:gap-6">
          <div className="hidden sm:flex relative items-center bg-bg-input rounded py-2 px-3 lg:px-4 w-40 lg:w-64 focus-within:ring-1 focus-within:ring-primary-dark/30 transition-all">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent text-xs lg:text-sm w-full outline-none text-primary-dark placeholder:text-text-placeholder"
            />
            <MagnifyingGlassIcon className="w-4 h-4 lg:w-5 lg:h-5 text-primary-dark shrink-0" />
          </div>

          <button className="sm:hidden text-primary-dark hover:text-secondary-red transition-colors">
            <MagnifyingGlassIcon className="w-6 h-6" />
          </button>

          {/* 3. Make the Wishlist NavLink relative and add the badge conditionally */}
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `relative transition-colors ${isActive ? "text-secondary-red" : "text-primary-dark hover:text-secondary-red"}`
            }
          >
            <HeartIcon className="w-5 h-5 lg:w-6 lg:h-6" />

            {wishlistItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-secondary-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistItemCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative transition-colors ${isActive ? "text-secondary-red" : "text-primary-dark hover:text-secondary-red"}`
            }
          >
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>

            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-secondary-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartItemCount}
              </span>
            )}
          </NavLink>
          {!loading && isAuth && (
            <NavLink
              to="/account"
              className={({ isActive }) =>
                `transition-colors ${isActive ? "text-secondary-red" : "text-primary-dark hover:text-secondary-red"}`
              }
            >
              <PersonIcon className="w-5 h-5 lg:w-6 lg:h-6" />
            </NavLink>
          )}
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-bg-main border-b border-line shadow-lg md:hidden animate-fade-in">
          <ul className="flex flex-col text-primary-dark font-medium p-4 gap-4">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={getMobileNavLinkClass}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={getMobileNavLinkClass}
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={getMobileNavLinkClass}
              >
                About
              </NavLink>
            </li>
              {!loading && !isAuth && (
                  <li>
                    <NavLink to="/signup" className={getDesktopNavLinkClass}>
                      Sign Up
                    </NavLink>
                  </li>
                )
              }
          </ul>
        </div>
      )}
    </nav>
  );
};
