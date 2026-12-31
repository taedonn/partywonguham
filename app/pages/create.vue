<template>
  <main class="w-full flex justify-center px-5 pt-4 lg:pt-8 pb-6 lg:pb-20 leading-normal break-keep text-black-3">
    <div class="w-full max-w-xl">
      <PageTitle icon="lucide:calendar-check" title="어떤 약속인가요?">아래 내용을 정하면 공유할 수 있는 링크가 만들어져요.</PageTitle>

      <AdBanner ad-slot="9257409816" class="has-data-[ad-status=filled]:mt-5 lg:has-data-[ad-status=filled]:mt-6"/>

      <div class="mt-9 lg:mt-10 flex flex-col gap-7 lg:gap-8">
        <section id="dates">
          <h3 class="px-1 text-[0.9375rem] lg:text-base font-bold">몇 일에 약속을 잡을까요? <span class="text-red-f0">*</span></h3>
          <p class="mt-0.5 mb-3 px-1 text-[0.8125rem] lg:text-sm text-gray-6">여러 날짜를 최대 {{ MAX_DATES }}일까지 선택할 수 있어요</p>
          <div v-bind:class="{ 'animate-shake': states.datesState.type === 'error' }" class="w-full">
            <ClientOnly>
              <VueDatePicker
                v-model="date"
                inline
                :multi-dates="{ limit: MAX_DATES }"
                @internal-model-change="handleInternal"
                :day-names="['월', '화', '수', '목', '금', '토', '일']"
                :week-start="1"
                :min-date="today"
                :max-date="lastDay"
                :time-config="{ enableTimePicker: false }"
              >
                <template #month="{ value }">{{ value + 1 }}월</template>
                <template #month-overlay-value="{ value }">{{ value + 1 }}월</template>
              </VueDatePicker>
              <template #fallback>
                <div class="w-full h-82.5 rounded-3xl bg-gray-f"></div>
              </template>
            </ClientOnly>
          </div>
          <p v-if="states.datesState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.datesState.msg }}</p>
        </section>

        <section id="times">
          <h3 class="px-1 text-[0.9375rem] lg:text-base font-bold">어느 시간대로 할까요? <span class="text-red-f0">*</span></h3>
          <p class="mt-0.5 mb-3 px-1 text-[0.8125rem] lg:text-sm text-gray-6">대략적인 시간대를 정해주세요</p>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <SelectOption
              v-for="option in TIME_OPTIONS"
              @change="handleTime"
              :key="option.value"
              type="radio"
              name="time"
              :id="`time-${option.value}`"
              :value="option.value"
              :checked="states.checkedTime === option.value"
              :icon="option.icon"
              :label="option.label"
              :description="option.description"
            />
          </div>
          <div v-if="states.checkedTime === 'select'" class="mt-2.5 flex flex-col gap-2.5">
            <div
              v-for="{ key, label, placeholder } in CUSTOM_TIMES"
              :key="key"
              v-bind:class="{ 'animate-shake': states.checkedTimeState.type === 'error' }"
              class="w-full flex items-center gap-2.5"
            >
              <div class="h-12 p-1 shrink-0 flex rounded-2xl text-sm font-semibold bg-gray-f">
                <button
                  v-for="period in PERIODS"
                  v-on:click="handleCustomPeriod(key, period)"
                  :key="period"
                  type="button"
                  v-bind:aria-pressed="states.customTime[key].period === period"
                  v-bind:class="states.customTime[key].period === period ? 'text-white bg-red-f0' : 'text-gray-6'"
                  class="px-3.5 rounded-xl duration-200"
                >{{ period }}</button>
              </div>
              <input type="number" v-bind:placeholder="placeholder" v-bind:aria-label="`${label} 시간`" v-bind:value="states.customTime[key].hour" v-on:input="e => handleCustomHour(key, e)" v-bind:id="`${key}-time-num`" class="min-w-0 w-full px-4.5 h-12 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0"/>
              <div class="shrink-0 text-sm lg:text-[0.9375rem] font-semibold">{{ label }}</div>
            </div>
          </div>
          <p v-if="states.checkedTimeState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.checkedTimeState.msg }}</p>
        </section>

        <section>
          <label for="title" class="block px-1 text-[0.9375rem] lg:text-base font-bold">약속 제목 <span class="text-[0.8125rem] lg:text-sm font-medium text-gray-6">(선택)</span></label>
          <p class="mt-0.5 mb-3 px-1 text-[0.8125rem] lg:text-sm text-gray-6">20자 이내로 적어주세요</p>
          <input type="text" placeholder="ex) 주말 저녁 모임" v-bind:value="states.title" v-on:input="handleTitleChange" id="title" maxlength="20" class="w-full px-4.5 h-12 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0"/>
        </section>

        <section>
          <label for="capacity" class="block px-1 text-[0.9375rem] lg:text-base font-bold">몇 명이 참석하나요? <span class="text-[0.8125rem] lg:text-sm font-medium text-gray-6">(선택)</span></label>
          <p class="mt-0.5 mb-3 px-1 text-[0.8125rem] lg:text-sm text-gray-6">참석 인원을 정하시면 인원수가 채워질 때 알림을 받을 수 있어요</p>
          <input type="number" placeholder="ex) 4" v-bind:value="states.capacity" v-on:input="handleCapacityChange" id="capacity" v-bind:class="{ 'animate-shake ring-2 ring-red-f0': states.capacityState.type === 'error' }" class="w-full px-4.5 h-12 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0"/>
          <p v-if="states.capacityState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.capacityState.msg }}</p>
          <div class="mt-2.5">
            <SelectOption @change="handleCapacityCheck" type="checkbox" id="allow-capacity" :checked="!states.allowCapacity" icon="lucide:infinity" label="상관 없어요."/>
          </div>
        </section>

        <section v-if="states.allowCapacity">
          <h3 class="px-1 text-[0.9375rem] lg:text-base font-bold">알림을 받으시겠어요?</h3>
          <p class="mt-0.5 mb-3 px-1 text-[0.8125rem] lg:text-sm text-gray-6">인원이 채워지면 알림을 보내요</p>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <SelectOption @change="handleEmail" type="radio" name="email" id="disallow-email" :checked="!states.allowEmail" icon="lucide:bell-off" label="안 받을래요."/>
            <SelectOption @change="handleEmail" type="radio" name="email" id="allow-email" :checked="states.allowEmail" icon="lucide:mail-check" label="받을래요."/>
          </div>
          <template v-if="states.allowEmail">
            <input type="text" inputmode="email" autocomplete="email" aria-label="이메일" placeholder="ex) example@example.com" v-bind:value="states.email" v-on:input="handleEmailChange" id="email" v-bind:class="{ 'animate-shake ring-2 ring-red-f0': states.emailState.type === 'error' }" class="mt-2.5 w-full px-4.5 h-12 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0"/>
            <p v-if="states.emailState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.emailState.msg }}</p>
          </template>
        </section>
      </div>

      <div class="w-full h-12 mt-7 lg:mt-8">
        <Button :click="handleSubmit" :isLoading="states.isLoading">약속 생성</Button>
      </div>
    </div>
    <Toast/>
  </main>
