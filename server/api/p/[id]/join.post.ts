import { createError, defineHandler, getRouterParam, readBody } from 'nuxt/server';
import { db } from '../../../utils/firebase';
import { joinPost, parsePostId, toPublicPost } from '../../../utils/posts';
import { notifyPost } from '../../../utils/alertEmail';
import { createEditKey, saveEditCookie } from '../../../utils/editKey';
import { limitByIp } from '../../../utils/rateLimit';
import { addStat } from '../../../utils/stats';
import type { Post } from '../../../utils/posts';

export default defineHandler(async e => {
  const id = parsePostId(getRouterParam(e, 'id'));
  const body = await readBody(e);
  await limitByIp(e, "join");
  const { token, key } = createEditKey(e, id);
  const ref = db.collection("posts").doc(id);

  const { post, shouldNotify } = await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists) {
      throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
    }

    const current = snapshot.data() as Post;
    const { partywons, tables, shouldNotify } = joinPost(current, body, key);
    const changes = { partywons, tables, email_sent: current.email_sent || shouldNotify };
    tx.update(ref, changes);
    return { post: { ...current, ...changes }, shouldNotify };
  });

  await addStat("joins");
  if (shouldNotify) await notifyPost(ref, post.emails);

  saveEditCookie(e, id, token, post.end_date);
  return toPublicPost(post, key);
});
