<template>
  <span
    aria-hidden="true"
    class="absolute right-full top-1/2 -translate-y-1/2 z-10 mr-2 px-3 py-2 rounded-xl text-xs font-semibold leading-none tracking-normal whitespace-nowrap pointer-events-none text-white bg-[#2E3035] dark:bg-gray-d shadow-lg shadow-black/15 opacity-0 translate-x-1 transition-[opacity,translate] duration-200 group-hover/tip:opacity-100 group-hover/tip:translate-x-0 group-focus-visible/tip:opacity-100 group-focus-visible/tip:translate-x-0 group-has-focus-visible/tip:opacity-100 group-has-focus-visible/tip:translate-x-0"
  >
    <slot></slot>
  </span>
</template>
