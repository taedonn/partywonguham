import { createMailClient } from "./mailer";
import { mailButton, mailCard, mailLayout } from "./mailLayout";
import { limitMail } from "./rateLimit";
import { addStat } from "./stats";
import { emailValidChk } from "#shared/utils/common";
import type { DocumentReference } from "firebase-admin/firestore";

export const sendAlertEmail = async (emails: string[], id: string) => {
  const to = emails.filter(emailValidChk);
  if (to.length === 0) return;
  await limitMail("alert");

  const url = `https://partywon.taedonn.com/p/${id}`;
  const html = mailLayout({
    title: "인원이 모두 모였어요",
    description: "모두가 만날 수 있는 시간을 확인해 보세요.",
    content: `
      ${mailButton(url, "시간 확인하기")}
      <div style="height: 12px; line-height: 12px; font-size: 12px;">&nbsp;</div>
      ${mailCard(`
        버튼이 눌리지 않으면 아래 주소를 복사해 주세요.<br/>
        <a href="${url}" target="_blank" style="word-break: break-all; color: #F04452;">${url}</a>
      `)}
    `,
    note: "약속을 만들 때 알림을 신청하셔서 보내드린 메일이에요.",
  });

  await createMailClient().sendAsync({
    from: "파티원구함 partywonguham@gmail.com",
    to: to.toString(),
    subject: "[파티원구함] 인원이 모두 모였어요",
    text: "",
    attachment: [
      { data: html, alternative: true }
    ]
  });
}

export const notifyPost = async (ref: DocumentReference, emails: string[]) => {
  try {
    await sendAlertEmail(emails, ref.id);
  } catch (err) {
    console.error(err);
    await addStat("mail_failures");
    await ref.update({ email_sent: false }).catch(console.error);
  }
}
