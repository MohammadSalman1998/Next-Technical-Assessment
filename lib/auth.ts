import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME } from "./cookies";

export type User = {
  id: string;
  name: string;
  email: string;
};

// For this assessment we use a single in-memory user.
// In a real app this would be fetched from a database.
const MOCK_USER: User & { password: string } = {
  id: "1",
  name: "Sohammad Salman",
  email: "mhd.salman@example.com",
  password: "password123",
};

const AUTH_SECRET = process.env.AUTH_SECRET ?? "dev-auth-secret-change-me";

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(input: string): Buffer {
  const padLength = (4 - (input.length % 4)) % 4;
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(padLength);
  return Buffer.from(padded, "base64");
}

function signPayload(payload: object): string {
  const json = JSON.stringify(payload);
  const payloadB64 = base64UrlEncode(json);
  const signature = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(payloadB64)
    .digest();
  const signatureB64 = base64UrlEncode(signature);
  return `${payloadB64}.${signatureB64}`;
}

function verifyToken<T>(token: string): T | null {
  const [payloadB64, signatureB64] = token.split(".");
  if (!payloadB64 || !signatureB64) return null;

  const expectedSig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(payloadB64)
    .digest();
  const expectedSigB64 = base64UrlEncode(expectedSig);

  if (!crypto.timingSafeEqual(Buffer.from(signatureB64), Buffer.from(expectedSigB64))) {
    return null;
  }

  try {
    const json = base64UrlDecode(payloadB64).toString("utf8");
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

type AuthResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

export async function authenticateUser(
  email: string,
  password: string,
): Promise<AuthResult> {
  if (!email || !password) {
    return { ok: false, error: "Email and password are required." };
  }

  const normalizedEmail = email.toLowerCase().trim();

  if (normalizedEmail !== MOCK_USER.email || password !== MOCK_USER.password) {
    return { ok: false, error: "Invalid credentials." };
  }

  const { password: _ignored, ...user } = MOCK_USER;
  return { ok: true, user };
}

export async function createSession(user: User): Promise<void> {
  const session = {
    sub: user.id,
    email: user.email,
    name: user.name,
  };

  const token = signPayload(session);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const session = verifyToken<{ sub: string; email: string; name: string }>(token);
  if (!session) return null;

  return {
    id: session.sub,
    email: session.email,
    name: session.name,
  };
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

