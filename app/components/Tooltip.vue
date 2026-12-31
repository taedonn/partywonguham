<template>
  <div
    id="tooltip"
    class="fixed z-20 right-0 bottom-0 pr-5 pb-5 pointer-events-none"
  >
    <button
      v-on:click="goToTop"
      type="button"
      aria-label="맨 위로 가기"
      id="go-up-btn"
      v-bind:style="{ '--lift': `${Math.max(bottomBarTop - 8, 0)}px` }"
      class="pointer-events-auto max-lg:mb-(--lift) w-10 h-10 flex justify-center items-center rounded-full text-lg translate-x-16 opacity-0 invisible transition-[translate,opacity,visibility,background-color] duration-200 bg-red-f0 lg:active:bg-red-d2 text-white"
    >
      <Icon name="lucide:chevron-up"/>
    </button>
  </div>
</template>

<script setup lang="ts">
  const bottomBarTop = useBottomBarTop();

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const onGlobalScroll = () => {
    const el = document.getElementById("go-up-btn") as HTMLButtonElement;
    const tooltip = document.getElementById("tooltip") as HTMLDivElement;
    const footer = document.getElementsByTagName("footer")[0];
    const windowBottom = window.scrollY + window.innerHeight;

    const isLifted = bottomBarTop.value > 0 && window.innerWidth < 1024;

    if (!isLifted && windowBottom >= (document.body.offsetHeight - (footer?.offsetHeight ?? 0))) {
      tooltip.classList.remove("fixed", "bottom-0");
      tooltip.classList.add("absolute", "bottom-36", "lg:bottom-24");
    } else {
      tooltip.classList.remove("absolute", "bottom-36", "lg:bottom-24");
      tooltip.classList.add("fixed", "bottom-0");
    }

    if (window.innerHeight <= window.scrollY) {
      el.classList.remove("translate-x-16", "opacity-0", "invisible");
    } else {
      el.classList.add("translate-x-16", "opacity-0", "invisible");
    }
  }

  onMounted(() => {
    window.addEventListener("scroll", onGlobalScroll);
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", onGlobalScroll);
  });
</script>