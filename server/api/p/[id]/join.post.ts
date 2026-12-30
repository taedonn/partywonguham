import { createError, defineHandler, getRouterParam, readBody } from 'nuxt/server';
import { db } from '../../../utils/firebase';
import { joinPost, parsePostId, toPublicPost } from '../../../utils/posts';
import { sendAlertEmail } from '../../../utils/alertEmail';
import { limitByIp } from '../../../utils/rateLimit';
import type { Post } from '../../../utils/posts';

/** 약속 참여 (이름, 가능한 시간 등록) */
export default defineHandler(async e => {
    const id = parsePostId(getRouterParam(e, 'id'));
    const body = await readBody(e);
    await limitByIp(e, "join");
    const ref = db.collection("posts").doc(id);

    // 동시에 참여해도 서로 덮어쓰지 않도록 트랜잭션 사용
    const { post, shouldNotify } = await db.runTransaction(async tx => {
        const snapshot = await tx.get(ref);
        if (!snapshot.exists) {
            throw createError({ status: 404, message: "약속을 찾을 수 없어요." });
        }

        const current = snapshot.data() as Post;
        const { partywons, tables, shouldNotify } = joinPost(current, body);
        const changes = { partywons, tables, email_sent: current.email_sent || shouldNotify };
        tx.update(ref, changes);
        return { post: { ...current, ...changes }, shouldNotify };
    });

    // 메일 발송에 실패해도 참여는 유지하고, 다음 참여 때 다시 시도
    if (shouldNotify) {
        try {
            await sendAlertEmail(post.emails, id);
        } catch (err) {
            console.error(err);
            await ref.update({ email_sent: false }).catch(console.error);
        }
    }

    return toPublicPost(post);
});