</template>

<script setup lang="ts">
  useSeoMeta({
    title: "약속 잡기 - 파티원구함",
    ogTitle: "약속 잡기 - 파티원구함",
  });

  import { useToastStore } from '~/stores/toast';
  const toastStore = useToastStore();

  import { emailValidChk, MAX_CAPACITY, MAX_DATES } from '#shared/utils/common';
  import type { State } from '#shared/types/partywon';
  import { VueDatePicker, type InternalModelValue } from '@vuepic/vue-datepicker';
  import '@vuepic/vue-datepicker/dist/main.css';

  const router = useRouter();

  const TIME_RANGES: Record<string, [number, number]> = {
    allday: [9, 24],
    daytime: [9, 18],
    night: [18, 24],
  };

  const TIME_OPTIONS = [
    { value: "allday", icon: "lucide:sun-moon", label: "하루 종일", description: "오전 9시 ~ 오전 12시" },
    { value: "daytime", icon: "lucide:sun", label: "낮", description: "오전 9시 ~ 오후 6시" },
    { value: "night", icon: "lucide:moon", label: "저녁", description: "오후 6시 ~ 오전 12시" },
    { value: "select", icon: "lucide:pencil", label: "직접 입력", description: "원하는 시간대를 정해요" },
  ];

  const PERIODS = ["오전", "오후"] as const;
  const CUSTOM_TIMES = [
    { key: "start", label: "부터", placeholder: "ex) 9" },
    { key: "end", label: "까지", placeholder: "ex) 6" },
  ] as const;

  type Period = typeof PERIODS[number];
  type CustomTimeKey = typeof CUSTOM_TIMES[number]["key"];

  interface States {
    title: string,
    capacity: string,
    capacityState: State,
    allowCapacity: boolean,
    dates: Date[],
    datesState: State,
    checkedTime: string,
    checkedTimeState: State,
    customTime: Record<CustomTimeKey, { period: Period, hour: string }>,
    allowEmail: boolean,
    email: string,
    emailState: State,
    isLoading: boolean,
  }

  const states: States = reactive({
    title: "",
    capacity: "",
    capacityState: { type: "", msg: "" },
    allowCapacity: false,
    dates: [new Date()],
    datesState: { type: "", msg: "" },
    checkedTime: "allday",
    checkedTimeState: { type: "", msg: "" },
    customTime: {
      start: { period: "오전", hour: "" },
      end: { period: "오후", hour: "" },
    },
    allowEmail: false,
    email: "",
    emailState: { type: "", msg: "" },
    isLoading: false,
  });

  const date = ref();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDay = new Date(today);
  lastDay.setFullYear(lastDay.getFullYear() + 1);

  const handleInternal = (value: InternalModelValue) => {
    states.dates = value as Date[];
    states.datesState = { type: "", msg: "" };
  }

  const validate = () => {
    const errors: string[] = [];
    const setError = (key: "capacityState" | "datesState" | "checkedTimeState" | "emailState", id: string, msg: string) => {
      states[key] = { type: "error", msg };
      errors.push(id);
    }

    if (!states.dates?.length) setError("datesState", "dates", "날짜를 선택해 주세요.");

    const { start, end } = states.customTime;
    const [startTime, endTime] = getTimeRange();
    if (states.checkedTime === "select" && (start.hour === "" || end.hour === "")) {
      setError("checkedTimeState", "times", "시간대를 입력해 주세요.");
    } else if (!(startTime < endTime)) {
      setError("checkedTimeState", "times", "시간대를 올바르게 입력해 주세요.");
    }

    if (states.allowCapacity) {
      const capacity = Number(states.capacity);
      if (states.capacity === "") {
        setError("capacityState", "capacity", "인원수는 빈칸으로 남길 수 없어요.");
      } else if (!Number.isInteger(capacity) || capacity < 1 || capacity > MAX_CAPACITY) {
        setError("capacityState", "capacity", `인원수는 1명부터 ${MAX_CAPACITY}명까지 설정할 수 있어요.`);
      }
    }

    if (states.allowCapacity && states.allowEmail) {
      if (states.email === "") setError("emailState", "email", "이메일은 빈칸으로 남길 수 없어요.");
      else if (!emailValidChk(states.email)) setError("emailState", "email", "이메일 형식이 올바르지 않아요.");
    }

    if (errors[0]) moveToField(errors[0]);
    return errors.length === 0;
  }

  const handleSubmit = async () => {
    if (!states.isLoading && validate()) await handleCreate();
  }

  const handleTitleChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.title = el.value;
  }

  const handleCapacityChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.capacity = el.value;
    states.allowCapacity = el.value !== "" || el.validity.badInput;
    states.capacityState = { type: "", msg: "" };
  }

  const handleCapacityCheck = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.allowCapacity = !el.checked;
    if (el.checked) states.capacity = "";
    else document.getElementById("capacity")?.focus();
    states.capacityState = { type: "", msg: "" };
  }

  const handleTime = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.checkedTime = el.value;
    states.checkedTimeState = { type: "", msg: "" };
  }

  const handleCustomPeriod = (key: CustomTimeKey, period: Period) => {
    states.customTime[key].period = period;
    states.checkedTimeState = { type: "", msg: "" };
  }

  const handleCustomHour = (key: CustomTimeKey, e: Event) => {
    const el = e.target as HTMLInputElement;
    states.customTime[key].hour = el.value;
    states.checkedTimeState = { type: "", msg: "" };
  }

  const toHour = (key: CustomTimeKey) => {
    const { period, hour } = states.customTime[key];
    const num = Number(hour);
    if (!Number.isInteger(num) || num < 0 || num > 12) return NaN;

    const result = num % 12 + (period === "오후" ? 12 : 0);
    return key === "end" && result === 0 ? 24 : result;
  }

  const getTimeRange = () => TIME_RANGES[states.checkedTime] ?? [toHour("start"), toHour("end")] as const;

  const handleEmail = (e: Event) => {
    const el = e.target as HTMLInputElement;

    if (el.id === "allow-email") {
      states.allowEmail = true;
    } else {
      states.allowEmail = false;
    }

    states.email = "";
    states.emailState = { type: "", msg: "" };
  }

  const handleEmailChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.email = el.value;
    states.emailState = { type: "", msg: "" };
  }

  const onGlobalSubmit = async (e: KeyboardEvent) => {
    if (isSubmitKey(e)) {
      e.preventDefault();
      await handleSubmit();
    }
  }

  const handleCreate = async () => {
    states.isLoading = true;

    const [start_time, end_time] = getTimeRange();
    const sortedDates = states.dates.sort((a, b) => a.getTime() - b.getTime());

    const newDates: string[] = [];
    for (const date of sortedDates) {
      let dateStr = `${date.toLocaleDateString("en", { weekday: "short" })} ${date.toLocaleDateString("en", { month: "short" })} ${date.getDate()} ${date.getFullYear()}`;
      newDates.push(dateStr);
    }
    
    try {
      const { id } = await $fetch("/api/posts", {
        method: "post",
        body: {
          title: states.title,
          dates: newDates,
          start_time,
          end_time,
          capacity: Number(states.capacity),
          allow_capacity: states.allowCapacity,
          email: states.allowCapacity && states.allowEmail ? states.email : "",
        }
      });
      router.push(`/p/${id}`);
    } catch (err: any) {
      console.log(err);
      toastStore.error({ text: [400, 429].includes(err.status) ? err.data.message : "약속을 생성하지 못했어요. 다시 시도해 주세요." });
      states.isLoading = false;
    }
  }

  onMounted(() => {
    window.addEventListener("keydown", onGlobalSubmit);

    date.value = states.dates;
  });

  onBeforeUnmount(() => {
    window.removeEventListener("keydown", onGlobalSubmit);
  });
