import { createError, defineHandler, getRouterParam, readBody } from 'nuxt/server';
import { db } from '../../../utils/firebase';
import { editPost, parsePostId, toPublicPost } from '../../../utils/posts';
import { notifyPost } from '../../../utils/alertEmail';
import { readEditKey } from '../../../utils/editKey';
import { limitByIp } from '../../../utils/rateLimit';
import type { Post } from '../../../utils/posts';

export default defineHandler(async e => {
  const id = parsePostId(getRouterParam(e, 'id'));
  const body = await readBody(e);
  await limitByIp(e, "edit");
  const key = readEditKey(e, id);
  const ref = db.collection("posts").doc(id);

  const { post, shouldNotify } = await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists) {
      throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
    }

    const current = snapshot.data() as Post;
    const { partywons, tables, shouldNotify } = editPost(current, body, key);
    const changes = { partywons, tables, email_sent: current.email_sent || shouldNotify };
    tx.update(ref, changes);
    return { post: { ...current, ...changes }, shouldNotify };
  });

  if (shouldNotify) await notifyPost(ref, post.emails);

  return toPublicPost(post, key);
});
