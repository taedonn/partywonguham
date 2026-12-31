import { db } from "./firebase";

const DAYS = 30;
const BATCH_SIZE = 500;

export const deleteExpiredPosts = async () => {
  const limit = Date.now() - DAYS * 24 * 60 * 60 * 1000;
  const { docs } = await db.collection("posts").where("end_date", "<=", limit).select().get();

  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const batch = db.batch();
    docs.slice(i, i + BATCH_SIZE).forEach(post => { batch.delete(post.ref); });
    await batch.commit();
  }
}
