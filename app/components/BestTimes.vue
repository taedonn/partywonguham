<template>
  <section class="w-full rounded-3xl bg-gray-f">
    <div class="min-h-13 px-4 lg:px-6 py-2.5 flex items-center gap-2 border-b border-gray-e">
      <Icon name="lucide:sparkles" class="shrink-0 text-lg text-red-f0"/>
      <h3 class="text-[0.9375rem] lg:text-base font-bold">가장 많이 겹치는 시간</h3>
      <span v-if="ranges.length > 0" class="ml-auto shrink-0 text-sm font-bold text-red-f0">{{ max }}명 가능</span>
    </div>
    <div class="px-4 lg:px-6 py-1.5 lg:py-2 text-sm">
      <template v-if="ranges.length > 0">
        <ul class="divide-y divide-gray-e">
          <li v-for="range, i in isExpanded ? ranges : ranges.slice(0, MAX_RANGES)" v-bind:key="`${range.date}-${range.start}`" class="py-3 flex items-center gap-3 lg:gap-4">
            <div class="w-11 shrink-0 flex flex-col items-center gap-0.5">
              <span v-bind:class="isWeekend(range.date) ? 'text-red-f0' : 'text-gray-6'" class="text-xs">{{ range.date.toLocaleDateString("ko", { weekday: "short" }) }}</span>
              <span class="font-medium">{{ range.date.getMonth() + 1 }}.{{ range.date.getDate() }}</span>
            </div>
            <div class="min-w-0 flex-1">
              <p v-bind:class="{ 'text-red-f0': i === 0 }" class="text-base lg:text-[1.0625rem] font-bold">{{ formatTime(range.start) }} ~ {{ formatTime(range.end) }}</p>
              <p class="mt-0.5 text-xs text-gray-6 line-clamp-2 wrap-anywhere">{{ range.names }}</p>
            </div>
            <span class="shrink-0 text-[0.8125rem] text-gray-6">{{ range.end - range.start }}시간</span>
          </li>
        </ul>
        <button v-if="ranges.length > MAX_RANGES" v-on:click="isExpanded = !isExpanded" type="button" v-bind:aria-expanded="isExpanded" class="w-full h-11 flex justify-center items-center gap-1 rounded-2xl text-[0.8125rem] font-semibold text-gray-6 duration-200 lg:hover:bg-gray-e">
          {{ isExpanded ? "접기" : `${ranges.length - MAX_RANGES}개 더 보기` }}
          <Icon name="lucide:chevron-down" v-bind:class="{ 'rotate-180': isExpanded }" class="text-base duration-200"/>
        </button>
      </template>
      <p v-else class="py-3 text-gray-6">{{ count < 2 ? "한 명만 더 참여하면 겹치는 시간을 알려드려요." : "아직 두 명 이상 겹치는 시간이 없어요." }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import type { Table } from '#shared/types/partywon';

  interface Range {
    date: Date,
    start: number,
    end: number,
    names: string,
  }

  const MAX_RANGES = 3;

  const props = defineProps<{
    days: Table[],
    count: number,
  }>();

  const isExpanded = ref(false);

  const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

  const max = computed(() => Math.max(0, ...props.days.flatMap(day => day.times.map(time => time.selected.length))));

  const ranges = computed(() => {
    if (max.value < 2) return [];

    const result: Range[] = [];
    for (const { date, times } of props.days) {
      let last: Range | null = null;
      for (const { time, selected } of times) {
        if (selected.length < max.value) continue;
        const names = [...selected].sort().join(", ");
        if (last && last.end === time && last.names === names) {
          last.end = time + 1;
        } else {
          last = { date, start: time, end: time + 1, names };
          result.push(last);
        }
      }
    }
    return result.sort((a, b) => (b.end - b.start) - (a.end - a.start));
  });
</script>
