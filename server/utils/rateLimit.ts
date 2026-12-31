import { createError, getRequestIP, useRuntimeConfig } from "nuxt/server";
import { createHmac } from "node:crypto";
import type { RequestEvent } from "nuxt/server";
import { db } from "./firebase";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

const IP_LIMITS = {
  create: { limit: 10, period: 10 * MINUTE },
  join: { limit: 60, period: 10 * MINUTE },
  edit: { limit: 60, period: 10 * MINUTE },
  feedback: { limit: 5, period: 10 * MINUTE },
};

const MAIL_LIMITS = {
  alert: { limit: 300, period: DAY },
  feedback: { limit: 100, period: DAY },
};

const consume = async (key: string, { limit, period }: { limit: number, period: number }) => {
  const secret = JSON.stringify(useRuntimeConfig().firebaseServiceAccountKey);
  const id = createHmac("sha256", secret).update(key).digest("hex");
  const ref = db.collection("rateLimits").doc(id);

  try {
    return await db.runTransaction(async tx => {
      const data = (await tx.get(ref)).data();
      const now = Date.now();

      if (!data || data.expires_at <= now) {
        tx.set(ref, { count: 1, expires_at: now + period });
        return 0;
      }
      if (data.count >= limit) return data.expires_at - now;

      tx.set(ref, { count: data.count + 1, expires_at: data.expires_at });
      return 0;
    });
  } catch (err) {
    console.error(err);
    return 0;
  }
}

const tooManyRequests = () => createError({ status: 429, message: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요." });

export const limitByIp = async (e: RequestEvent, name: keyof typeof IP_LIMITS) => {
  const ip = getRequestIP(e, { xForwardedFor: true }) ?? "unknown";
  const wait = await consume(`ip:${name}:${ip}`, IP_LIMITS[name]);
  if (wait > 0) {
    e.res.headers.set("Retry-After", String(Math.ceil(wait / 1000)));
    throw tooManyRequests();
  }
}

export const limitMail = async (name: keyof typeof MAIL_LIMITS) => {
  if (await consume(`mail:${name}`, MAIL_LIMITS[name]) > 0) throw tooManyRequests();
}

export const deleteExpiredLimits = async () => {
  for (let i = 0; i < 10; i++) {
    const expired = await db.collection("rateLimits").where("expires_at", "<=", Date.now()).limit(500).get();
    if (expired.empty) return;

    const batch = db.batch();
    expired.forEach(doc => { batch.delete(doc.ref); });
    await batch.commit();
  }
}
