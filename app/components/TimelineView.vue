<template>
    <TimelinePager :weeks="weeks" :hours="hours" v-slot="{ day, dayNo }">
        <div v-for="time in day.times" class="group w-full h-6 first:h-6.25 last:h-5.75 relative flex justify-start items-center">
            <div
                v-bind:style="`opacity: ${getOpacity(time)}`"
                class="w-full h-full absolute z-10 bottom-0 bg-orange-f6 duration-200"
            ></div>
            <input type="radio" name="time-radio" v-bind:id="`time-${dayNo}-${time.time}`" v-on:change="emit('check', time)" class="time-radio peer hidden">
            <label
                v-if="time.selected.length !== 0"
                v-bind:for="`time-${dayNo}-${time.time}`"
                class="time-option peer-checked:bg-orange-f3 peer-checked:opacity-100 w-full h-full absolute z-10 bottom-0 opacity-20 cursor-pointer lg:group-hover:bg-orange-f6 lg:group-hover:peer-checked:bg-orange-f3 duration-200"
            ></label>
            <div class="group-last:hidden w-full h-px absolute z-20 bottom-0 border-b group-odd:border-dashed border-orange-fc"></div>
            <Icon v-if="allowCapacity && time.selected.length >= capacity" name="fa6-solid:star" class="relative z-10 ml-2 mb-0.5 text-[0.625rem] text-yellow-f"/>
        </div>
    </TimelinePager>
</template>

<script setup lang="ts">
    import type { Partywon, Table, Time } from '#shared/types/partywon';

    const props = defineProps<{
        partywons: Partywon[],
        allowCapacity: boolean,
        capacity: number,
        hours: number[],
        weeks: Table[][],
    }>();

    const emit = defineEmits<{ check: [time: Time], uncheck: [] }>();

    /** 모인 인원이 많을수록 진하게 표시 */
    const getOpacity = ({ selected }: Time) => {
        if (selected.length === 0) return 0;
        return Math.min(selected.length / (props.allowCapacity ? props.capacity : props.partywons.length), 1);
    }

    const onUncheck = (e: Event) => {
        const el = e.target as HTMLElement;
        if (!el.classList.contains("time-option")) {
            for (const radio of document.querySelectorAll<HTMLInputElement>(".time-radio")) {
                radio.checked = false;
            }
            emit("uncheck");
        }
    }

    onMounted(() => {
        window.addEventListener("mousedown", onUncheck);
    });

    onUnmounted(() => {
        window.removeEventListener("mousedown", onUncheck);
    });
</script>
