import { createError, defineHandler, getRequestHeader } from "nuxt/server";
import { db } from "../utils/firebase";
import { deleteExpiredLimits } from "../utils/rateLimit";

export default defineHandler(async e => {
    // Vercel Cron이 보내는 CRON_SECRET 확인 (미설정 시에도 차단)
    const secret = process.env.CRON_SECRET;
    if (!secret || getRequestHeader(e, "authorization") !== `Bearer ${secret}`) {
        throw createError({ status: 401 });
    }

    try {
        // 기간이 지난 요청 횟수 기록 삭제
        await deleteExpiredLimits();

        const time = new Date().getTime() - (1000 * 3600 * 24 * 30);
        const posts = await db.collection("posts").where("end_date", "<=", time).get();
        const batch = db.batch();

        if (posts.empty) {
            return "No matching documents.";
        }

        posts.forEach(post => {
            batch.delete(post.ref);
        });
        await batch.commit();

        return { deleted: posts.size };
    } catch (err) {
        // 응답이 공개되므로 에러 내용은 로그에만 남김
        console.error(err);
        throw createError({ status: 500 });
    }
});