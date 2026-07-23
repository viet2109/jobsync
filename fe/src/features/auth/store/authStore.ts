// features/auth/stores/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types/auth.types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
}

interface AuthActions {
  setAuth: (user: User, accessToken: string) => void;
  setUser: (user: User) => void;
  setAccessToken: (accessToken: string) => void;
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

type PersistedAuthState = Pick<AuthState, "user">;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,

      setAuth: (user, accessToken) => set({ user, accessToken }),
      
      setUser: (user) => set({ user }),

      setAccessToken: (accessToken) => set({ accessToken }),

      logout: () => set({ user: null, accessToken: null }),
    }),
    {
      name: "jobsync-auth",
      partialize: (state): PersistedAuthState => ({ user: state.user }),
    },
  ),
);
