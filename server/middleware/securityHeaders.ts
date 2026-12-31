import { defineHandler } from "nuxt/server";

/** routeRules의 headers로 옮기지 말 것 */
const SECURITY_HEADERS = {
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export default defineHandler(e => {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    e.res.headers.set(name, value);
  }
});
