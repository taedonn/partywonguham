import { useRuntimeConfig } from 'nuxt/server';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const config = useRuntimeConfig();

const getCredential = () => {
    try {
        return cert(config.firebaseServiceAccountKey);
    } catch {
        // 원본 에러 메시지에 키 내용이 들어 있으므로 응답과 로그 어디에도 남기지 않음
        throw new Error("Firebase 서비스 계정 키 설정이 올바르지 않습니다. NUXT_FIREBASE_SERVICE_ACCOUNT_KEY 값을 확인하세요.");
    }
}

const app = initializeApp({
    credential: getCredential()
});

export const db = getFirestore(app);