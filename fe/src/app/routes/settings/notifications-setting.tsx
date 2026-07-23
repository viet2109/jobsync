import {
  NotificationPreferencesForm,
  useAccountProfile,
} from "@/features/settings";

export function NotificationsSettingsRoute() {
  const { data: profile } = useAccountProfile();

  return <NotificationPreferencesForm profile={profile} />;
}

export default NotificationsSettingsRoute;
