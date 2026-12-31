const FONT = "font-family: Pretendard, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', '맑은 고딕', Roboto, Helvetica, Arial, sans-serif;";

interface MailLayout {
  title: string,
  description: string,
  content: string,
  note?: string,
}

export const mailLayout = ({ title, description, content, note }: MailLayout) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #FFFFFF;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 480px; text-align: left; word-break: keep-all; overflow-wrap: anywhere; color: #333333; ${FONT}">
          <tr>
            <td style="font-size: 17px; line-height: 1.5; font-weight: 800; color: #F04452; ${FONT}">파티원구함</td>
          </tr>
          <tr>
            <td style="padding-top: 28px; font-size: 24px; line-height: 1.4; font-weight: 700; letter-spacing: -0.02em; color: #333333; ${FONT}">${title}</td>
          </tr>
          <tr>
            <td style="padding-top: 6px; font-size: 15px; line-height: 1.6; color: #666666; ${FONT}">${description}</td>
          </tr>
          <tr>
            <td style="padding-top: 28px; ${FONT}">${content}</td>
          </tr>
          <tr>
            <td style="padding-top: 32px; font-size: 13px; line-height: 1.6; color: #767676; ${FONT}">
              ${note ? `${note}<br/>` : ""}파티원구함 © 2023-${new Date().getFullYear()} 태돈
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;

export const mailButton = (href: string, text: string) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" bgcolor="#F04452" style="border-radius: 16px; background-color: #F04452;">
        <a href="${href}" target="_blank" style="display: block; padding: 14px 20px; border-radius: 16px; font-size: 16px; line-height: 1.5; font-weight: 600; text-decoration: none; color: #FFFFFF; ${FONT}">${text}</a>
      </td>
    </tr>
  </table>
`;

export const mailCard = (content: string) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td bgcolor="#F5F6F8" style="padding: 20px 24px; border-radius: 24px; font-size: 14px; line-height: 1.6; color: #666666; background-color: #F5F6F8; ${FONT}">${content}</td>
    </tr>
  </table>
`;
