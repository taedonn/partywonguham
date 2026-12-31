<template>
  <label
    v-bind:for="id"
    class="group w-full min-h-14 px-4.5 py-3 relative flex items-center gap-3.5 rounded-2xl ring-inset duration-200 cursor-pointer select-none bg-gray-f lg:hover:bg-gray-e has-checked:ring-2 has-checked:ring-red-f0 has-checked:bg-red-fe lg:hover:has-checked:bg-red-fe has-focus-visible:ring-2 has-focus-visible:ring-red-fc"
  >
    <input
      v-on:change="e => emit('change', e)"
      v-bind:type="type"
      v-bind:name="name"
      v-bind:id="id"
      v-bind:value="value"
      v-bind:checked="checked"
      class="sr-only"
    />
    <Icon v-bind:name="icon" class="shrink-0 text-xl text-gray-6 group-has-checked:text-red-f0"/>
    <span class="text-sm lg:text-[0.9375rem] font-semibold">
      {{ label }}
      <span v-if="description" class="block mt-0.5 text-[0.8125rem] font-normal text-gray-6">{{ description }}</span>
    </span>
    <span class="w-5.5 h-5.5 ml-auto shrink-0 flex justify-center items-center rounded-full text-xs duration-200 text-white bg-gray-d group-has-checked:bg-red-f0">
      <Icon name="lucide:check"/>
    </span>
  </label>
</template>

<script setup lang="ts">
  defineProps<{
    type: "radio" | "checkbox",
    id: string,
    name?: string,
    value?: string,
    checked: boolean,
    icon: string,
    label: string,
    description?: string,
  }>();

  const emit = defineEmits<{ change: [e: Event] }>();
</script>
