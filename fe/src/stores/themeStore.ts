import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

function systemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * Áp class `dark` lên <html> — tách riêng khỏi store action để có thể gọi
 * lại từ bên ngoài React (vd. script chống FOUC trong index.html, hoặc
 * listener theo dõi đổi theme hệ điều hành trong useTheme).
 */
export function applyThemeClass(mode: ThemeMode) {
  const isDark = mode === "dark" || (mode === "system" && systemPrefersDark());
  document.documentElement.classList.toggle("dark", isDark);
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "system",
      setMode: (mode) => {
        applyThemeClass(mode);
        set({ mode });
      },
    }),
    {
      name: "jobsync-theme",
      onRehydrateStorage: () => (state) => {
        if (state) applyThemeClass(state.mode);
      },
    },
  ),
);
