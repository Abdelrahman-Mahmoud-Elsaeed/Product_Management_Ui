import { useEffect, useState } from "react";
import { authService } from "../services/auth.service";
import type { SignupCredentials } from "../types/auth.types";
import { useNavigate } from "react-router-dom";

export const useSignup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.signup(credentials);
      if (response.status == 201) {
        localStorage.setItem("token", response.data.token);
        navigate("/account", { replace: true });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "An error occurred during signup");
    } finally {
      setIsLoading(false);
    }
  };

  return { signup, isLoading, error };
};


export const useAuthCheck = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    const valid = await authService.verifyToken();
    setIsAuth(valid);
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();

    window.addEventListener("authChanged", checkAuth);

    return () => {
      window.removeEventListener("authChanged", checkAuth);
    };
  }, []);

  return { isAuth, loading };
};