<template>
    <TimelinePager :weeks="weeks" :hours="hours" :isError="state.type === 'error'" v-slot="{ day, dayNo }">
        <div
            v-for="_, row in day.times"
            v-bind:data-day="dayNo"
            v-bind:data-row="row"
            v-on:pointerdown="onPointerDown"
            v-on:touchmove="onTouchMove"
            v-on:contextmenu.prevent
            class="group w-full h-6 first:h-6.25 last:h-5.75 relative cursor-row-resize select-none"
        >
            <div
                v-bind:class="selected.has(`${dayNo}-${row}`) ? 'bg-orange-f6' : 'lg:hover:bg-orange-f6/50'"
                class="select-time w-full h-full absolute z-10 bottom-0 duration-200"
            ></div>
            <div class="group-last:hidden w-full h-px absolute z-20 bottom-0 border-b group-odd:border-dashed border-orange-fc"></div>
        </div>
    </TimelinePager>
    <div v-if="state.type === 'error'" class="w-full mt-2 text-xs text-left text-red-e">{{ state.msg }}</div>
</template>

<script setup lang="ts">
    import type { State, Table } from '#shared/types/partywon';

    interface Cell {
        day: number,
        row: number
    }

    const LONG_PRESS = 250;
    const MOVE_TOLERANCE = 10;

    const props = defineProps<{
        weeks: Table[][],
        hours: number[],
        state: State,
    }>();

    /** 날짜별로 선택한 시간 배열. 하나도 선택하지 않았으면 빈 배열 */
    const emit = defineEmits<{ change: [times: number[][]] }>();

    const selected = reactive(new Set<string>());

    let drag: { last: Cell, isChecked: boolean } | null = null;
    let press: { cell: Cell, x: number, y: number, timer: number } | null = null;

    const getCell = (x: number, y: number): Cell | null => {
        const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-row]");
        return el ? { day: Number(el.dataset.day), row: Number(el.dataset.row) } : null;
    }

    const paint = ({ day, row }: Cell) => {
        if (drag?.isChecked) selected.add(`${day}-${row}`);
        else selected.delete(`${day}-${row}`);
    }

    const emitChange = () => {
        emit("change", selected.size === 0 ? [] : props.weeks.flat().map((day, dayNo) =>
            day.times.filter((_, row) => selected.has(`${dayNo}-${row}`)).map(({ time }) => time)
        ));
    }

    const startDrag = (cell: Cell) => {
        drag = { last: cell, isChecked: !selected.has(`${cell.day}-${cell.row}`) };
        paint(cell);
        emitChange();
    }

    /** 빠르게 움직이면 칸을 건너뛰므로 직전 칸부터 이어서 칠함 */
    const dragTo = (cell: Cell) => {
        if (!drag) return;
        const { last } = drag;
        const steps = Math.max(Math.abs(cell.day - last.day), Math.abs(cell.row - last.row));
        if (steps === 0) return;

        for (let i = 1; i <= steps; i++) {
            paint({
                day: Math.round(last.day + (cell.day - last.day) * i / steps),
                row: Math.round(last.row + (cell.row - last.row) * i / steps),
            });
        }
        drag.last = cell;
        emitChange();
    }

    const cancelPress = () => {
        if (press) window.clearTimeout(press.timer);
        press = null;
    }

    const onPointerDown = (e: PointerEvent) => {
        if (!e.isPrimary || e.button !== 0) return;
        const cell = getCell(e.clientX, e.clientY);
        if (!cell) return;

        if (e.pointerType !== "touch") {
            startDrag(cell);
            return;
        }

        // 터치는 화면 스크롤과 구분하기 위해 길게 눌렀을 때만 드래그 시작
        const timer = window.setTimeout(() => {
            press = null;
            startDrag(cell);
        }, LONG_PRESS);
        press = { cell, x: e.clientX, y: e.clientY, timer };
    }

    const onPointerMove = (e: PointerEvent) => {
        if (!e.isPrimary) return;
        if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > MOVE_TOLERANCE) cancelPress();
        if (!drag) return;

        const cell = getCell(e.clientX, e.clientY);
        if (cell) dragTo(cell);
    }

    const onPointerUp = () => {
        if (press) startDrag(press.cell);
        cancelPress();
        drag = null;
    }

    const onPointerCancel = () => {
        cancelPress();
        drag = null;
    }

    const onTouchMove = (e: TouchEvent) => {
        if (drag && e.cancelable) e.preventDefault();
    }

    onMounted(() => {
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerCancel);
    });

    onUnmounted(() => {
        cancelPress();
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerCancel);
    });
</script>
