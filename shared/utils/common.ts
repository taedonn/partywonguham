export const FEEDBACK_CATEGORIES = ["일반 문의", "오류 제보", "알림 수신 불가", "개선·제안 사항", "이메일 정보 삭제"];

export function emailValidChk(email: string) {
    const emailPattern = /^[A-Za-z0-9_.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
    return emailPattern.test(email);
}

/** 시간 배열에 저장(1시간 단위) */
export function handleTimeArr (startTime: number, endTime: number) {
    let arr: number[] = [];
    let diff = endTime - startTime;
    let time = startTime;
    for (let i = 0; i < diff; i++) {
        arr.push(time + i);
    }
    return arr;
}

/** 시간 배열에 저장(30분 단위) */
export function handleTimeBlockArr (startTime: number, endTime: number) {
    let arr: number[] = [];
    let diff = endTime - startTime;
    let time = startTime;
    for (let i = 0; i < diff; i++) {
        arr.push(time + i);
        arr.push(time + i + 0.5);
    }
    return arr;
}