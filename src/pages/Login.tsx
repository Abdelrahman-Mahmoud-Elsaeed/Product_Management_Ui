import { useState, type FC } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/auth.service";

import shop from "../assets/75f394c0a1c7dc5b68a42239311e510f54d8cd59.jpg";

export const Login: FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await authService.login({
        email,
        password,
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);

        window.dispatchEvent(new Event("authChanged"));

        navigate("/account");
      }
    } catch (err) {
      console.error(err);
      alert("Invalid login credentials");
    } finally {
      setLoading(false);
    }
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

      <div className="w-full md:w-1/2 max-w-md mx-auto px-4 md:px-0">
        <h1 className="text-3xl lg:text-4xl font-medium text-primary-dark mb-4 tracking-wide">
          Log in to Exclusive
        </h1>

        <p className="text-sm md:text-base text-primary-dark/70 mb-8 font-medium">
          Enter your details below
        </p>

        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Email or Phone Number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-b border-line pb-2 outline-none focus:border-primary-dark transition-colors bg-transparent w-full"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-b border-line pb-2 outline-none focus:border-primary-dark transition-colors bg-transparent w-full"
          />

          <div className="flex items-center justify-between mt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-secondary-red text-text-1 px-10 py-3.5 rounded hover:bg-red-600 transition-colors font-medium"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>

            <button
              type="button"
              className="text-secondary-red hover:underline transition-all font-medium"
            >
              Forget Password?
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};