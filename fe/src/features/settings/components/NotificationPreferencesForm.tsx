import { Card, CardContent, CardHeader } from "@/components/ui";
import { cn } from "@/utils/cn";
import { useUpdateNotificationPreferences } from "../hooks/useAccountSettings";
import type { AccountProfile, NotificationPreferences } from "../types";

interface NotificationPreferencesFormProps {
  profile: AccountProfile | undefined;
}

interface NotificationOption {
  key: keyof NotificationPreferences;
  label: string;
  description: string;
}

const NOTIFICATION_OPTIONS: NotificationOption[] = [
  {
    key: "emailOnNewMatch",
    label: "Job match mới",
    description: "Nhận email khi có job mới match cao với hồ sơ của bạn",
  },
  {
    key: "emailOnApplicationUpdate",
    label: "Cập nhật đơn ứng tuyển",
    description:
      "Nhận email khi nhà tuyển dụng cập nhật trạng thái đơn ứng tuyển",
  },
  {
    key: "emailMarketing",
    label: "Tin tức & mẹo tìm việc",
    description: "Thỉnh thoảng nhận email giới thiệu tính năng và mẹo viết CV",
  },
];

interface NotificationToggleProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label: string;
  description: string;
}

function NotificationToggle({
  checked,
  onChange,
  disabled,
  label,
  description,
}: NotificationToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-sm text-text-tertiary">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6.5 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          checked ? "bg-primary" : "bg-surface-muted",
          disabled && "pointer-events-none opacity-50",
        )}
      >
        <span
          className={cn(
            "h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
            checked ? "translate-x-5" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}

const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  emailOnNewMatch: true,
  emailOnApplicationUpdate: true,
  emailMarketing: false,
};

export function NotificationPreferencesForm({
  profile,
}: NotificationPreferencesFormProps) {
  const updatePrefs = useUpdateNotificationPreferences();
  const prefs =
    profile?.notificationPreferences ?? DEFAULT_NOTIFICATION_PREFERENCES;

  const handleToggle = (key: keyof NotificationPreferences, value: boolean) => {
    updatePrefs.mutate({ ...prefs, [key]: value });
  };

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <h3 className="text-sm font-semibold text-text-primary">
          Thông báo qua email
        </h3>
      </CardHeader>
      <CardContent>
        <div className="divide-y divide-border-subtle">
          {NOTIFICATION_OPTIONS.map((option) => (
            <NotificationToggle
              key={option.key}
              label={option.label}
              description={option.description}
              checked={Boolean(prefs[option.key])}
              disabled={updatePrefs.isPending}
              onChange={(value) => handleToggle(option.key, value)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default NotificationPreferencesForm;
