<template>
    <div class="w-full h-8 mb-2 flex justify-between items-center">
        <button
            v-if="weeks.length > 1"
            v-on:click="move(-1)"
            aria-label="이전 날짜"
            class="w-8 h-full shrink-0 flex justify-center items-center rounded-full lg:hover:bg-gray-e lg:active:bg-gray-d duration-200"
        >
            <Icon name="fa6-solid:angle-left"/>
        </button>
        <div class="w-full font-semibold text-center">{{ period }}</div>
        <button
            v-if="weeks.length > 1"
            v-on:click="move(1)"
            aria-label="다음 날짜"
            class="w-8 h-full shrink-0 flex justify-center items-center rounded-full lg:hover:bg-gray-e lg:active:bg-gray-d duration-200"
        >
            <Icon name="fa6-solid:angle-right"/>
        </button>
    </div>
    <div v-for="week, weekNo in weeks" v-show="weekNo === active" :key="weekNo" class="w-full">
        <div class="mb-2 pl-14 flex justify-center items-center text-xs">
            <div v-for="day in week" v-bind:style="`width: ${1 / week.length * 100}%`" class="flex flex-col items-center gap-1 select-none">
                <div v-bind:class="{ 'text-red-e': day.date.getDay() === 0 || day.date.getDay() === 6 }">{{ day.date.toLocaleDateString("ko", { weekday: "short" }) }}</div>
                <div class="font-semibold">{{ (day.date.getMonth() + 1) + "." + day.date.getDate() }}</div>
            </div>
        </div>
        <div v-bind:class="{ 'animate-shake': isError }" class="w-full h-fit flex rounded-lg border border-gray-9 overflow-hidden">
            <div class="flex flex-col shrink-0">
                <div v-for="hour in hours" class="w-14 h-12 text-xs text-left pl-2 pt-2 border-dashed border-r border-t first:border-t-0 border-orange-fc select-none">
                    {{ `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}` }}
                </div>
            </div>
            <div class="w-full flex overflow-hidden">
                <div v-for="day, dayNo in week" class="w-full h-full flex flex-col border-dashed border-r last:border-r-0 border-orange-fc">
                    <slot :day="day" :dayNo="weekNo * 7 + dayNo"></slot>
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
        isError?: boolean,
    }>();

    const active = ref(0);

    const move = (step: number) => {
        active.value = (active.value + step + props.weeks.length) % props.weeks.length;
    }

    const period = computed(() => {
        const week = props.weeks[active.value]!;
        const label = (date: Date) => `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
        const start = label(week[0]!.date);
        const end = label(week[week.length - 1]!.date);
        return start === end ? start : `${start} ~ ${end}`;
    });
</script>
