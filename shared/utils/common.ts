export const MAX_DATES = 31;
export const MAX_CAPACITY = 100;

export const FEEDBACK_CATEGORIES = ["일반 문의", "오류 제보", "알림 수신 불가", "개선·제안 사항", "이메일 정보 삭제"];

export function emailValidChk(email: string) {
  const emailPattern = /^[A-Za-z0-9_.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
  return emailPattern.test(email);
}

export const handleTimeArr = (startTime: number, endTime: number) =>
  Array.from({ length: endTime - startTime }, (_, i) => startTime + i);

