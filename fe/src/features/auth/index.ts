// ─── Public API — consumers import ONLY from `@/features/auth` ───

// API
export * from "./api/authApi";

// Components
export { AuthBootstrapper } from "./components/AuthBootstrapper";
export { AuthCenteredLayout } from "./components/AuthCenteredLayout";
export { AuthExitNav } from "./components/AuthExitNav";
export { AuthSplitLayout, type AuthMode } from "./components/AuthSplitLayout";
export { AuthStatusHeader } from "./components/AuthStatusHeader";
export { LoginForm } from "./components/LoginForm";
export { RegisterForm } from "./components/RegisterForm";

// Guards
export { OnlyGuest } from "./guards/OnlyGuest";
export { RequireAuth } from "./guards/RequireAuth";
export { RequireRole } from "./guards/RequireRole";

// Hooks
export { useAuth } from "./hooks/useAuth";
export { useRequestPasswordReset } from "./hooks/useRequestPasswordReset";
export { useResendVerificationEmail } from "./hooks/useResendVerificationEmail";
export { useResetPassword } from "./hooks/useResetPassword";
export { useVerifyEmail } from "./hooks/useVerifyEmail";

// Store
export { useAuthStore } from "./store/authStore";

// Types
export * from "./types/auth.types";

// Utils
export { getHomePath, isGuestOnlyPath } from "./utils/getHomePath";
