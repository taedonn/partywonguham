import { defineHandler } from "nuxt/server";

/**
 * 보안 헤더
 * routeRules의 headers로 옮기지 말 것: Vercel 라우팅에 continue 없는 규칙이 생겨 페이지 연결이 끊길 수 있음
 */
const SECURITY_HEADERS = {
    // 다른 사이트가 iframe으로 끼워 넣는 것 방지
    "X-Frame-Options": "SAMEORIGIN",
    "X-Content-Type-Options": "nosniff",
    // 외부로 약속 링크 주소가 전달되지 않도록 함
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export default defineHandler(e => {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
        e.res.headers.set(name, value);
    }
});
