export const SESSION_COOKIE_NAME = "auth_session";

export const THEME_COOKIE_NAME = "theme_preference";

export type SessionCookiePayload = {
  sub: string;
  email: string;
  name: string;
};

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 1 day

export function isProduction() {
  return process.env.NODE_ENV === "production";
}

