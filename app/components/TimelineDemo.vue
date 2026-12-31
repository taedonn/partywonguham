<template>
  <div class="w-full p-5 lg:p-8 rounded-3xl text-left bg-gray-f">
    <div class="flex items-center gap-2">
      <div class="text-[0.9375rem] lg:text-base font-bold">주말 저녁 모임</div>
      <div class="px-2 py-0.5 rounded-md text-xs font-semibold text-red-f0 bg-red-fe">예시</div>
    </div>
    <p class="mt-1 text-[0.8125rem] text-gray-6">이름을 누르면 가능한 시간이 겹쳐져요.</p>

    <div class="mt-5 flex flex-wrap items-center gap-2">
      <button
        v-for="person in PEOPLE"
        v-on:click="toggle(person.name)"
        :key="person.name"
        type="button"
        v-bind:aria-pressed="joined.includes(person.name)"
        v-bind:class="joined.includes(person.name) ? 'text-white bg-red-f0' : 'text-gray-6 bg-surface lg:hover:bg-gray-e'"
        class="px-4 py-2 flex items-center gap-1.5 rounded-full text-[0.8125rem] font-semibold duration-200"
      >
        <Icon v-if="joined.includes(person.name)" name="lucide:check"/>
        <Icon v-else name="lucide:plus"/>
        {{ person.name }}
      </button>
    </div>

    <div class="mt-6">
      <div class="mb-2 pl-13 lg:pl-16 flex text-[0.8125rem] font-semibold text-center">
        <div v-for="day, dayNo in DAYS" v-bind:class="{ 'text-red-f0': dayNo > 0 }" class="flex-1">{{ day }}</div>
      </div>
      <div class="flex" aria-hidden="true">
        <div class="w-13 lg:w-16 shrink-0">
          <div v-for="hour, i in HOURS" v-bind:class="{ 'font-semibold': i === 0 }" class="h-10 pt-2.5 pr-2 lg:pr-3 text-right text-[0.6875rem] lg:text-xs whitespace-nowrap text-gray-6">{{ i === 0 ? formatTime(hour) : `${hour % 12 || 12}시` }}</div>
        </div>
        <div v-for="_, dayNo in DAYS" class="flex-1 px-0.5 lg:px-1">
          <div v-for="_, row in HOURS" v-bind:class="{ 'pb-1': !isJoined(dayNo, row + 1) }" class="h-10">
            <div v-bind:class="{ 'rounded-t-none': isJoined(dayNo, row), 'pb-1 rounded-b-none': isJoined(dayNo, row + 1) }" class="w-full h-full relative flex justify-center items-center rounded-lg overflow-hidden bg-surface">
              <div v-bind:style="`opacity: ${count(dayNo, row) / PEOPLE.length}`" class="absolute inset-0 bg-red-f0 duration-300"></div>
              <div v-if="isJoined(dayNo, row)" class="absolute inset-x-0 top-0 h-px bg-surface opacity-40"></div>
              <div v-else-if="count(dayNo, row) > 0" v-bind:class="{ 'text-white': count(dayNo, row) / PEOPLE.length > 0.8 }" class="relative flex items-center gap-0.5 text-[0.6875rem] lg:text-xs font-semibold">
                <Icon v-if="count(dayNo, row) === PEOPLE.length" name="lucide:star" class="[&_path]:fill-current text-yellow-f"/>
                {{ count(dayNo, row) }}명
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <p aria-live="polite" class="mt-4 px-1 flex items-center gap-2 text-[0.8125rem] lg:text-sm font-semibold">
      <template v-if="joined.length === PEOPLE.length">
        <Icon name="lucide:calendar-check" class="shrink-0 text-lg text-red-f0"/>
        <span>토요일 <span class="text-red-f0">오후 7시 ~ 9시</span>에 모두 모일 수 있어요!</span>
      </template>
      <template v-else>
        <Icon name="lucide:users" class="shrink-0 text-lg text-red-f0"/>
        <span>{{ PEOPLE.length }}명 중 {{ joined.length }}명이 참여했어요.</span>
      </template>
    </p>
  </div>
</template>

<script setup lang="ts">
  const DAYS = ["금", "토", "일"];
  const HOURS = [18, 19, 20, 21];

  const PEOPLE = [
    { name: "민수", times: [[1, 3], [0, 3], [0, 2]] },
    { name: "지현", times: [[2, 4], [1, 4], [1, 3]] },
    { name: "서준", times: [[0, 1], [0, 3], [2, 4]] },
  ];

  const joined = ref(["민수", "지현"]);

  const toggle = (name: string) => {
    joined.value = joined.value.includes(name)
      ? joined.value.filter(value => value !== name)
      : [...joined.value, name];
  }

  const namesAt = (dayNo: number, row: number) => PEOPLE.filter(({ name, times }) => {
    const [start, end] = times[dayNo]!;
    return joined.value.includes(name) && row >= start! && row < end!;
  }).map(({ name }) => name).join();

  const count = (dayNo: number, row: number) => namesAt(dayNo, row).split(",").filter(Boolean).length;

  const isJoined = (dayNo: number, row: number) => row > 0 && namesAt(dayNo, row) !== "" && namesAt(dayNo, row) === namesAt(dayNo, row - 1);
</script>
