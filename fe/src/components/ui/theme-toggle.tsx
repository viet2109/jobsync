import { useThemeStore, type ThemeMode } from "@/stores/themeStore";
import { cn } from "@/utils/cn";
import { Laptop, Moon, Sun } from "lucide-react";

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  icon: typeof Sun;
}

const OPTIONS: ThemeOption[] = [
  { mode: "light", label: "Sáng", icon: Sun },
  { mode: "dark", label: "Tối", icon: Moon },
  { mode: "system", label: "Hệ thống", icon: Laptop },
];

interface ThemeToggleProps {
  className?: string;
}

/**
 * Segmented control 3 lựa chọn — đặt trong user menu dropdown (cạnh avatar
 * ở topbar), KHÔNG phải 1 trang riêng trong /settings/*: đây là preference
 * thiết bị (đọc/ghi themeStore), không gọi API, không thuộc AccountProfile.
 *
 * Layout icon-trên / label-dưới (grid 3 cột) để vừa menu ~w-64 mà không
 * bị chật ngang như hàng ngang icon+text cũ.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  return (
    <div
      role="radiogroup"
      aria-label="Giao diện hiển thị"
      className={cn(
        "grid w-full grid-cols-3 gap-1 rounded-xl border border-border-default bg-surface-muted p-1",
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const isActive = mode === option.mode;
        const Icon = option.icon;
        return (
          <button
            key={option.mode}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.label}
            title={option.label}
            onClick={() => setMode(option.mode)}
            className={cn(
              "flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[11px] font-medium leading-none transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
              isActive
                ? "bg-surface text-text-primary shadow-xs"
                : "text-text-tertiary hover:bg-surface/60 hover:text-text-secondary",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="w-full truncate text-center">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
