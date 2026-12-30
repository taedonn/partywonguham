<template>
    <main class="w-full flex justify-center px-5 lg:px-0 py-24 text-black-3">
        <ProgressBar
            :step="!states.query ? 0 : Number(states.query) - 1"
            :total="states.allowCapacity ? 4 : 3"
        />
        <div
            v-if="!states.query"
            class="w-full max-w-90"
        >
            <SubPage
                :handleClose="handleStepBack"
                title="제목 설정"
            >
                <div class="w-full text-center">
                    <h2 class="font-bold text-2xl leading-normal">
                        어떤 약속인가요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">20자 이내로 적어주세요</h3>
                    <input type="text" placeholder="ex) 6월 첫째주 주말 스터디" v-bind:value="states.title" v-on:input="handleTitleChange" id="title" ref="title" maxlength="20" v-bind:class="`${states.titleState.type === 'error' ? 'animate-shake' : ''} w-full px-4 py-2.5 border rounded-lg border-gray-6 placeholder:text-gray-9`"/>
                    <div v-if="states.titleState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                        {{ states.titleState.msg }}
                    </div>
                    <div class="w-full h-12 mt-4">
                        <Button :click="handleStepForward">다음으로</Button>
                    </div>
                </div>
            </SubPage>
        </div>
        <div
            v-if="states.query === '2'"
            class="w-full max-w-90"
        >
            <SubPage
                :handleClose="handleStepBack"
                title="인원수 설정"
            >
                <div class="w-full text-center">
                    <h2 class="font-bold text-2xl leading-normal">
                        몇 명이 참석하나요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">참석 인원을 정하시면 인원수가 <br/>채워질 때 알림을 받을 수 있어요</h3>
                    <input type="number" placeholder="ex) 4" v-bind:value="states.capacity" v-bind:disabled="!states.allowCapacity" v-on:input="handleCapacityChange" id="capacity" ref="capacity" v-bind:class="`${states.capacityState.type === 'error' ? 'animate-shake' : ''} w-full px-4 py-2.5 border rounded-lg border-gray-6 disabled:border-gray-c placeholder:text-gray-9`"/>
                    <div v-if="states.capacityState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                        {{ states.capacityState.msg }}
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="checkbox" id="allow-capacity" v-on:change="handleCapacityCheck" v-bind:checked="!states.allowCapacity" class="peer hidden"/>
                        <label for="allow-capacity" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            상관 없어요.
                        </label>
                    </div>
                    <div class="w-full h-12 mt-4">
                        <Button :click="handleStepForward">다음으로</Button>
                    </div>
                </div>
            </SubPage>
        </div>
        <div
            v-if="states.query === '3'"
            class="w-full max-w-90"
        >
            <SubPage
                :handleClose="handleStepBack"
                title="날짜 선택"
            >
                <div class="w-full text-center">
                    <h2 class="font-bold text-2xl leading-normal">
                        몇 일에 약속을 잡을까요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">대략적인 날짜를 정해주세요</h3>
                    <div v-bind:class="`${states.datesState.type === 'error' ? 'animate-shake' : ''} w-full`">
                        <VueDatePicker
                            v-model="date"
                            inline
                            multi-dates
                            @internal-model-change="handleInternal"
                            :day-names="['월', '화', '수', '목', '금', '토', '일']"
                            :week-start="1"
                            :time-config="{ enableTimePicker: false }"
                        >
                            <template #month="{ value }">
                                {{
                                    value === 0 ? '1월'
                                    : value === 1 ? '2월'
                                    : value === 2 ? '3월'
                                    : value === 3 ? '4월'
                                    : value === 4 ? '5월'
                                    : value === 5 ? '6월'
                                    : value === 6 ? '7월'
                                    : value === 7 ? '8월'
                                    : value === 8 ? '9월'
                                    : value === 9 ? '10월'
                                    : value === 10 ? '11월'
                                    : '12월'
                                }}
                            </template>
                            <template #month-overlay-value="{ value }">
                                {{
                                    value === 0 ? '1월'
                                    : value === 1 ? '2월'
                                    : value === 2 ? '3월'
                                    : value === 3 ? '4월'
                                    : value === 4 ? '5월'
                                    : value === 5 ? '6월'
                                    : value === 6 ? '7월'
                                    : value === 7 ? '8월'
                                    : value === 8 ? '9월'
                                    : value === 9 ? '10월'
                                    : value === 10 ? '11월'
                                    : '12월'
                                }}
                            </template>
                        </VueDatePicker>
                    </div>
                    <div v-if="states.datesState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                        {{ states.datesState.msg }}
                    </div>
                    <div class="w-full h-12 mt-4">
                        <Button :click="handleStepForward">다음으로</Button>
                    </div>
                </div>
            </SubPage>
        </div>
        <div
            v-if="states.query === '4'"
            class="w-full max-w-90"
        >
            <SubPage
                :handleClose="handleStepBack"
                title="시간 선택"
            >
                <div class="w-full text-center">
                    <h2 class="font-bold text-2xl leading-normal">
                        어느 시간대로 할까요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">대략적인 시간대를 정해주세요</h3>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="time" id="time-default" value="default" v-on:change="handleTime" v-bind:checked="states.checkedTime === 'default'" class="peer hidden"/>
                        <label for="time-default" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            &#127970;기본 [오전 9시 ~ 오후 6시]
                        </label>
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="time" id="time-morning" value="morning" v-on:change="handleTime" v-bind:checked="states.checkedTime === 'morning'" class="peer hidden"/>
                        <label for="time-morning" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            &#9925;오전 [오전 8시 ~ 오후 12시]
                        </label>
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="time" id="time-afternoon" value="afternoon" v-on:change="handleTime" v-bind:checked="states.checkedTime === 'afternoon'" class="peer hidden"/>
                        <label for="time-afternoon" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            &#127774;오후 [오후 12시 ~ 오후 6시]
                        </label>
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="time" id="time-night" value="night" v-on:change="handleTime" v-bind:checked="states.checkedTime === 'night'" class="peer hidden"/>
                        <label for="time-night" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            &#127769;저녁 [오후 6시 ~ 오전 12시]
                        </label>
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="time" id="time-select" value="select" v-on:change="handleTime" v-bind:checked="states.checkedTime === 'select'" class="peer hidden"/>
                        <label for="time-select" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            직접 입력
                        </label>
                    </div>
                    <template v-if="states.checkedTime === 'select'">
                        <div
                            v-for="{ key, label, placeholder } in CUSTOM_TIMES"
                            :key="key"
                            v-bind:class="{ 'animate-shake': states.checkedTimeState.type === 'error' }"
                            class="w-full mt-2 relative flex items-center gap-2"
                        >
                            <div v-bind:data-select="key" class="w-22 shrink-0">
                                <input v-model="states.customTime[key].isOpen" type="checkbox" v-bind:id="`${key}-time`" class="hidden peer"/>
                                <label v-bind:for="`${key}-time`" class="group relative w-full h-11 px-4 flex cursor-pointer rounded-lg border border-gray-6">
                                    <div class="relative w-full h-full flex items-center select-none">
                                        {{ states.customTime[key].period }}
                                        <Icon name="fa6-solid:angle-down" class="group-peer-checked:rotate-180 absolute right-0 top-1/2 -translate-y-1/2"/>
                                    </div>
                                    <ul v-if="states.customTime[key].isOpen" class="w-[calc(100%+2px)] overflow-y-auto py-2 absolute z-10 -left-px top-12 text-left rounded-lg border border-gray-6 bg-white">
                                        <li v-for="period in PERIODS" v-on:click="handleCustomPeriod(key, period)" class="w-full px-4 py-1.5 lg:hover:bg-orange-fe select-none">{{ period }}</li>
                                    </ul>
                                </label>
                            </div>
                            <input type="number" v-bind:placeholder="placeholder" v-bind:value="states.customTime[key].hour" v-on:input="e => handleCustomHour(key, e)" v-bind:id="`${key}-time-num`" class="w-full px-4 py-2.5 border rounded-lg border-gray-6 placeholder:text-gray-9"/>
                            <div class="shrink-0">{{ label }}</div>
                        </div>
                    </template>
                    <div v-if="states.checkedTimeState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                        {{ states.checkedTimeState.msg }}
                    </div>
                    <div class="w-full h-12 mt-4">
                        <Button :click="handleStepForward" :isLoading="states.isLoading">{{ states.allowCapacity ? '다음으로' : '약속 생성' }}</Button>
                    </div>
                </div>
            </SubPage>
        </div>
        <div
            v-if="states.query === '5'"
            class="w-full max-w-90"
        >
            <SubPage
                :handleClose="handleStepBack"
                title="알림 설정"
            >
                <div class="w-full text-center">
                    <h2 class="font-bold text-2xl leading-normal">
                        알림을 받으시겠어요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">인원이 채워지면 알림을 보내요</h3>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="email" id="disallow-email" v-on:change="handleEmail" v-bind:checked="!states.allowEmail" class="peer hidden"/>
                        <label for="disallow-email" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            안 받을래요.
                        </label>
                    </div>
                    <div class="w-full mt-2 flex items-center gap-2">
                        <input type="radio" name="email" id="allow-email" v-on:change="handleEmail" v-bind:checked="states.allowEmail" class="peer hidden"/>
                        <label for="allow-email" class="group w-full h-11 px-4 gap-2 flex items-center cursor-pointer rounded-lg border border-gray-6 peer-checked:border-orange-f6 selection:bg-transparent">
                            <div class="text-lg">
                                <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                                <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                            </div>
                            받을래요.
                        </label>
                    </div>
                    <div v-if="states.allowEmail" class="w-full mt-8">
                        <h3 class="mb-4 leading-normal">이메일을 적어주세요</h3>
                        <input type="text" placeholder="ex) example@example.com" v-bind:value="states.email" v-on:input="handleEmailChange" id="email" ref="email" v-bind:class="`${states.emailState.type === 'error' ? 'animate-shake' : ''} w-full px-4 py-2.5 border rounded-lg border-gray-6 placeholder:text-gray-9`"/>
                        <div v-if="states.emailState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                            {{ states.emailState.msg }}
                        </div>
                    </div>
                    <div class="w-full h-12 mt-4">
                        <Button :click="handleStepForward" :isLoading="states.isLoading">약속 생성</Button>
                    </div>
                </div>
            </SubPage>
        </div>
        <Toast/>
    </main>
