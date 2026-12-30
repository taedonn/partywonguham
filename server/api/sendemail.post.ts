import { createError, defineHandler, readBody } from "nuxt/server";
import { createMailClient } from "../utils/mailer";
import { parseFeedback } from "../utils/feedback";
import { limitByIp, limitMail } from "../utils/rateLimit";

export default defineHandler(async (event) => {
    const body = await readBody<any>(event);

    if (body?.action === "feedback") {
        // 검사와 HTML 이스케이프를 마친 값만 메일에 사용
        const feedback = parseFeedback(body);
        await limitByIp(event, "feedback");
        await limitMail("feedback");

        try {
            const client = createMailClient();
            await client.sendAsync({
                from: "파티원구함 partywonguham@gmail.com",
                to: "partywonguham@gmail.com",
                subject: "[파티원구함] 문의 내용",
                text: "",
                attachment: [
                    { data: `
                        <div style="width:100%; padding: 40px 28px; box-sizing: border-box; background-color: #FFF; font-size: 16px; font-weight: 400; line-height: 1.75; color: #333; font-family: 'Roboto', 'Noto Sans KR', '맑은고딕', Malgun Gothic, '돋움', Dotum, Helvetica, 'Apple SD Gothic Neo', Sans-serif;">
                            <div style="width: 100%; max-width: 480px; margin: 0 auto;">
                                <div style="width: 100%; font-size: 20px; font-weight: 700;">피드백 및 문의</div>
                                <table style="width: 100%; margin-top: 28px; font-size: 14px; border-top: 1px solid #333; border-collapse: collapse;">
                                    <tbody>
                                        <tr style="border-bottom: 1px solid #CCC;">
                                            <td style="width: 100px; padding: 20px 0; padding-left: 16px; font-weight: 700;">이메일 주소</td>
                                            <td style="word-break: break-all; padding: 20px 16px;">${feedback.email}</td>
                                        </tr>
                                        <tr style="border-bottom: 1px solid #CCC;">
                                            <td style="width: 100px; padding: 20px 0; padding-left: 16px; font-weight: 700;">문의 분류</td>
                                            <td style="word-break: break-all; padding: 20px 16px;">${feedback.category}</td>
                                        </tr>
                                        <tr style="border-bottom: 1px solid #CCC;">
                                            <td style="width: 100px; padding: 20px 0; padding-left: 16px; font-weight: 700;">문의 제목</td>
                                            <td style="word-break: break-all; padding: 20px 16px;">${feedback.title}</td>
                                        </tr>
                                        <tr style="border-bottom: 1px solid #333;">
                                            <td style="width: 100px; vertical-align: top; padding: 20px 0; padding-left: 16px; font-weight: 700;">문의 내용</td>
                                            <td style="word-break: break-all; padding: 20px 16px;">${feedback.content}</td>
                                        </tr>
                                    <tbody>
                                </table>
                                <div style="width: 100%; margin-top: 40px; font-size: 14px; color: #666;">
                                    <div>파티원구함, © 2023 - ${new Date().getFullYear()}</div>
                                </div>
                            </div>
                        </div>
                    `, alternative: true },
                ]
            });
        } catch (err) {
            // 화면에 실패로 표시되도록 에러 응답 (자세한 내용은 로그에만 남김)
            console.error(err);
            throw createError({ status: 502, message: "메일을 발송하지 못했어요." });
        }
    }
});
