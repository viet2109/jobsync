// ─── Public API — consumers import ONLY from `@/features/settings` ───

// API
export * from "./api/accountApi";

// Components
export { AvatarUploader } from "./components/AvatarUploader";
export { ChangePasswordForm } from "./components/ChangePasswordForm";
export { DangerZoneCard } from "./components/DangerZoneCard";
export { NotificationPreferencesForm } from "./components/NotificationPreferencesForm";
export { SettingsNav } from "./components/SettingsNav";
export { SettingsSectionCard } from "./components/SettingsSectionCard";

// Hooks
export {
  ACCOUNT_QUERY_KEYS,
  useAccountProfile,
  useChangePassword,
  useDeleteAccount,
  useUpdateDisplayName,
  useUpdateNotificationPreferences,
  useUploadAvatar,
} from "./hooks/useAccountSettings";

// Schemas
export * from "./schemas/accountSchema";

// Types
export type { AccountProfile, NotificationPreferences } from "./types";
