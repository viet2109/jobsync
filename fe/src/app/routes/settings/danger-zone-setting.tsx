import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth";
import { DangerZoneCard } from "@/features/settings";
import { useNavigate } from "react-router-dom";

export function DangerZoneSettingsRoute() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleAccountDeleted = () => {
    logout();
    navigate(ROUTES.HOME, { replace: true });
  };

  return <DangerZoneCard onAccountDeleted={handleAccountDeleted} />;
}

export default DangerZoneSettingsRoute;
