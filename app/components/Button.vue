<template>
  <button
    v-on:click="click?.()"
    class="w-full h-full p-2 flex justify-center items-center gap-2.5 shrink-0 rounded-2xl border-2 text-[0.9375rem] font-semibold outline-hidden duration-200 bg-red-f0 border-red-f0 text-white lg:active:bg-red-d2 lg:active:border-red-d2"
  >
    <div v-if="isLoading" class="loader w-5 h-5 border-2 border-white"></div>
    <slot v-else></slot>
  </button>
</template>

<script setup lang="ts">
  defineProps<{
    isLoading?: boolean,
    click?: () => void,
  }>();
</script>

<style>
  .loader {
    border-style: solid;
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1s linear infinite;
  }
  @keyframes rotation {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  } 
</style>
