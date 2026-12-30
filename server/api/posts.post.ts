import { defineHandler, readBody } from "nuxt/server";
import { db } from "../utils/firebase";
import { buildPost } from "../utils/posts";
import { limitByIp } from "../utils/rateLimit";

export default defineHandler(async e => {
    const post = buildPost(await readBody(e));
    await limitByIp(e, "create");
    const ref = await db.collection("posts").add(post);
    return { id: ref.id };
});
