import { formatTime } from "#shared/utils/formatTime";
import { db } from "./firebase";
import { createMailClient } from "./mailer";
import { mailCard, mailLayout } from "./mailLayout";
import { DAY, getWeekStart, statsRef, WEEK } from "./stats";
import type { Post } from "./posts";
import type { Stats } from "./stats";

const WEEKDAYS: Record<string, string> = {
  Mon: "월요일", Tue: "화요일", Wed: "수요일", Thu: "목요일", Fri: "금요일", Sat: "토요일", Sun: "일요일",
};

const formatDay = (time: number) =>
  new Date(time).toLocaleDateString("ko", { month: "long", day: "numeric", timeZone: "Asia/Seoul" });

const compare = (now: number, before?: number) => {
  if (before === undefined) return "";
  if (now === before) return "전주와 같아요";
  return `전주보다 ${Math.abs(now - before)} ${now > before ? "늘었어요" : "줄었어요"}`;
}

const percent = (count: number, total: number) => total === 0 ? "-" : `${Math.round(count / total * 100)}%`;

const top = (counts: Map<string, number>) =>
  [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([name]) => name).join(", ") || "-";

const analyze = (posts: Pick<Post, "partywons" | "tables">[]) => {
  const joined = posts.filter(({ partywons }) => partywons.length > 0);
  const people = joined.reduce((sum, { partywons }) => sum + partywons.length, 0);
  const matched = posts.filter(({ tables }) => tables.some(({ times }) => times.some(({ selected }) => selected.length > 1)));

  const weekdays = new Map<string, number>();
  const hours = new Map<string, number>();
  const add = (counts: Map<string, number>, name: string, count: number) => {
    if (count > 0) counts.set(name, (counts.get(name) ?? 0) + count);
  }
  posts.flatMap(({ tables }) => tables).forEach(({ date, times }) => times.forEach(({ time, selected }) => {
    add(weekdays, WEEKDAYS[date.slice(0, 3)] ?? date, selected.length);
    add(hours, formatTime(time), selected.length);
  }));

  return {
    joinedRate: percent(joined.length, posts.length),
    average: joined.length === 0 ? "-" : `${Math.round(people / joined.length * 10) / 10}명`,
    matchedRate: percent(matched.length, posts.length),
    weekdays: top(weekdays),
    hours: top(hours),
  };
}

const section = (title: string, rows: [label: string, value: string, note?: string][]) => `
  <div style="padding: 0 4px 10px; font-size: 16px; font-weight: 700; color: #333333;">${title}</div>
  ${mailCard(`
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${rows.map(([label, value, note]) => `
        <tr>
          <td style="padding: 6px 12px 6px 0; font-size: 14px; line-height: 1.5; color: #666666;">${label}${note ? `<br/><span style="font-size: 12px; color: #767676;">${note}</span>` : ""}</td>
          <td align="right" style="padding: 6px 0; font-size: 15px; line-height: 1.5; font-weight: 600; color: #333333;">${value}</td>
        </tr>
      `).join("")}
    </table>
  `)}
  <div style="height: 24px; line-height: 24px; font-size: 24px;">&nbsp;</div>
`;

export const sendWeeklyReport = async () => {
  const end = getWeekStart(Date.now());
  const start = end - WEEK;
  const ref = statsRef(start);

  const saved = await ref.get();
  const stats: Stats = saved.data() ?? {};
  if (stats.reported || (!saved.exists && Date.now() >= end + DAY)) return;

  const before: Stats = (await statsRef(start - WEEK).get()).data() ?? {};
  const snapshot = await db.collection("posts")
    .where("created_at", ">=", start)
    .where("created_at", "<", end)
    .select("partywons", "tables")
    .get();
  const result = analyze(snapshot.docs.map(post => post.data() as Post));

  const { joins = 0, feedbacks = 0, mail_failures = 0, cron_failures = 0 } = stats;
  const joinsBefore = before.reported ? before.joins ?? 0 : undefined;
  const period = `${formatDay(start)} ~ ${formatDay(end - 1)}`;

  const html = mailLayout({
    title: "주간 리포트",
    description: period,
    content: [
      section("이용 현황", [
        ["새 약속", `${snapshot.size}개`, compare(snapshot.size, before.posts)],
        ["참여", `${joins}번`, compare(joins, joinsBefore)],
      ]),
      section("새 약속의 성과", [
        ["참여자가 있는 약속", result.joinedRate],
        ["평균 참여 인원", result.average, "참여자가 있는 약속 기준"],
        ["2명 이상 시간이 겹친 약속", result.matchedRate],
      ]),
      section("많이 고른 시간", [
        ["요일", result.weekdays],
        ["시간", result.hours],
      ]),
      section("운영 상태", [
        ["문의", `${feedbacks}건`],
        ["메일 발송 실패", `${mail_failures}건`],
        ["자동 작업 실패", `${cron_failures}번`],
      ]),
    ].join(""),
    note: "매주 월요일에 지난주 기록을 모아서 보내드려요.",
  });

  await createMailClient().sendAsync({
    from: "파티원구함 partywonguham@gmail.com",
    to: "partywonguham@gmail.com",
    subject: `[파티원구함] 주간 리포트 (${period})`,
    text: "",
    attachment: [
      { data: html, alternative: true }
    ]
  });

  await ref.set({ posts: snapshot.size, reported: true }, { merge: true });
}
