<template>
  <header class="fixed z-30 top-0 w-full h-16 px-5 flex justify-center bg-surface/90 backdrop-blur-md">
    <div class="max-w-3xl w-full flex justify-between items-center self-center">
      <NuxtLink v-on:click="closeMenu" to='/' class="relative z-10">
        <img src="/img/logo_text.svg" alt="파티원구함" class="h-6"/>
      </NuxtLink>
      <div class="flex items-center gap-4 lg:gap-3">
        <button
          v-on:click="toggleTheme"
          type="button"
          role="switch"
          v-bind:aria-checked="isDark"
          aria-label="다크모드"
          class="w-14 h-8 p-1 relative z-10 lg:order-last shrink-0 flex items-center rounded-full text-sm bg-gray-e"
        >
          <span class="w-6 h-6 absolute left-1 top-1 rounded-full shadow-sm duration-200 bg-surface dark:bg-gray-c dark:translate-x-6"></span>
          <span class="w-6 h-6 relative flex justify-center items-center duration-200 text-black-3 dark:text-gray-9">
            <Icon name="lucide:sun"/>
          </span>
          <span class="w-6 h-6 relative flex justify-center items-center duration-200 text-gray-9 dark:text-black-3">
            <Icon name="lucide:moon"/>
          </span>
        </button>
        <button
          v-on:click="isOpen = !isOpen"
          type="button"
          v-bind:aria-label="isOpen ? '메뉴 닫기' : '메뉴 열기'"
          v-bind:aria-expanded="isOpen"
          aria-controls="menu"
          class="lg:hidden w-6 h-4 relative z-10 flex flex-col justify-between"
        >
          <span v-bind:class="{ 'rotate-45 top-[44%]': isOpen }" class="block relative w-full h-0.5 rounded-full bg-black-3 duration-200"></span>
          <span v-bind:class="{ 'hidden': isOpen }" class="block w-full h-0.5 rounded-full bg-black-3"></span>
          <span v-bind:class="{ '-rotate-45 bottom-[42%]': isOpen }" class="block relative w-full h-0.5 rounded-full bg-black-3 duration-200"></span>
        </button>
        <ul id="menu" v-bind:class="isOpen ? 'flex' : 'hidden'" class="absolute lg:static w-full lg:w-auto h-[calc(100vh-4rem)] lg:h-auto left-0 top-16 px-5 lg:px-0 py-4 lg:py-0 lg:flex flex-col lg:flex-row lg:items-center gap-1 text-black-3 bg-surface lg:bg-transparent">
          <li v-for="menu in MENUS" :key="menu.path" v-bind:class="menu.class">
            <NuxtLink
              v-on:click="closeMenu"
              v-bind:to="menu.path"
              v-bind:class="[
                route.path === menu.path ? 'text-red-f0 lg:text-black-3' : 'lg:text-gray-6',
                menu.isMain ? 'lg:text-red-f0 lg:bg-red-fe' : 'lg:hover:bg-gray-f'
              ]"
              class="flex items-center gap-4 py-3 lg:px-3.5 lg:py-2 rounded-xl text-lg lg:text-sm font-semibold duration-200"
            >
              <span class="lg:hidden w-11 h-11 shrink-0 flex justify-center items-center rounded-2xl text-xl text-red-f0 bg-red-fe">
                <Icon v-bind:name="menu.icon"/>
              </span>
              {{ menu.name }}
              <Icon name="lucide:chevron-right" class="lg:hidden ml-auto text-xl text-gray-9"/>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </header>
  <div class="w-full h-16"></div>
</template>

<script setup lang="ts">
  const route = useRoute();
  const { isDark, toggleTheme } = useTheme();

  const MENUS = [
    { path: "/create", name: "약속 잡기", icon: "lucide:calendar-check", isMain: true, class: "lg:order-last" },
    { path: "/feedback", name: "피드백 및 문의", icon: "lucide:message-circle", isMain: false, class: "" },
    { path: "/privacy", name: "개인정보 처리방침", icon: "lucide:shield-check", isMain: false, class: "lg:hidden" },
  ];

  const isOpen = ref(false);

  const closeMenu = () => {
    isOpen.value = false;
  }

  const onEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeMenu();
  }

  watch(() => route.path, closeMenu);

  watch(isOpen, value => document.body.classList.toggle("overflow-hidden", value));

  onMounted(() => window.addEventListener("keydown", onEscape));

  onBeforeUnmount(() => {
    window.removeEventListener("keydown", onEscape);
    document.body.classList.remove("overflow-hidden");
  });
</script>
