import { createError } from "nuxt/server";
import type { Partywon, Table } from "#shared/types/partywon";
import { emailValidChk, handleTimeBlockArr } from "#shared/utils/common";

export interface Post {
    title: string,
    dates: string[],
    end_date: number,
    start_time: number,
    end_time: number,
    emails: string[],
    email_sent: boolean,
    allow_email: boolean,
    partywons: Partywon[],
    tables: (Omit<Table, "date"> & { date: string })[],
    capacity: number,
    allow_capacity: boolean,
}

const MAX_TEXT = 20;
const MAX_DATES = 100;
const MAX_CAPACITY = 1000;

const badRequest = (message: string) => createError({ status: 400, message });

/** 문서 ID 검사 (다른 경로 접근 방지) */
export const parsePostId = (id: unknown): string => {
    if (typeof id !== "string" || !/^[A-Za-z0-9]{1,64}$/.test(id)) {
        throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
    }
    return id;
}

/** 브라우저에 보내도 되는 값만 추림 (이메일 관련 값 제외) */
export const toPublicPost = (post: Post) => ({
    title: post.title,
    dates: post.dates,
    start_time: post.start_time,
    end_time: post.end_time,
    partywons: post.partywons,
    tables: post.tables,
    capacity: post.capacity,
    allow_capacity: post.allow_capacity,
});

/** 약속 생성 요청 검사 후 저장할 문서 생성 */
export const buildPost = (body: any): Post => {
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    if (title.length > MAX_TEXT) throw badRequest("제목은 20자 이내로 적어주세요.");

    // "Tue Mar 5 2024" 형식만 허용
    const isDate = (date: unknown) => typeof date === "string"
        && /^[A-Z][a-z]{2} [A-Z][a-z]{2} \d{1,2} \d{4}$/.test(date)
        && !Number.isNaN(Date.parse(date));
    if (!Array.isArray(body?.dates) || body.dates.length === 0 || !body.dates.every(isDate)) {
        throw badRequest("날짜를 올바르게 선택해 주세요.");
    }
    const dates = [...new Set<string>(body.dates)].sort((a, b) => Date.parse(a) - Date.parse(b));
    if (dates.length > MAX_DATES) throw badRequest(`날짜는 ${MAX_DATES}일까지 선택할 수 있어요.`);

    const { start_time, end_time } = body;
    if (!Number.isInteger(start_time) || !Number.isInteger(end_time) || start_time < 0 || end_time > 24 || start_time >= end_time) {
        throw badRequest("시간대를 올바르게 입력해 주세요.");
    }

    const allow_capacity = body.allow_capacity === true;
    if (allow_capacity && (!Number.isInteger(body.capacity) || body.capacity < 1 || body.capacity > MAX_CAPACITY)) {
        throw badRequest(`인원수는 1명부터 ${MAX_CAPACITY}명까지 설정할 수 있어요.`);
    }

    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (email !== "" && (email.length > 254 || !emailValidChk(email))) {
        throw badRequest("이메일 형식이 올바르지 않아요.");
    }

    return {
        title: title === "" ? "제목없음" : title,
        dates,
        end_date: Date.parse(dates[dates.length - 1]!),
        start_time,
        end_time,
        emails: email === "" ? [] : [email],
        email_sent: false,
        allow_email: allow_capacity && email !== "",
        partywons: [],
        tables: dates.map(date => ({
            date,
            times: handleTimeBlockArr(start_time, end_time).map(time => ({ time, selected: [] })),
        })),
        capacity: allow_capacity ? body.capacity : 0,
        allow_capacity,
    };
}

/** 참여 요청 검사 후 변경할 값 계산. times는 날짜별로 선택한 시간 배열 */
export const joinPost = (post: Post, body: any) => {
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    if (name === "") throw badRequest("이름은 빈칸으로 남길 수 없어요.");
    if (name.length > MAX_TEXT) throw badRequest("이름은 20자 이내로 적어주세요.");
    if (post.partywons.some(partywon => partywon.name === name)) {
        throw createError({ status: 409, message: "중복된 이름은 사용할 수 없어요." });
    }

    const times: unknown = body.times;
    if (!Array.isArray(times) || times.length !== post.tables.length || !times.every(Array.isArray)) {
        throw badRequest("가능한 시간대를 선택해 주세요.");
    }

    let count = 0;
    let isFull = false;
    const tables = post.tables.map((table, i) => ({
        ...table,
        times: table.times.map(slot => {
            if (!times[i]!.includes(slot.time)) return slot;
            const selected = [...slot.selected, name];
            count++;
            if (selected.length >= post.capacity) isFull = true;
            return { ...slot, selected };
        }),
    }));
    if (count === 0) throw badRequest("가능한 시간대를 선택해 주세요.");

    return {
        partywons: [...post.partywons, { name }],
        tables,
        // 인원이 처음 모였을 때만 알림 메일 발송
        shouldNotify: isFull && post.allow_capacity && post.allow_email && !post.email_sent,
    };
}
