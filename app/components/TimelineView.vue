<template>
  <TimelinePager :weeks="weeks" :hours="hours">
    <template #legend>
      <div class="flex items-center gap-2.5 lg:gap-4 text-[0.6875rem] lg:text-xs whitespace-nowrap text-gray-6">
        <div class="flex items-center gap-1.5">
          적음
          <div class="flex gap-0.5" aria-hidden="true">
            <div v-for="opacity in [0.25, 0.5, 0.75, 1]" class="w-3 h-3 lg:w-4 lg:h-4 rounded-sm overflow-hidden bg-surface">
              <div v-bind:style="`opacity: ${opacity}`" class="w-full h-full bg-red-f0"></div>
            </div>
          </div>
          많음
        </div>
        <div v-if="allowCapacity" class="flex items-center gap-1.5">
          <div class="w-3.5 h-3.5 lg:w-4 lg:h-4 flex justify-center items-center rounded-sm bg-red-f0" aria-hidden="true">
            <Icon name="lucide:star" class="[&_path]:fill-current text-[0.625rem] text-yellow-f"/>
          </div>
          모두 가능
        </div>
      </div>
    </template>

    <template #default="{ day, dayNo, isSingle }">
      <div
        v-for="time, row in day.times"
        v-bind:data-day="dayNo"
        v-bind:data-row="row"
        v-on:pointerdown="onPointerDown"
        v-on:pointerenter="e => onHover(e, { day: dayNo, row })"
        v-on:pointerleave="onHoverEnd"
        v-on:touchmove="onTouchMove"
        v-on:contextmenu.prevent
        v-on:mousedown.prevent
        v-bind:class="{ 'pb-1': !isJoined(day, dayNo, row + 1) }"
        class="group h-10 cursor-pointer select-none"
      >
        <button
          v-on:click="e => onClick(e, { day: dayNo, row })"
          type="button"
          v-bind:aria-pressed="isSelected(dayNo, row)"
          v-bind:aria-label="`${formatDate(day.date)} ${formatTime(time.time)}, ${getOthers(time).length}명 가능`"
          v-bind:class="[isSingle ? 'pl-4' : 'justify-center', { 'rounded-t-none': isJoined(day, dayNo, row), 'pb-1 rounded-b-none': isJoined(day, dayNo, row + 1) }]"
          class="w-full h-full relative flex items-center rounded-lg overflow-hidden bg-surface *:pointer-events-none"
        >
          <div v-bind:style="`opacity: ${getOpacity(dayNo, row, time)}`" class="absolute inset-0 bg-red-f0 duration-200"></div>
          <div v-if="!isSelected(dayNo, row)" class="absolute inset-0 bg-black-3 opacity-0 lg:group-hover:opacity-15 duration-200"></div>
          <div v-if="isJoined(day, dayNo, row)" class="absolute inset-x-0 top-0 h-px bg-surface opacity-40"></div>
          <div v-else-if="getCount(dayNo, row, time) > 0" v-bind:class="{ 'text-white': getOpacity(dayNo, row, time) > 0.8 }" class="max-w-full relative flex items-center gap-0.5 text-[0.6875rem] lg:text-xs font-semibold">
            <Icon v-if="isSelected(dayNo, row)" name="lucide:check" class="shrink-0"/>
            <Icon v-else-if="allowCapacity && getOthers(time).length >= capacity && selected.size === 0" name="lucide:star" class="[&_path]:fill-current shrink-0 text-yellow-f"/>
            <span class="shrink-0">{{ getCount(dayNo, row, time) }}<span v-bind:class="{ 'hidden lg:inline': !isSingle }">명</span></span>
            <span v-if="isSingle" class="ml-1 pr-3 min-w-0 truncate font-medium">{{ getOthers(time).join(", ") }}</span>
          </div>
        </button>
      </div>
    </template>
  </TimelinePager>
</template>

<script setup lang="ts">
  import type { Partywon, Table, Time } from '#shared/types/partywon';

  interface Cell {
    day: number,
    row: number
  }

  const LONG_PRESS = 250;
  const MOVE_TOLERANCE = 10;

  const props = defineProps<{
    partywons: Partywon[],
    allowCapacity: boolean,
    capacity: number,
    hours: number[],
    weeks: Table[][],
    editing?: string,
    disabled?: boolean,
  }>();

  const emit = defineEmits<{
    change: [times: number[][]],
    focus: [cell: { date: Date, time: Time } | null],
  }>();

  const selected = reactive(new Set<string>());

  const isSelected = (day: number, row: number) => selected.has(`${day}-${row}`);

  const getOthers = (time: Time) => props.editing ? time.selected.filter(name => name !== props.editing) : time.selected;

  const getCount = (day: number, row: number, time: Time) => getOthers(time).length + (isSelected(day, row) ? 1 : 0);

  const isJoined = ({ times }: Table, day: number, row: number) => {
    const time = times[row];
    const prev = times[row - 1];
    return !!time && !!prev
      && getCount(day, row, time) > 0
      && isSelected(day, row) === isSelected(day, row - 1)
      && getOthers(time).length === getOthers(prev).length
      && getOthers(time).every(name => prev.selected.includes(name));
  }

  const getOpacity = (day: number, row: number, time: Time) => {
    if (isSelected(day, row)) return 1;
    const count = getOthers(time).length;
    if (count === 0) return 0;
    const opacity = Math.min(count / (props.allowCapacity ? props.capacity : props.partywons.length), 1);
    return selected.size > 0 ? opacity * 0.45 : opacity;
  }

  const emitFocus = ({ day, row }: Cell) => {
    const table = props.weeks.flat()[day]!;
    emit("focus", { date: table.date, time: table.times[row]! });
  }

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
    emitFocus(cell);
  }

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
    emitFocus(cell);
  }

  const cancelPress = () => {
    if (press) window.clearTimeout(press.timer);
    press = null;
  }

  const onPointerDown = (e: PointerEvent) => {
    if (props.disabled || !e.isPrimary || e.button !== 0) return;
    const cell = getCell(e.clientX, e.clientY);
    if (!cell) return;

    if (e.pointerType !== "touch") {
      startDrag(cell);
      return;
    }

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

  const onPointerUp = (e: PointerEvent) => {
    if (press) startDrag(press.cell);
    cancelPress();
    if (drag && e.pointerType === "touch" && selected.size === 0) emit("focus", null);
    drag = null;
  }

  const onPointerCancel = () => {
    cancelPress();
    drag = null;
  }

  const onTouchMove = (e: TouchEvent) => {
    if (drag && e.cancelable) e.preventDefault();
  }

  const onClick = (e: MouseEvent, cell: Cell) => {
    if (props.disabled || e.detail !== 0) return;
    startDrag(cell);
    drag = null;
  }

  const onHover = (e: PointerEvent, cell: Cell) => {
    if (e.pointerType === "mouse") emitFocus(cell);
  }

  const onHoverEnd = (e: PointerEvent) => {
    if (e.pointerType === "mouse") emit("focus", null);
  }

  const clear = () => {
    cancelPress();
    drag = null;
    selected.clear();
    emitChange();
    emit("focus", null);
  }

  const load = (name: string) => {
    clear();
    props.weeks.flat().forEach((day, dayNo) => day.times.forEach((time, row) => {
      if (time.selected.includes(name)) selected.add(`${dayNo}-${row}`);
    }));
    emitChange();
  }

  defineExpose({ clear, load });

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
