import { createError, defineHandler, getRequestHeader } from "nuxt/server";
import { sendCronAlert } from "../utils/cronAlert";
import { deleteExpiredEmails } from "../utils/expiredEmails";
import { deleteExpiredPosts } from "../utils/expiredPosts";
import { deleteExpiredLimits } from "../utils/rateLimit";
import { addStat } from "../utils/stats";
import { sendWeeklyReport } from "../utils/weeklyReport";
import type { CronFailure } from "../utils/cronAlert";

const TASKS = [
  { name: "지난 약속 삭제", run: deleteExpiredPosts },
  { name: "알림 이메일 삭제", run: deleteExpiredEmails },
  { name: "요청 기록 삭제", run: deleteExpiredLimits },
  { name: "주간 리포트 발송", run: sendWeeklyReport },
];

export default defineHandler(async e => {
  const secret = process.env.CRON_SECRET;
  if (!secret || getRequestHeader(e, "authorization") !== `Bearer ${secret}`) {
    throw createError({ status: 401 });
  }

  const failures: CronFailure[] = [];
  for (const { name, run } of TASKS) {
    try {
      await run();
    } catch (err) {
      console.error(name, err);
      failures.push({ name, message: err instanceof Error ? err.message : String(err) });
    }
  }

  if (failures.length > 0) {
    await addStat("cron_failures");
    await sendCronAlert(failures).catch(console.error);
    throw createError({ status: 500 });
  }

  return { ok: true };
});
