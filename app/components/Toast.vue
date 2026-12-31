<template>
  <Teleport to="body">
    <TransitionGroup
      name="toast"
      tag="ul"
      aria-live="polite"
      class="font-sans fixed z-40 inset-x-0 top-16 px-5 pt-3 flex flex-col items-center gap-2.5 pointer-events-none"
    >
      <li
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        class="max-w-md pl-3.5 pr-5 py-3 flex items-center gap-3 rounded-2xl text-sm font-semibold leading-normal break-keep text-white bg-[#2E3035] dark:bg-gray-d shadow-lg shadow-black/15"
      >
        <span
          v-bind:class="toast.status === 'success' ? 'text-red-f0 bg-white' : 'bg-red-f0'"
          class="shrink-0 w-6 h-6 flex justify-center items-center rounded-full"
        >
          <Icon v-if="toast.status === 'success'" name="lucide:check"/>
          <Icon v-else name="lucide:x"/>
        </span>
        {{ toast.text }}
      </li>
    </TransitionGroup>
  </Teleport>
</template>

<script setup lang="ts">
  import { useToastStore } from "~/stores/toast";
  const toastStore = useToastStore();
</script>

<style scoped>
  .toast-enter-from,
  .toast-leave-to {
    transform: translateY(-1rem) scale(0.96);
    opacity: 0;
  }

  .toast-enter-active,
  .toast-leave-active,
  .toast-move {
    transition: transform 0.3s ease, opacity 0.3s ease;
  }
</style>
