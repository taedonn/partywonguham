import { db } from '../../utils/firebase';
import { parsePostId, toPublicPost } from '../../utils/posts';
import type { Post } from '../../utils/posts';

/** 약속 조회 */
export default defineEventHandler(async e => {
    const id = parsePostId(getRouterParam(e, 'id'));
    const snapshot = await db.collection("posts").doc(id).get();
    if (!snapshot.exists) {
        throw createError({ statusCode: 404, message: "약속을 찾을 수 없어요." });
    }
    return toPublicPost(snapshot.data() as Post);
});
