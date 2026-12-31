<template>
  <footer class="pointer-events-none w-full h-36 lg:h-24 px-5 absolute left-0 bottom-0 z-30 flex justify-center items-center text-sm text-gray-6">
    <div class="pointer-events-auto w-full max-w-3xl flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">
      <div class="flex items-center gap-2.5">
        <img src="/img/logo.svg" alt="파티원구함 아이콘" class="w-6"/>
        <div class="font-bold text-black-3">파티원구함</div>
        <div>© 2023-{{ date.getFullYear() }} 태돈</div>
      </div>
      <div class="flex items-center gap-5 font-medium">
        <NuxtLink to='/privacy' class="flex items-center gap-1.5 duration-200 lg:hover:text-red-f0">
          <Icon name="lucide:shield-check" class="text-base"/>
          개인정보 처리방침
        </NuxtLink>
        <NuxtLink to='https://github.com/taedonn/partywonguham' target="_blank" rel="noopener" class="flex items-center gap-1.5 duration-200 lg:hover:text-red-f0">
          <Icon name="lucide:github" class="text-base"/>
          깃허브
        </NuxtLink>
      </div>
    </div>
  </footer>
  <div class="w-full h-36 lg:h-24"></div>
</template>

<script setup lang="ts">
  const date = new Date();
</script>
