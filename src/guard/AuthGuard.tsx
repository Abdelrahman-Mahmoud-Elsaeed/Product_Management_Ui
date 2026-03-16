import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheck } from "../hooks/useAuth";

export const AuthGuard = () => {
  const { isAuth, loading } = useAuthCheck();

  if (loading) return null;

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};