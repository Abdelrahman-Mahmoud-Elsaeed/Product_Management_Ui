import type { FC } from "react";
import { 
  InstagramLogoIcon, 
  TwitterLogoIcon, 
  LinkedInLogoIcon ,
  PaperPlaneIcon
} from "@radix-ui/react-icons";

import qr from "../../assets/991387c05dd6d44594e01b675513068803e2426d.jpg"
import googlePlayImg from "../../assets/GetItOnGooglePlay_Badge_Web_color_English.svg"
import appStoreImg from "../../assets/store.svg"

export const Footer: FC = () => {
  return (
    <footer className="bg-black text-text-1 pt-20 pb-10">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold mb-2">Exclusive</h3>
            <p className="font-medium text-lg">Subscribe</p>
            <p className="text-sm">Get 10% off your first order</p>
            <div className="relative w-max mt-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border border-text-1 rounded-sm py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-secondary-light w-55"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                <PaperPlaneIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-medium mb-2">Support</h3>
            <p className="text-sm leading-relaxed">111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
            <p className="text-sm">exclusive@gmail.com</p>
            <p className="text-sm">+88015-88888-9999</p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-medium mb-2">Account</h3>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">My Account</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Login / Register</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Cart</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Wishlist</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Shop</a>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-medium mb-2">Quick Link</h3>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Terms Of Use</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">FAQ</a>
            <a href="#" className="text-sm hover:text-secondary-light transition-colors">Contact</a>
          </div>

<div className="flex flex-col gap-4">
  <h3 className="text-xl font-medium">Download App</h3>
  <p className="text-xs text-text-1/70 font-medium -mt-2">
    Save $3 with App New User Only
  </p>
  
  <div className="flex gap-3 items-center mt-2">
    {/* QR Code */}
    {/* Added flex-shrink-0 so it doesn't get squished */}
    <div className="w-20 h-20 shrink-0 bg-text-1">
      <img src={qr} alt="QR code" className="w-full h-full object-contain" />
    </div>
    
    {/* App Store Buttons */}
    {/* Removed h-20 so it can size naturally based on the images inside */}
    <div className="flex flex-col gap-2">
      <img 
        src={googlePlayImg} 
        alt="Get it on Google Play" 
        // Changed h-auto to h-9 (36px) to lock the height and prevent overflow
        className="w-28 h-9 cursor-pointer object-contain" 
      />
      <img 
        src={appStoreImg} 
        alt="Download on the App Store" 
        // Changed h-auto to h-9 (36px)
        className="w-28 h-9 cursor-pointer object-contain" 
      />
    </div>
  </div>

  {/* Social Icons */}
  <div className="flex gap-6 mt-2 items-center text-text-1">
    
    {/* Facebook */}
    <a href="#" className="hover:opacity-75 transition-opacity">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    </a>

    {/* Twitter */}
    <a href="#" className="hover:opacity-75 transition-opacity">
      <TwitterLogoIcon className="w-6 h-6" />
    </a>

    {/* Instagram */}
    <a href="#" className="hover:opacity-75 transition-opacity">
      <InstagramLogoIcon className="w-6 h-6" />
    </a>

    {/* LinkedIn */}
    <a href="#" className="hover:opacity-75 transition-opacity">
      <LinkedInLogoIcon className="w-6 h-6" />
    </a>

  </div>
</div>
        </div>

        <div className="border-t border-text-1/20 pt-6 flex justify-center text-text-1/50 text-sm">
          <p>&copy; Copyright Rimel 2022. All right reserved</p>
        </div>
      </div>
    </footer>
  );
}
