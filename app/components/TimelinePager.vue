<template>
  <div class="w-full rounded-3xl bg-gray-f">
    <div class="min-h-13 px-4 lg:px-6 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-gray-e">
      <div class="flex items-center gap-2 text-[0.9375rem] lg:text-base font-bold">
        <Icon name="lucide:calendar-days" class="shrink-0 text-lg text-red-f0"/>
        {{ period }}
      </div>
      <div v-if="weeks.length > 1" class="ml-auto lg:ml-0 lg:order-last -mr-2 shrink-0 flex gap-1">
        <button
          v-on:click="move(-1)"
          type="button"
          aria-label="이전 날짜"
          class="w-8 h-8 flex justify-center items-center rounded-xl text-lg bg-surface lg:hover:bg-gray-e duration-200"
        >
          <Icon name="lucide:chevron-left"/>
        </button>
        <button
          v-on:click="move(1)"
          type="button"
          aria-label="다음 날짜"
          class="w-8 h-8 flex justify-center items-center rounded-xl text-lg bg-surface lg:hover:bg-gray-e duration-200"
        >
          <Icon name="lucide:chevron-right"/>
        </button>
      </div>
      <div v-if="$slots.legend" v-bind:class="{ 'max-lg:w-full': weeks.length > 1 }" class="ml-auto"><slot name="legend"></slot></div>
    </div>
    <div
      v-for="week, weekNo in weeks"
      v-show="weekNo === active"
      :key="weekNo"
      v-bind:style="{ '--days': week.length }"
      v-bind:class="{ 'lg:max-w-[calc(7rem+var(--days)*15rem)]': week.length > 1 }"
      class="px-3 lg:px-6 pt-4 lg:pt-5 pb-3 lg:pb-5 mx-auto"
    >
      <div class="mb-2 pl-13 lg:pl-16 flex">
        <div v-for="day in week" class="flex-1 min-w-0 flex flex-col items-center gap-0.5 select-none">
          <div v-bind:class="day.date.getDay() === 0 || day.date.getDay() === 6 ? 'text-red-f0' : 'text-gray-6'" class="text-xs">{{ day.date.toLocaleDateString("ko", { weekday: "short" }) }}</div>
          <div class="text-xs lg:text-[0.9375rem] tracking-tight lg:tracking-normal font-bold">{{ (day.date.getMonth() + 1) + "." + day.date.getDate() }}</div>
        </div>
      </div>
      <div class="flex">
        <div class="w-13 lg:w-16 shrink-0">
          <div v-for="hour, i in hours" class="h-10 pt-2.5 pr-2 lg:pr-3 text-right text-[0.6875rem] lg:text-xs whitespace-nowrap text-gray-6 select-none">
            <span v-if="i === 0 || hour === 12" class="font-semibold">{{ formatTime(hour) }}</span>
            <template v-else>{{ hour % 12 || 12 }}시</template>
          </div>
        </div>
        <div v-for="day, dayNo in week" class="flex-1 min-w-0 px-0.5 lg:px-1">
          <slot :day="day" :dayNo="weekNo * 7 + dayNo" :isSingle="week.length === 1"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Table } from '#shared/types/partywon';

  const props = defineProps<{
    weeks: Table[][],
    hours: number[],
  }>();

  const active = ref(0);

  const move = (step: number) => {
    active.value = (active.value + step + props.weeks.length) % props.weeks.length;
  }

  const period = computed(() => {
    const week = props.weeks[active.value]!;
    const start = week[0]!.date;
    const end = week[week.length - 1]!.date;
    const month = (date: Date) => `${date.getMonth() + 1}월`;
    return month(start) === month(end) ? `${start.getFullYear()}년 ${month(start)}` : `${month(start)} ~ ${month(end)}`;
  });
</script>
