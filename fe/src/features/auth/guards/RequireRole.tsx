import { ROUTES } from "@/config/routes";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { Role } from "../types/auth.types";

interface Props {
  allowedRoles: Role[];
}

export function RequireRole(props: Props) {
  const { allowedRoles } = props;
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />;
  }
  return <Outlet />;
}


