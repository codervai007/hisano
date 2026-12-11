import { cookies } from "next/headers";
import { LANG_COOKIE, type Lang } from "./lang-shared";

/**
 * The site is Japanese-only for now (client request). The English copy and
 * the toggle are kept so English can be switched back on later.
 */
export const ENGLISH_ENABLED = false;

/** The visitor's chosen language; Japanese unless they switched to English. */
export async function getLang(): Promise<Lang> {
  if (!ENGLISH_ENABLED) return "ja";
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "en" ? "en" : "ja";
}
