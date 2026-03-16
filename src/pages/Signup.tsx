import { useState, type FC, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSignup } from '../hooks/useAuth';
import shop from "../assets/75f394c0a1c7dc5b68a42239311e510f54d8cd59.jpg";

export const Signup: FC = () => {
  const { signup, isLoading, error } = useSignup();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await signup(formData);
  };

  return (
    <div className="flex flex-col md:flex-row items-center pt-10 pb-20 gap-10 lg:gap-20 w-full">
      
      <div className="hidden md:flex flex-1 bg-[#CBE4E8] shrink-0 overflow-hidden justify-end rounded-r max-w-[55%] lg:max-w-[45%]">
        <img 
          src={shop}
          alt="Shopping cart and phone" 
          className="w-full h-auto max-h-175 object-cover object-right ml-auto pt-10" 
        />
      </div>

      <div className="flex-1 w-full px-4 md:px-0 md:pr-10 lg:pr-20">
        <div className="w-full max-w-92.5 mx-auto md:mx-0">
          <h1 className="text-3xl lg:text-4xl font-medium text-primary-dark mb-4 tracking-wide">
            Create an account
          </h1>
          <p className="text-sm md:text-base text-primary-dark/70 mb-8 font-medium">
            Enter your details below
          </p>

          {error && <p className="text-secondary-red text-sm mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <input
              type="text"
              placeholder="Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="border-b border-line pb-2 outline-none focus:border-primary-dark transition-colors bg-transparent w-full"
            />
            <input
              type="text"
              placeholder="Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="border-b border-line pb-2 outline-none focus:border-primary-dark transition-colors bg-transparent w-full"
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="border-b border-line pb-2 outline-none focus:border-primary-dark transition-colors bg-transparent w-full"
            />

            <div className="flex flex-col gap-4 mt-2">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-secondary-red text-text-1 py-3.5 rounded hover:bg-red-600 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </button>
              
              <button 
                type="button" 
                className="w-full border border-primary-dark/30 py-3.5 rounded flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors font-medium"
              >
                Sign up with Google
              </button>
            </div>
          </form>

          <div className="mt-8 text-center text-primary-dark/70 font-medium">
            Already have account?{' '}
            <Link to="/login" className="text-primary-dark underline hover:text-secondary-red transition-colors ml-2">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};