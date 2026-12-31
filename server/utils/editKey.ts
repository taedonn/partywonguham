import { deleteCookie, getCookie, setCookie } from "nuxt/server";
import { createHash, randomBytes } from "node:crypto";
import type { RequestEvent } from "nuxt/server";

const DAY = 24 * 60 * 60 * 1000;

const cookieName = (id: string) => `join_${id}`;

const hash = (id: string, token: string) => createHash("sha256").update(`${id}:${token}`).digest("hex");

const readToken = (e: RequestEvent, id: string) => {
  const token = getCookie(e, cookieName(id));
  return token && /^[\w-]{43}$/.test(token) ? token : null;
}

export const readEditKey = (e: RequestEvent, id: string) => {
  const token = readToken(e, id);
  return token ? hash(id, token) : null;
}

export const createEditKey = (e: RequestEvent, id: string) => {
  const token = readToken(e, id) ?? randomBytes(32).toString("base64url");
  return { token, key: hash(id, token) };
}

export const saveEditCookie = (e: RequestEvent, id: string, token: string, endDate: number) => {
  setCookie(e, cookieName(id), token, {
    expires: new Date(endDate + 31 * DAY),
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: "lax",
  });
}

export const deleteEditCookie = (e: RequestEvent, id: string) => deleteCookie(e, cookieName(id));
