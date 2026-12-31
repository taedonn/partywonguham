import { createError, defineHandler, getRouterParam, readBody } from 'nuxt/server';
import { db } from '../../../utils/firebase';
import { leavePost, parsePostId, toPublicPost } from '../../../utils/posts';
import { deleteEditCookie, readEditKey } from '../../../utils/editKey';
import { limitByIp } from '../../../utils/rateLimit';
import type { Post } from '../../../utils/posts';

export default defineHandler(async e => {
  const id = parsePostId(getRouterParam(e, 'id'));
  const body = await readBody(e);
  await limitByIp(e, "edit");
  const key = readEditKey(e, id);
  const ref = db.collection("posts").doc(id);

  const post = await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists) {
      throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
    }

    const current = snapshot.data() as Post;
    const changes = leavePost(current, body, key);
    tx.update(ref, changes);
    return { ...current, ...changes };
  });

  const result = toPublicPost(post, key);
  if (result.mine.length === 0) deleteEditCookie(e, id);
  return result;
});
