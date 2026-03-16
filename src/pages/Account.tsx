import { type FC } from 'react';
import { Link } from 'react-router-dom';

export const Account: FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
            Home
          </Link>
          <span className="text-primary-dark/50">/</span>
          <span className="text-primary-dark font-medium">My Account</span>
        </div>
        <div className="text-sm">
          <span className="text-primary-dark">Welcome! </span>
          <span className="text-secondary-red font-medium">Md Rimel</span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10 lg:gap-20">
        
        {/* Left Sidebar Navigation */}
        <div className="w-full md:w-1/4 flex flex-col gap-6">
          
          {/* Manage My Account */}
          <div>
            <h3 className="text-primary-dark font-medium mb-4">Manage My Account</h3>
            <ul className="flex flex-col gap-2 pl-6">
              <li>
                <Link to="/account/profile" className="text-secondary-red font-medium transition-colors">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/account/address" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
                  Address Book
                </Link>
              </li>
              <li>
                <Link to="/account/payment" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
                  My Payment Options
                </Link>
              </li>
            </ul>
          </div>

          {/* My Orders */}
          <div>
            <h3 className="text-primary-dark font-medium mb-4">My Orders</h3>
            <ul className="flex flex-col gap-2 pl-6">
              <li>
                <Link to="/account/returns" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
                  My Returns
                </Link>
              </li>
              <li>
                <Link to="/account/cancellations" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
                  My Cancellations
                </Link>
              </li>
            </ul>
          </div>

          {/* My WishList */}
          <div>
            <Link to="/wishlist" className="text-primary-dark font-medium hover:text-secondary-red transition-colors">
              My WishList
            </Link>
          </div>
        </div>

        {/* Right Form Area */}
        <div className="w-full md:w-3/4 bg-white shadow-[0_0_10px_rgba(0,0,0,0.05)] rounded py-10 px-8 lg:px-14">
          <h2 className="text-xl font-medium text-secondary-red mb-8">
            Edit Your Profile
          </h2>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6">
            
            {/* Top Grid: Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-primary-dark text-sm">First Name</label>
                <input 
                  type="text" 
                  defaultValue="Md"
                  className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-primary-dark text-sm">Last Name</label>
                <input 
                  type="text" 
                  defaultValue="Rimel"
                  className="bg-secondary-light-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-primary-dark text-sm">Email</label>
                <input 
                  type="email" 
                  defaultValue="rimel1111@gmail.com"
                  className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-primary-dark text-sm">Address</label>
                <input 
                  type="text" 
                  defaultValue="Kingston, 5236, United State"
                  className="bg-secondary-light-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all"
                />
              </div>
            </div>

            {/* Password Changes Section */}
            <div className="flex flex-col gap-4 mt-4">
              <label className="text-primary-dark text-sm mb-1">Password Changes</label>
              
              {/* Note: Corrected the spelling from "Passwod" in the design to "Password" */}
              <input 
                type="password" 
                placeholder="Current Password"
                className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all w-full"
              />
              <input 
                type="password" 
                placeholder="New Password"
                className="bg-secondary-light-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all w-full"
              />
              <input 
                type="password" 
                placeholder="Confirm New Password"
                className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark focus:ring-1 focus:ring-gray-300 transition-all w-full"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-6 mt-4">
              <button 
                type="button" 
                className="text-primary-dark font-medium hover:text-secondary-red transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="bg-secondary-red text-white py-3 px-10 rounded font-medium hover:bg-red-600 transition-colors"
              >
                Save Changes
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};