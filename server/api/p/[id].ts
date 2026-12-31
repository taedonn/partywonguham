import { createError, defineHandler, getRouterParam } from 'nuxt/server';
import { db } from '../../utils/firebase';
import { parsePostId, toPublicPost } from '../../utils/posts';
import { readEditKey } from '../../utils/editKey';
import type { Post } from '../../utils/posts';

export default defineHandler(async e => {
  const id = parsePostId(getRouterParam(e, 'id'));
  const snapshot = await db.collection("posts").doc(id).get();
  if (!snapshot.exists) {
    throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
  }
  return toPublicPost(snapshot.data() as Post, readEditKey(e, id));
});
