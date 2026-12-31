<template>
  <dialog
    ref="dialog"
    v-on:click="onBackdropClick"
    aria-labelledby="share-title"
    class="w-full max-w-none lg:max-w-105 mx-auto mt-auto mb-0 lg:my-auto p-0 rounded-t-3xl lg:rounded-3xl font-sans leading-normal break-keep text-black-3 bg-surface dark:bg-gray-f shadow-xl shadow-black/15 backdrop:bg-black/50 open:transition-[opacity,translate] open:duration-200 starting:open:opacity-0 starting:open:translate-y-4"
  >
    <div v-if="url" class="px-5 lg:px-6 pt-5 lg:pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div class="flex justify-between items-center">
        <h2 id="share-title" class="text-lg font-bold">약속 공유하기</h2>
        <button v-on:click="close" type="button" aria-label="닫기" class="w-11 h-11 -mr-2.5 flex justify-center items-center rounded-2xl text-xl text-gray-6 duration-200 lg:hover:bg-gray-f dark:lg:hover:bg-gray-d">
          <Icon name="lucide:x"/>
        </button>
      </div>

      <ul class="mt-4 grid grid-cols-3 lg:grid-flow-col lg:grid-cols-none lg:auto-cols-fr gap-y-5">
        <li v-for="target in targets" :key="target.id">
          <component
            :is="target.href ? 'a' : 'button'"
            v-bind="target.href ? { href: target.href, target: target.isWeb ? '_blank' : undefined, rel: 'noopener' } : { type: 'button' }"
            v-on:click="target.onClick ? target.onClick() : close()"
            class="group w-full flex flex-col items-center gap-2 text-[0.8125rem] font-medium"
          >
            <span v-bind:class="target.color" class="w-14 h-14 flex justify-center items-center rounded-full text-2xl duration-200 lg:group-hover:-translate-y-0.5">
              <svg v-if="target.id === 'kakao'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-7 h-7">
                <path d="M12 3.5C6.5 3.5 2 7 2 11.3c0 2.8 1.9 5.2 4.7 6.6l-.9 3.3c-.1.4.3.7.6.5l3.9-2.6c.6.1 1.1.1 1.7.1 5.5 0 10-3.5 10-7.9S17.5 3.5 12 3.5z"/>
              </svg>
              <svg v-else-if="target.id === 'line'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-8 h-8">
                <path d="M12 3C6.5 3 2 6.6 2 11.100c0 4 3.5 7.3 8.3 7.9.8.2.7.6.6 1.200l-.2 1.200c0 .4-.3 1.4 1.2.8 1.5-.6 8.1-4.8 9.4-8.1.5-1 .7-2 .7-3C22 6.6 17.5 3 12 3z"/>
                <text x="12" y="13.2" text-anchor="middle" font-size="5.6" font-weight="800" class="fill-[#06C755]">LINE</text>
              </svg>
              <svg v-else-if="target.id === 'band'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" aria-hidden="true" class="w-7 h-7">
                <path d="M7 4v10.5"/>
                <circle cx="12" cy="14.5" r="5"/>
              </svg>
              <Icon v-else-if="target.id === 'sms'" name="lucide:message-square-text"/>
              <Icon v-else-if="target.id === 'email'" name="lucide:mail"/>
              <Icon v-else name="lucide:ellipsis"/>
            </span>
            {{ target.name }}
          </component>
        </li>
      </ul>

      <div class="mt-6 p-1.5 pl-4 flex items-center gap-2 rounded-2xl bg-gray-f dark:bg-gray-e">
        <p class="min-w-0 flex-1 truncate text-sm text-gray-6">{{ url.replace(/^https?:\/\//, "") }}</p>
        <button v-on:click="copyLink" type="button" class="h-10 px-4 shrink-0 flex items-center gap-1.5 rounded-xl text-sm font-semibold text-white bg-red-f0 duration-200 lg:active:bg-red-d2">
          <Icon name="lucide:copy"/>
          링크 복사
        </button>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
  import { useToastStore } from '~/stores/toast';

  interface Target {
    id: string,
    name: string,
    color: string,
    href?: string,
    isWeb?: boolean,
    onClick?: () => void,
  }

  const props = defineProps<{
    title: string,
    description: string,
    path: string,
  }>();

  const toastStore = useToastStore();
  const { kakaoJsKey } = useRuntimeConfig().public;
  const ogImage = "https://partywon.taedonn.com/img/share.png";

  const dialog = useTemplateRef<HTMLDialogElement>("dialog");

  const url = ref("");
  const isPhone = ref(false);
  const canShare = ref(false);

  const targets = computed(() => {
    const link = encodeURIComponent(url.value);
    const title = encodeURIComponent(props.title);
    const body = encodeURIComponent(`${props.title}\n${props.description}\n${url.value}`);
    const gray = "bg-gray-f dark:bg-gray-d";

    const list: (Target | false)[] = [
      { id: "kakao", name: "카카오톡", color: "bg-[#FEE500] text-[#191919]", onClick: shareKakao },
      { id: "line", name: "라인", color: "bg-[#06C755] text-white", href: `https://social-plugins.line.me/lineit/share?url=${link}`, isWeb: true },
      { id: "band", name: "밴드", color: "bg-[#00C73C] text-white", href: `https://band.us/plugin/share?body=${body}&route=${encodeURIComponent(location.host)}`, isWeb: true },
      isPhone.value && { id: "sms", name: "문자", color: gray, href: `sms:?&body=${body}` },
      { id: "email", name: "이메일", color: gray, href: `mailto:?subject=${title}&body=${body}` },
      canShare.value && { id: "more", name: "더보기", color: gray, onClick: shareMore },
    ];
    return list.filter(target => target !== false);
  });

  const open = () => {
    url.value = location.origin + props.path;
    isPhone.value = /Android|iPhone|iPod/i.test(navigator.userAgent);
    canShare.value = typeof navigator.share === "function";
    dialog.value?.showModal();
    loadKakao(kakaoJsKey).catch(() => {});
  }

  const close = () => dialog.value?.close();

  const onBackdropClick = (e: MouseEvent) => {
    if (e.target === dialog.value) close();
  }

  const shareKakao = async () => {
    const link = { mobileWebUrl: url.value, webUrl: url.value };
    try {
      const kakao = await loadKakao(kakaoJsKey);
      await kakao.Share.sendDefault({
        objectType: "feed",
        content: { title: props.title, description: props.description, imageUrl: ogImage, imageWidth: 2000, imageHeight: 1000, link },
        buttons: [{ title: "시간 선택하기", link }],
      });
      close();
    } catch (err) {
      console.log(err);
      close();
      toastStore.error({ text: "카카오톡을 열지 못했어요. 링크를 복사해서 보내 주세요." });
    }
  }

  const shareMore = async () => {
    close();
    try {
      await navigator.share({ title: props.title, text: props.description, url: url.value });
    } catch (err) {
      if ((err as Error).name !== "AbortError") toastStore.error({ text: "공유 창을 열지 못했어요. 링크를 복사해서 보내 주세요." });
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url.value);
      toastStore.success({ text: "링크가 복사되었어요." });
    } catch {
      toastStore.error({ text: "복사하지 못했어요. 주소창의 링크를 복사해 주세요." });
    }
    close();
  }

  defineExpose({ open });
</script>
