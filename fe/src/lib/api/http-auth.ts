import { ROUTES } from "@/config/routes";

/**
 * Auth bridge cho HTTP layer.
 *
 * `lib/` không được import `features/` (Bulletproof React).
 * Feature auth đăng ký handlers tại bootstrap; axios chỉ gọi bridge này.
 */
export interface HttpAuthHandlers {
  getAccessToken: () => string | null;
  setAccessToken: (token: string) => void;
  onUnauthorized: () => void;
}

const defaultHandlers: HttpAuthHandlers = {
  getAccessToken: () => null,
  setAccessToken: () => {},
  onUnauthorized: () => {
    window.location.href = ROUTES.LOGIN;
  },
};

let handlers: HttpAuthHandlers = defaultHandlers;

export function configureHttpAuth(next: HttpAuthHandlers): void {
  handlers = next;
}

export function getHttpAuth(): HttpAuthHandlers {
  return handlers;
}
