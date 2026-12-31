import { createError, defineHandler, readBody } from "nuxt/server";
import { createMailClient } from "../utils/mailer";
import { mailCard, mailLayout } from "../utils/mailLayout";
import { parseFeedback } from "../utils/feedback";
import { limitByIp, limitMail } from "../utils/rateLimit";
import { addStat } from "../utils/stats";

export default defineHandler(async (event) => {
  const body = await readBody<any>(event);

  if (body?.action === "feedback") {
    const feedback = parseFeedback(body);
    await limitByIp(event, "feedback");
    await limitMail("feedback");

    const rows = [
      ["이메일 주소", feedback.email],
      ["문의 분류", feedback.category],
      ["문의 제목", feedback.title],
      ["문의 내용", feedback.content.replace(/\r?\n/g, "<br/>") || "-"],
    ];
    const html = mailLayout({
      title: "새 문의가 도착했어요",
      description: "문의하기 페이지에서 보낸 내용이에요.",
      content: mailCard(rows.map(([label, value], i) => `
        <div style="${i > 0 ? "margin-top: 14px; padding-top: 14px; border-top: 1px solid #E9EAEE;" : ""}">
          <div style="font-size: 13px; color: #666666;">${label}</div>
          <div style="margin-top: 2px; font-size: 15px; font-weight: 500; word-break: break-word; color: #333333;">${value}</div>
        </div>
      `).join("")),
    });

    try {
      const client = createMailClient();
      await client.sendAsync({
        from: "파티원구함 partywonguham@gmail.com",
        to: "partywonguham@gmail.com",
        subject: "[파티원구함] 문의 내용",
        text: "",
        attachment: [
          { data: html, alternative: true },
        ]
      });
    } catch (err) {
      console.error(err);
      await addStat("mail_failures");
      throw createError({ status: 502, message: "메일을 발송하지 못했어요." });
    }
    await addStat("feedbacks");
  }
});
