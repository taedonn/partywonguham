import { createError } from "nuxt/server";
import type { Partywon, Table } from "#shared/types/partywon";
import { emailValidChk, handleTimeArr, MAX_CAPACITY, MAX_DATES } from "#shared/utils/common";

interface StoredPartywon extends Partywon {
  key?: string,
}

export interface Post {
  title: string,
  dates: string[],
  end_date: number,
  created_at?: number,
  start_time: number,
  end_time: number,
  emails: string[],
  email_sent: boolean,
  allow_email: boolean,
  partywons: StoredPartywon[],
  tables: (Omit<Table, "date"> & { date: string })[],
  capacity: number,
  allow_capacity: boolean,
}

const MAX_TEXT = 20;
const MAX_BYTES = 1_000_000;
const DAY = 24 * 60 * 60 * 1000;

const badRequest = (message: string) => createError({ status: 400, message });

export const parsePostId = (id: unknown): string => {
  if (typeof id !== "string" || !/^[A-Za-z0-9]{1,64}$/.test(id)) {
    throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
  }
  return id;
}

const toHourlyTables = (tables: Post["tables"]): Post["tables"] => tables.map(table => ({
  ...table,
  times: table.times.filter(({ time }) => Number.isInteger(time)).map(slot => {
    const half = table.times.find(({ time }) => time === slot.time + 0.5);
    return half ? { ...slot, selected: slot.selected.filter(name => half.selected.includes(name)) } : slot;
  }),
}));

export const toPublicPost = (post: Post, key: string | null) => ({
  title: post.title,
  dates: post.dates,
  start_time: post.start_time,
  end_time: post.end_time,
  partywons: post.partywons.map(({ name }) => ({ name })),
  mine: key ? post.partywons.filter(partywon => partywon.key === key).map(({ name }) => name) : [],
  tables: toHourlyTables(post.tables),
  capacity: post.capacity,
  allow_capacity: post.allow_capacity,
});

export const buildPost = (body: any): Post => {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (title.length > MAX_TEXT) throw badRequest("제목은 20자 이내로 적어주세요.");

  const isDate = (date: unknown) => typeof date === "string"
    && /^[A-Z][a-z]{2} [A-Z][a-z]{2} \d{1,2} \d{4}$/.test(date)
    && !Number.isNaN(Date.parse(date));
  if (!Array.isArray(body?.dates) || body.dates.length === 0 || !body.dates.every(isDate)) {
    throw badRequest("날짜를 올바르게 선택해 주세요.");
  }
  const dates = [...new Set<string>(body.dates)].sort((a, b) => Date.parse(a) - Date.parse(b));
  if (dates.length > MAX_DATES) throw badRequest(`날짜는 ${MAX_DATES}일까지 선택할 수 있어요.`);
  if (Date.parse(dates[0]!) < Date.now() - 2 * DAY) throw badRequest("오늘 이후의 날짜를 선택해 주세요.");
  if (Date.parse(dates[dates.length - 1]!) > Date.now() + 368 * DAY) throw badRequest("날짜는 1년 이내로 선택해 주세요.");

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
    title,
    dates,
    end_date: Date.parse(dates[dates.length - 1]!),
    created_at: Date.now(),
    start_time,
    end_time,
    emails: email === "" ? [] : [email],
    email_sent: false,
    allow_email: allow_capacity && email !== "",
    partywons: [],
    tables: dates.map(date => ({
      date,
      times: handleTimeArr(start_time, end_time).map(time => ({ time, selected: [] })),
    })),
    capacity: allow_capacity ? body.capacity : 0,
    allow_capacity,
  };
}

const addPartywon = (post: Post, body: any, key: string) => {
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
  const tables = post.tables.map((table, i) => ({
    ...table,
    times: table.times.map(slot => {
      if (!times[i]!.includes(Math.floor(slot.time))) return slot;
      count++;
      return { ...slot, selected: [...slot.selected, name] };
    }),
  }));
  if (count === 0) throw badRequest("가능한 시간대를 선택해 주세요.");

  const partywons = [...post.partywons, { name, key }];
  if (Buffer.byteLength(JSON.stringify([partywons, tables])) > MAX_BYTES) {
    throw badRequest("이 약속에는 더 이상 저장할 수 없어요. 선택한 시간을 줄여 주세요.");
  }

  const isFull = toHourlyTables(tables).some((table, i) =>
    table.times.some(({ time, selected }) => times[i]!.includes(time) && selected.length >= post.capacity)
  );

  return {
    partywons,
    tables,
    shouldNotify: isFull && post.allow_capacity && post.allow_email && !post.email_sent,
  };
}

export const joinPost = (post: Post, body: any, key: string) => {
  const limit = Math.max(MAX_CAPACITY, post.capacity);
  if (post.partywons.length >= limit) throw badRequest(`한 약속에는 ${limit}명까지 참여할 수 있어요.`);
  return addPartywon(post, body, key);
}

export const leavePost = (post: Post, body: any, key: string | null) => {
  const names = post.partywons
    .filter(partywon => key && partywon.key === key && (body?.all === true || partywon.name === body?.target))
    .map(({ name }) => name);
  if (names.length === 0) {
    throw createError({ status: 403, message: "참여한 브라우저에서만 수정할 수 있어요." });
  }
  return {
    partywons: post.partywons.filter(({ name }) => !names.includes(name)),
    tables: post.tables.map(table => ({
      ...table,
      times: table.times.map(slot => ({ ...slot, selected: slot.selected.filter(name => !names.includes(name)) })),
    })),
  };
}

export const editPost = (post: Post, body: any, key: string | null) =>
  addPartywon({ ...post, ...leavePost(post, { target: body?.target }, key) }, body, key!);
