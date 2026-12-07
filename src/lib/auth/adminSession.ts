import crypto from "node:crypto";
import { cookies, headers } from "next/headers";

export const ADMIN_COOKIE_NAME = "mp_admin_session";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload {
  email: string;
  exp: number;
}

export function getAllowedAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "patelmihir2712005@gmail.com")
    .trim()
    .toLowerCase();
}

function getSigningSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  // Derive deterministic server secret from DATABASE_URL only if ADMIN_SESSION_SECRET is omitted in env.
  const seed = process.env.DATABASE_URL?.trim() || "local-dev-fallback-secret-change-me";
  return crypto.createHash("sha256").update(`mp-admin-hmac:${seed}`).digest("hex");
}

/** Hashes a password with random 16-byte salt using Node's built-in scrypt. */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/** Verifies plaintext password against stored `salt:hash` using timingSafeEqual. */
export function verifyPassword(password: string, stored: string): boolean {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

/** Creates a signed HMAC-SHA256 session cookie token for the admin owner. */
export function createSessionToken(email: string): string {
  const payload: AdminSessionPayload = {
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SEC,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

/** Verifies HMAC signature, expiration, and strict single-owner email allowlist. */
export function verifySessionToken(token: string | undefined): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;
    if (!parsed.email || typeof parsed.exp !== "number") return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    if (parsed.email.toLowerCase() !== getAllowedAdminEmail()) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Reads current HTTP-only cookie session in Server Components or Route Handlers. */
export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/** Attaches session cookie onto NextResponse cookie store. */
export async function setAdminSessionCookie(email: string): Promise<void> {
  const store = await cookies();
  const hdrs = await headers();
  const isHttps = hdrs.get("x-forwarded-proto") === "https";
  const token = createSessionToken(email);
  store.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE_NAME);
}
