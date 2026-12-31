<template>
  <NuxtLayout name="error">
    <main class="w-full min-h-svh px-5 flex flex-col justify-center items-center font-sans text-center leading-normal break-keep text-black-3">
      <div class="w-12 h-12 flex justify-center items-center rounded-2xl text-2xl text-red-f0 bg-red-fe">
        <Icon v-bind:name="content.icon"/>
      </div>
      <h1 class="mt-4 text-xl lg:text-2xl font-bold tracking-tight">{{ content.title }}</h1>
      <p class="mt-1.5 text-sm lg:text-[0.9375rem] text-gray-6">{{ content.text }}</p>
      <div class="w-full max-w-40 h-12 mt-6">
        <Button :click="goHome">홈으로 가기</Button>
      </div>
    </main>
  </NuxtLayout>
</template>

<script setup lang="ts">
  import type { NuxtError } from '#app';

  const props = defineProps<{ error?: NuxtError }>();

  const route = useRoute();

  const content = computed(() => {
    if ((props.error?.status ?? 404) !== 404) {
      return { icon: "lucide:circle-alert", title: "문제가 생겼어요", text: "잠시 후 다시 시도해 주세요." };
    }
    if (route.path.startsWith("/p/")) {
      return { icon: "lucide:calendar-x", title: "약속을 찾을 수 없어요", text: "삭제된 약속이거나 주소가 잘못되었어요." };
    }
    return { icon: "lucide:search-x", title: "페이지를 찾을 수 없어요", text: "주소가 올바른지 확인해 주세요." };
  });

  useSeoMeta({ title: () => `${content.value.title} - 파티원구함` });

  const goHome = () => clearError({ redirect: '/' });
</script>
