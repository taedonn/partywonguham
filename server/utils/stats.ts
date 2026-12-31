import { FieldValue } from "firebase-admin/firestore";
import { db } from "./firebase";

export interface Stats {
  posts?: number,
  joins?: number,
  feedbacks?: number,
  mail_failures?: number,
  cron_failures?: number,
  reported?: boolean,
}

export const DAY = 24 * 60 * 60 * 1000;
const KST = 9 * 60 * 60 * 1000;

export const WEEK = 7 * DAY;

export const getWeekStart = (time: number) => {
  const today = Math.floor((time + KST) / DAY) * DAY;
  const weekday = (new Date(today).getUTCDay() + 6) % 7;
  return today - weekday * DAY - KST;
}

export const statsRef = (weekStart: number) =>
  db.collection("stats").doc(new Date(weekStart + KST).toISOString().slice(0, 10));

export const addStat = async (name: "joins" | "feedbacks" | "mail_failures" | "cron_failures") => {
  try {
    await statsRef(getWeekStart(Date.now())).set({ [name]: FieldValue.increment(1) }, { merge: true });
  } catch (err) {
    console.error(err);
  }
}
