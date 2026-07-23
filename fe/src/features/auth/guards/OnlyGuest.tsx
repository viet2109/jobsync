import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getHomePath } from "../utils/getHomePath";

export function OnlyGuest() {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={getHomePath(user?.role)} replace />;
  }

  return <Outlet />;
}


