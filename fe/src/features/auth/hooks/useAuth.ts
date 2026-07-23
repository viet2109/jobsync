// features/auth/hooks/useAuth.ts
import { useShallow } from 'zustand/react/shallow';
import { useAuthStore } from '../store/authStore';

export function useAuth() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      accessToken: state.accessToken,
      isAuthenticated: Boolean(state.accessToken),
      setAuth: state.setAuth,
      logout: state.logout,
    }))
  );
}