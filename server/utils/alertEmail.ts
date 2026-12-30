import { createMailClient } from "./mailer";
import { limitMail } from "./rateLimit";
import { emailValidChk } from "#shared/utils/common";

/** 인원이 모두 모였을 때 보내는 알림 메일 */
export const sendAlertEmail = async (emails: string[], id: string) => {
    const to = emails.filter(emailValidChk);
    if (to.length === 0) return;
    await limitMail("alert");

    await createMailClient().sendAsync({
        from: "파티원구함 partywonguham@gmail.com",
        to: to.toString(),
        subject: "[파티원구함] 인원이 모두 모였어요",
        text: "",
        attachment: [
            { data: `
            <div style="width:100%; padding: 40px 28px; box-sizing: border-box; background-color: #FFF; font-size: 16px; font-weight: 400; line-height: 1.75; color: #333; font-family: 'Roboto', 'Noto Sans KR', '맑은고딕', Malgun Gothic, '돋움', Dotum, Helvetica, 'Apple SD Gothic Neo', Sans-serif;">
                <div style="width: 100%; max-width: 340px; margin: 0 auto; text-align: center;">
                    <div style="width: 100%; font-size: 20px; font-weight: 700;">파티원님! 인원이 모두 모였어요</div>
                    <div style="margin-top: 20px; padding-right: 20px; box-sizing: border-box;">
                        <img src="https://partywonguham.s3.ap-northeast-2.amazonaws.com/3d_calendar.png" alt="3D 캘린더" style="width: 200px;"/>
                    </div>
                    <div style="width: 100%; margin-top: 12px;">
                        아래 버튼을 눌러 시간을 확인해 주세요.
                    </div>
                    <div style="width: 100%; margin-top: 16px;">
                        <a href="https://partywon.taedonn.com/p/${id}" target="_blank" style="display: block; width: 100%; padding: 12px 0; border-radius: 8px; background-color: #FF6E40; color: #FFF; text-decoration: none;">링크 바로가기</a>
                    </div>
                    <div style="font-size: 14px; margin-top: 40px;">
                        <div>클릭이 안된다면? 아래 URL을 복사해 보세요.</div>
                        <a href="https://partywon.taedonn.com/p/${id}" target="_blank" style="color: #FF6E40;">https://partywon.taedonn.com/p/${id}</a>
                    </div>
                    <div style="width: 100%; margin-top: 60px; font-size: 14px; color: #666;">
                        <div>파티원구함, © 2023 - ${new Date().getFullYear()}</div>
                    </div>
                </div>
            </div>
        `, alternative: true }
        ]
    });
}