</template>

<script setup lang="ts">
    definePageMeta({
        middleware: ["create"],
    });

    import { useToastStore } from '~/stores/toast';
    const toastStore = useToastStore();

    import { emailValidChk } from '#shared/utils/common';
    import type { LocationQuery, LocationQueryValue } from 'vue-router';
    import type { State } from '#shared/types/partywon';
    import { VueDatePicker, type InternalModelValue } from '@vuepic/vue-datepicker';
    import '@vuepic/vue-datepicker/dist/main.css';

    const route = useRoute();
    const router = useRouter();

    const MAX_CAPACITY = 1000;

    const TIME_RANGES: Record<string, [number, number]> = {
        default: [9, 18],
        morning: [8, 12],
        afternoon: [12, 18],
        night: [18, 24],
    };

    const PERIODS = ["오전", "오후"] as const;
    const CUSTOM_TIMES = [
        { key: "start", label: "부터", placeholder: "ex) 9" },
        { key: "end", label: "까지", placeholder: "ex) 6" },
    ] as const;

    type Period = typeof PERIODS[number];
    type CustomTimeKey = typeof CUSTOM_TIMES[number]["key"];

    interface States {
        query: LocationQueryValue | LocationQueryValue[] | undefined,
        title: string,
        titleState: State,
        capacity: string,
        capacityState: State,
        allowCapacity: boolean,
        dates: Date[],
        datesState: State,
        checkedTime: string,
        checkedTimeState: State,
        customTime: Record<CustomTimeKey, { period: Period, hour: string, isOpen: boolean }>,
        allowEmail: boolean,
        email: string,
        emailState: State,
        isLoading: boolean,
    }

    const states: States = reactive({
        query: undefined,
        title: "",
        titleState: { type: "", msg: "" },
        capacity: "",
        capacityState: { type: "", msg: "" },
        allowCapacity: true,
        dates: [new Date()],
        datesState: { type: "", msg: "" },
        checkedTime: "default",
        checkedTimeState: { type: "", msg: "" },
        customTime: {
            start: { period: "오전", hour: "", isOpen: false },
            end: { period: "오후", hour: "", isOpen: false },
        },
        allowEmail: false,
        email: "",
        emailState: { type: "", msg: "" },
        isLoading: false,
    });

    const title = ref();
    const capacity = ref();
    const email = ref();
    const date = ref();

    watch(() => route.query, async () => {
        window.scrollTo({ top: 0 });
        handleQuery(route.query);
    });

    watch(() => ([title.value, capacity.value, email.value]), async () => {
        if (title.value) title.value.focus();
        else if (capacity.value) capacity.value.focus();
        else if (email.value) email.value.focus();
    });

    const handleInternal = (value: InternalModelValue) => {
        states.dates = value as Date[]; // multi-dates 모드에서는 항상 배열
        states.datesState = { type: "", msg: "" };
    }

    const handleQuery = (query: LocationQuery) => {
        // 새로고침 등으로 입력한 내용이 사라졌으면 처음부터 다시 입력
        if (query.step && states.title === "") {
            router.replace("/create");
            return;
        }
        states.query = query.step;
    }

    const handleStepBack = () => {
        if (states.query) router.go(-1);
        else router.push("/");
    }

    const handleStepForward = async () => {
        const width = window.innerWidth;

        if (!states.query) {
            if (states.title === "") {
                states.titleState = { type: "error", msg: "제목은 빈칸으로 남길 수 없어요." }
                
                if (width >= 1024) {
                    title.value.focus({ preventScroll: true });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                    title.value.focus();
                }
            } else {
                router.push("/create?step=2");
            }
        } else if (states.query === "2") {
            if (states.allowCapacity) {
                if (states.capacity === "") {
                    states.capacityState = { type: "error", msg: "인원수는 빈칸으로 남길 수 없어요." }
                    
                    if (width >= 1024) {
                        capacity.value.focus({ preventScroll: true });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                        capacity.value.focus();
                    }
                } else if (!Number.isInteger(Number(states.capacity)) || Number(states.capacity) < 1 || Number(states.capacity) > MAX_CAPACITY) {
                    states.capacityState = { type: "error", msg: `인원수는 1명부터 ${MAX_CAPACITY}명까지 설정할 수 있어요.` }

                    if (width >= 1024) {
                        capacity.value.focus({ preventScroll: true });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                        capacity.value.focus();
                    }
                } else {
                    router.push("/create?step=3");
                }
            } else {
                router.push("/create?step=3");
            }
        } else if (states.query === "3") {
            if (states.dates === null || states.dates.length === 0) {
                states.datesState = { type: "error", msg: "날짜를 선택해 주세요." };
            } else {
                router.push("/create?step=4");
            }
        } else if (states.query === "4") {
            const { start, end } = states.customTime;
            const [startTime, endTime] = getTimeRange();

            if (states.checkedTime === "select" && (start.hour === "" || end.hour === "")) {
                states.checkedTimeState = { type: "error", msg: "시간대를 입력해 주세요." }
            } else if (!(startTime < endTime)) {
                states.checkedTimeState = { type: "error", msg: "시간대를 올바르게 입력해 주세요." }
            } else if (states.allowCapacity) {
                router.push("/create?step=5");
            } else {
                await handleCreate();
            }
        } else if (states.query === "5") {
            if (states.allowEmail) {
                if (states.email === "") {
                    states.emailState = { type: "error", msg: "이메일은 빈칸으로 남길 수 없어요." }
                    
                    if (width >= 1024) {
                        email.value.focus({ preventScroll: true });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                        email.value.focus();
                    }
                } else if (!emailValidChk(states.email)) {
                    states.emailState = { type: "error", msg: "이메일 형식이 올바르지 않아요." }
                    email.value.focus();
                } else {
                    await handleCreate();
                }
            } else {
                await handleCreate();
            }
        }
    }

    const handleTitleChange = (e: Event) => {
        const el = e.target as HTMLInputElement;
        states.title = el.value;
        states.titleState = { type: "", msg: "" };
    }

    const handleCapacityChange = (e: Event) => {
        const el = e.target as HTMLInputElement;
        states.capacity = el.value;
        states.capacityState = { type: "", msg: "" };
    }

    const handleCapacityCheck = (e: Event) => {
        const el = e.target as HTMLInputElement;
        states.allowCapacity = !el.checked;
        states.capacityState.type = "";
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

    /** 바깥을 누르면 오전/오후 목록 닫기 */
    const closeCustomPeriod = (e: MouseEvent) => {
        const el = e.target as HTMLElement;
        for (const { key } of CUSTOM_TIMES) {
            if (!el.closest(`[data-select="${key}"]`)) states.customTime[key].isOpen = false;
        }
    }

    /** 12시간제를 24시간제로 변경. 올바르지 않으면 NaN */
    const toHour = (key: CustomTimeKey) => {
        const { period, hour } = states.customTime[key];
        const num = Number(hour);
        if (!Number.isInteger(num) || num < 0 || num > 12) return NaN;

        const result = num % 12 + (period === "오후" ? 12 : 0);
        return key === "end" && result === 0 ? 24 : result; // 오전 12시까지는 자정까지를 뜻함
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

    const onGlobalStepForward = async (e: KeyboardEvent) => {
        if (isSubmitKey(e)) {
            e.preventDefault();
            await handleStepForward();
        }
    }

    const handleCreate = async () => {
        if (states.isLoading) return;
        states.isLoading = true;

        const [start_time, end_time] = getTimeRange();
        const sortedDates = states.dates.sort((a, b) => a.getTime() - b.getTime());

        const newDates: string[] = [];
        for (const date of sortedDates) {
            let dateStr = `${date.toLocaleDateString("en", { weekday: "short" })} ${date.toLocaleDateString("en", { month: "short" })} ${date.getDate()} ${date.getFullYear()}`;
            newDates.push(dateStr);
        }
        
        try {
            // 검증과 저장은 서버에서 처리
            const { id } = await $fetch("/api/posts", {
                method: "post",
                body: {
                    title: states.title,
                    dates: newDates,
                    start_time,
                    end_time,
                    capacity: Number(states.capacity),
                    allow_capacity: states.allowCapacity,
                    email: states.allowEmail ? states.email : "",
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
        window.addEventListener("keydown", onGlobalStepForward);
        window.addEventListener("mousedown", closeCustomPeriod);

        date.value = states.dates;

        if (route.query.step) router.replace("/create");
        title.value.focus();
    });

    onBeforeUnmount(() => {
        window.removeEventListener("keydown", onGlobalStepForward);
        window.removeEventListener("mousedown", closeCustomPeriod);
    });
</script>

<style>
    :root {
        --dp-font-family: "Pretendard Variable", sans-serif;
        --dp-menu-min-width: 22.5rem;
        --dp-button-icon-height: 1.125rem;
        --dp-border-radius: 0.5rem;
    }
    .dp--theme-light {
        --dp-text-color: #333;
        --dp-primary-color: #FF6E40;
        --dp-secondary-color: #CCC;
        --dp-hover-color: #E9EAEE;
        --dp-icon-color: #333;
        --dp-hover-icon-color: #333;
        --dp-border-color: #999;
        --dp-menu-border-color: #666;
    }
    .dp--action-row {
        display: none;
    }
    .dp--menu {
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
</style>
