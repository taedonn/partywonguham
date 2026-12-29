import { db } from "../utils/firebase";
import { buildPost } from "../utils/posts";

/** 약속 생성 */
export default defineEventHandler(async e => {
    const post = buildPost(await readBody(e));
    const ref = await db.collection("posts").add(post);
    return { id: ref.id };
});
