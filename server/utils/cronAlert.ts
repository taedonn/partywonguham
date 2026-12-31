import { escapeHtml } from "./feedback";
import { createMailClient } from "./mailer";
import { mailCard, mailLayout } from "./mailLayout";

export interface CronFailure {
  name: string,
  message: string,
}

export const sendCronAlert = async (failures: CronFailure[]) => {
  const html = mailLayout({
    title: "자동 작업에 실패했어요",
    description: "예약된 작업 중 일부가 끝나지 않았어요.",
    content: mailCard(failures.map(({ name, message }, i) => `
      <div style="${i > 0 ? "margin-top: 14px; padding-top: 14px; border-top: 1px solid #E9EAEE;" : ""}">
        <div style="font-size: 15px; font-weight: 600; color: #333333;">${escapeHtml(name)}</div>
        <div style="margin-top: 2px; font-size: 13px; word-break: break-word; color: #666666;">${escapeHtml(message)}</div>
      </div>
    `).join("")),
    note: "내일 다시 실행돼요. 계속 실패하면 Vercel 로그를 확인해 주세요.",
  });

  await createMailClient().sendAsync({
    from: "파티원구함 partywonguham@gmail.com",
    to: "partywonguham@gmail.com",
    subject: "[파티원구함] 자동 작업 실패",
    text: "",
    attachment: [
      { data: html, alternative: true }
    ]
  });
}
