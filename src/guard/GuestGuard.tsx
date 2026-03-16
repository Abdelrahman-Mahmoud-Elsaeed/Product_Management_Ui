import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheck } from "../hooks/useAuth";

export const GuestGuard = () => {
  const { isAuth, loading } = useAuthCheck();

  if (loading) return null;

  if (isAuth) {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
};