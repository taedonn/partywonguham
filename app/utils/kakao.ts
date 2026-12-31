interface KakaoSdk {
  init: (key: string) => void,
  isInitialized: () => boolean,
  Share: { sendDefault: (settings: object) => unknown },
}

declare global {
  interface Window { Kakao?: KakaoSdk }
}

const SDK_URL = "https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js";
const SDK_INTEGRITY = "sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj";

let loading: Promise<KakaoSdk> | undefined;

export const loadKakao = (key: string) => loading ??= new Promise<KakaoSdk>((resolve, reject) => {
  const script = document.createElement("script");
  script.src = SDK_URL;
  script.integrity = SDK_INTEGRITY;
  script.crossOrigin = "anonymous";
  script.onload = () => {
    const kakao = window.Kakao;
    if (!kakao) return reject(new Error("Kakao SDK not found"));
    if (!kakao.isInitialized()) kakao.init(key);
    resolve(kakao);
  };
  script.onerror = () => {
    script.remove();
    reject(new Error("Kakao SDK load failed"));
  };
  document.head.append(script);
}).catch(err => {
  loading = undefined;
  throw err;
});
