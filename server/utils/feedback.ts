import { emailValidChk } from "../../utils/common";

const CATEGORIES = ["일반 문의", "오류 제보", "알림 수신 불가", "개선·제안 사항", "이메일 정보 삭제"];
const MAX_TITLE = 20;
const MAX_CONTENT = 5000;

const badRequest = (message: string) => createError({ statusCode: 400, message });

/** 메일 HTML에 태그가 삽입되지 않도록 특수문자 변환 */
export const escapeHtml = (text: string) => text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** 문의 요청 검사 후 메일 HTML에 넣어도 안전한 값으로 변환 */
export const parseFeedback = (body: any) => {
    const { email, category, title, content = "" } = body;

    if (typeof email !== "string" || email.length > 254 || !emailValidChk(email)) {
        throw badRequest("이메일 형식이 올바르지 않아요.");
    }
    if (!CATEGORIES.includes(category)) {
        throw badRequest("카테고리를 선택해 주세요.");
    }
    if (typeof title !== "string" || title.trim() === "" || title.length > MAX_TITLE) {
        throw badRequest(`제목은 ${MAX_TITLE}자 이내로 입력해 주세요.`);
    }
    if (typeof content !== "string" || content.length > MAX_CONTENT) {
        throw badRequest(`문의 내용은 ${MAX_CONTENT}자 이내로 입력해 주세요.`);
    }

    return {
        email: escapeHtml(email),
        category: escapeHtml(category),
        title: escapeHtml(title),
        content: escapeHtml(content),
    };
}
