import { db } from "./firebase";

const MONTHS = 6;
const BATCH_SIZE = 500;

export const deleteExpiredEmails = async () => {
  const limit = new Date();
  limit.setMonth(limit.getMonth() - MONTHS);

  const posts = await db.collection("posts").where("allow_email", "==", true).select().get();
  const expired = posts.docs.filter(post => post.createTime.toMillis() <= limit.getTime());

  for (let i = 0; i < expired.length; i += BATCH_SIZE) {
    const batch = db.batch();
    expired.slice(i, i + BATCH_SIZE).forEach(post => {
      batch.update(post.ref, { emails: [], allow_email: false });
    });
    await batch.commit();
  }
}
