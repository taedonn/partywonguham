import { db } from "../utils/firebase";
import { buildPost } from "../utils/posts";
import { limitByIp } from "../utils/rateLimit";

/** 약속 생성 */
export default defineEventHandler(async e => {
    const post = buildPost(await readBody(e));
    await limitByIp(e, "create");
    const ref = await db.collection("posts").add(post);
    return { id: ref.id };
});
