import { useRuntimeConfig } from 'nuxt/server';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const config = useRuntimeConfig();

const getCredential = () => {
  try {
    return cert(config.firebaseServiceAccountKey);
  } catch {
    throw new Error("Firebase 서비스 계정 키 설정이 올바르지 않습니다. NUXT_FIREBASE_SERVICE_ACCOUNT_KEY 값을 확인하세요.");
  }
}

const app = initializeApp({
  credential: getCredential()
});

export const db = getFirestore(app);