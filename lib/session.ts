import { SignJWT, jwtVerify } from "jose";

/**
 * The original PHP app kept three independent session identities at once
 * ($_SESSION['user_id'] / ['vendor_id'] / ['admin_id']) so the same browser
 * could be a logged-in user, vendor and admin simultaneously. We mirror that
 * with three separate signed cookies instead of one unified auth session.
 */
export type SessionRole = "user" | "vendor" | "admin";

export const SESSION_COOKIE: Record<SessionRole, string> = {
  user: "user_session",
  vendor: "vendor_session",
  admin: "admin_session",
};

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "SESSION_SECRET is not set. Add it to .env.local (any long random string)."
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(id: number): Promise<string> {
  return new SignJWT({ id })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<number | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return typeof payload.id === "number" ? payload.id : null;
  } catch {
    return null;
  }
}
