import { createError, getRequestIP, useRuntimeConfig } from "nuxt/server";
import { createHmac } from "node:crypto";
import type { RequestEvent } from "nuxt/server";
import { db } from "./firebase";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

/** IP당 허용 횟수. 회사, 학교처럼 여러 명이 IP 하나를 같이 쓰는 경우를 고려해 참여는 넉넉하게 설정 */
const IP_LIMITS = {
    create: { limit: 10, period: 10 * MINUTE },
    join: { limit: 60, period: 10 * MINUTE },
    feedback: { limit: 5, period: 10 * MINUTE },
};

/** 사이트 전체의 메일 발송 허용 횟수 (Gmail 하루 발송 한도 보호) */
const MAIL_LIMITS = {
    alert: { limit: 300, period: DAY },
    feedback: { limit: 100, period: DAY },
};

/** 횟수를 1회 사용. 초과했으면 다시 가능해질 때까지 남은 시간(ms), 아니면 0 반환 */
const consume = async (key: string, { limit, period }: { limit: number, period: number }) => {
    // IP를 알아볼 수 없도록 비밀값으로 해시해서 저장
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
        // 횟수 확인에 실패했다고 정상 요청까지 막지는 않음
        console.error(err);
        return 0;
    }
}

const tooManyRequests = () => createError({ status: 429, message: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요." });

/** IP별 요청 횟수 제한 */
export const limitByIp = async (e: RequestEvent, name: keyof typeof IP_LIMITS) => {
    // Vercel이 x-forwarded-for를 실제 접속 IP로 덮어쓰므로 조작할 수 없음
    const ip = getRequestIP(e, { xForwardedFor: true }) ?? "unknown";
    const wait = await consume(`ip:${name}:${ip}`, IP_LIMITS[name]);
    if (wait > 0) {
        e.res.headers.set("Retry-After", String(Math.ceil(wait / 1000)));
        throw tooManyRequests();
    }
}

/** 사이트 전체 메일 발송 횟수 제한 */
export const limitMail = async (name: keyof typeof MAIL_LIMITS) => {
    if (await consume(`mail:${name}`, MAIL_LIMITS[name]) > 0) throw tooManyRequests();
}

/** 기간이 지난 기록 삭제 */
export const deleteExpiredLimits = async () => {
    // 크론 실행 시간이 길어지지 않도록 한 번에 최대 5,000개까지만 삭제
    for (let i = 0; i < 10; i++) {
        const expired = await db.collection("rateLimits").where("expires_at", "<=", Date.now()).limit(500).get();
        if (expired.empty) return;

        const batch = db.batch();
        expired.forEach(doc => { batch.delete(doc.ref); });
        await batch.commit();
    }
}