</script>

<style>
  :root {
    --dp-font-family: "Pretendard Variable", sans-serif;
    --dp-menu-min-width: 100%;
    --dp-button-icon-height: 1.125rem;
    --dp-border-radius: 0.75rem;
  }
  .dp--theme-light {
    --dp-background-color: var(--color-gray-f);
    --dp-text-color: var(--color-black-3);
    --dp-primary-color: var(--color-red-f0);
    --dp-secondary-color: var(--color-gray-c);
    --dp-hover-color: var(--color-gray-e);
    --dp-hover-text-color: var(--color-black-3);
    --dp-icon-color: var(--color-black-3);
    --dp-hover-icon-color: var(--color-black-3);
    --dp-border-color: transparent;
    --dp-menu-border-color: transparent;
    --dp-disabled-color: var(--color-gray-e);
    --dp-disabled-color-text: var(--color-gray-9);
    --dp-scroll-bar-background: var(--color-gray-e);
    --dp-scroll-bar-color: var(--color-gray-9);
  }
  .dp--action-row {
    display: none;
  }
  .dp--outer-menu-wrap,
  .dp--menu {
    width: 100%;
  }
  .dp--menu {
    padding: 0.75rem;
    border-radius: 1.5rem;
    overflow: hidden;
  }
  .dp--calendar {
    margin-top: 0.5rem;
  }
  .dp--calendar-header-item {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .dp--calendar-item {
    width: 3rem;
    height: 2.25rem;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
  .dp--cell-inner {
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
  }
  .dp--cell-offset:not(.dp--cell-disabled) {
    color: var(--color-gray-9);
  }
  .dp--cell-offset.dp--active:not(.dp--cell-disabled) {
    color: white;
  }
</style>
