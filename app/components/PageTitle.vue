<template>
  <div class="flex items-center gap-3 lg:gap-3.5">
    <div class="shrink-0 w-10 h-10 lg:w-12 lg:h-12 flex justify-center items-center rounded-xl lg:rounded-2xl text-xl lg:text-2xl text-red-f0 bg-red-fe">
      <Icon v-bind:name="icon"/>
    </div>
    <div class="min-w-0">
      <h2 class="text-xl lg:text-2xl font-bold leading-snug lg:leading-snug tracking-tight wrap-anywhere">{{ title }}</h2>
      <p v-if="$slots.default" class="mt-0.5 text-[0.8125rem] lg:text-sm text-gray-6"><slot></slot></p>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    icon: string,
    title: string,
  }>();
</script>
