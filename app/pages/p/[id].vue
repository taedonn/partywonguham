<template>
    <div
        v-if="!states.query || states.query !== '1'"
        class="w-full px-5 lg:px-0 pt-12 lg:pt-24 pb-24 flex justify-center text-black-3"
    >
        <div class="max-w-3xl w-full">
            <div>
                <div>
                    <h2 class="text-2xl font-bold">{{ title }}</h2>
                </div>
                <div class="shrink-0 mt-4 flex gap-4">
                    <button v-on:click="handleSubPageShow" class="w-fit flex items-center gap-2 mb-1 lg:hover:text-orange-f6 duration-200">
                        <Icon name="bi:plus-circle" class="text-sm"/>
                        시간 선택하기
                    </button>
                    <button v-on:click="copyLink" v-bind:class="`${states.copyLink ? 'text-orange-f6' : 'text-black-3'} w-fit flex items-center gap-2 mb-1 lg:hover:text-orange-f6 duration-200`">
                        <Icon v-bind:name="states.copyLink ? 'bi:check-lg' : 'bi:copy'" class="text-sm"/>
                        링크 복사하기
                    </button>
                </div>
                <div class="w-full mt-10">
                    <div class="flex flex-col gap-2 text-sm text-black-3">
                        <h2 class="shrink-0 font-semibold">파티원 
                            {{
                                allow_capacity
                                    ? states.selectedPartywons.length !== 0
                                        ? `(${states.selectedPartywons.length}/${capacity})`
                                        : `(${partywons.length}/${capacity})`
                                    : ''
                            }}
                        </h2>
                        <ul v-if="partywons.length > 0" class="flex flex-wrap gap-1.5">
                            <li
                                v-for="partywon in partywons"
                                v-bind:class="`${
                                    states.selectedPartywons.length !== 0 && !states.selectedPartywons.includes(partywon.name)
                                    ? 'border-gray-c text-gray-c'
                                    : 'border-orange-f6 text-orange-f6'
                                } px-3 py-1 border rounded-lg duration-200`"
                            >
                                {{ partywon.name }}
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="w-full mt-8">
                    <TimelineView
                        :partywons="partywons"
                        :allowCapacity="allow_capacity"
                        :capacity="capacity"
                        :hours="times"
                        :weeks="newTables"
                        @check="handleTimeCheck"
                        @uncheck="handleTimeUncheck"
                    />
                </div>
            </div>
        </div>
        <Toast/>
    </div>
    <main v-else-if="states.query === '1'" class="w-full px-5 lg:px-0 py-24 text-black-3">
        <SubPage
            :handleClose="handleSubPageClose"
            title="약속 시간 선택"
        >
            <div class="w-full max-w-3xl text-center flex flex-col items-center">
                <div class="w-full max-w-90 shrink-0">
                    <h2 class="font-bold text-2xl leading-normal">
                        파티원님을 어떻게<br/>
                        부르면 되나요?
                    </h2>
                    <h3 class="mt-4 mb-10 leading-normal">이름은 20자 이내로 적어주세요</h3>
                    <input type="text" placeholder="ex) 박티원" v-on:input="handleSubPageNameChange" id="name" ref="name" maxlength="20" v-bind:class="`${states.subPageNameState.type === 'error' ? 'animate-shake' : ''} w-full px-4 py-2.5 border rounded-lg border-gray-6 placeholder:text-gray-9`"/>
                    <div v-if="states.subPageNameState.type === 'error'" class="mt-2 text-xs text-left text-red-e">
                        {{ states.subPageNameState.msg }}
                    </div>
                </div>
                <h2 class="mt-24 font-bold text-2xl leading-normal">언제 약속을 잡을까요?</h2>
                <h3 class="mt-4 mb-10 leading-normal">
                    <span class="pointer-coarse:hidden">시간은 드래그해서 선택할 수 있어요</span>
                    <span class="hidden pointer-coarse:inline">꾹 누른 채 움직이면 여러 칸을 선택할 수 있어요</span>
                </h3>
                <div class="w-full">
                    <TimelineSelect
                        :hours="times"
                        :weeks="newTables"
                        :state="states.subPageTimeState"
                        @change="handleSubPageTimeChange"
                    />
                </div>
                <div class="w-full h-12 mt-4">
                    <Button :click="handleSubPageCreate" :isLoading="states.isLoading" icon="bi:check-circle">선택하기</Button>
                </div>
            </div>
        </SubPage>
        <Toast/>
    </main>
</template>

<script setup lang="ts">
    import { useToastStore } from '~/stores/toast';
    const toastStore = useToastStore();

    import type { LocationQuery, LocationQueryValue } from 'vue-router';
    import { handleTimeArr } from '#shared/utils/common';
    import type { Partywon, Table, Time, State } from '#shared/types/partywon';

    interface States {
        query: LocationQueryValue | LocationQueryValue[] | undefined,
        selectedPartywons: string[],
        subPageName: string,
        subPageNameState: State,
        subPageTime: number[][],
        subPageTimeState: State,
        copyLink: boolean,
        isLoading: boolean,
    }

    const route = useRoute();
    const router = useRouter();

    const routeId = route.params.id + "";
    const { data, error }: any = await useFetch(`/api/p/${routeId}`, { deep: true });
    if (!data.value) {
        const status = error.value?.status ?? 404;
        throw createError({ status, statusText: status === 404 ? "Page not found" : "Server error", fatal: true });
    }
    const {
        title,
        start_time,
        end_time,
        partywons,
        tables,
        capacity,
        allow_capacity
    } = data.value;

    const states: States = reactive({
        query: route.query.create,
        selectedPartywons: [],
        subPageName: "",
        subPageNameState: { type: "", msg: "" },
        subPageTime: [],
        subPageTimeState: { type: "", msg: "" },
        copyLink: false,
        isLoading: false,
    });

    const name = ref();

    watch(() => route.query, async () => {
        window.scrollTo({ top: 0 });
        handleQuery(route.query);
    });

    watch(() => name.value, async () => {
        if (name.value) name.value.focus();
    });
    
    const handleQuery = (query: LocationQuery) => {
        states.query = query.create;
        states.subPageName = "";
        states.subPageNameState = { type: "", msg: "" };
        states.subPageTime = [];
        states.subPageTimeState = { type: "", msg: "" };
    }

    const divideTables = (table: Table[], number: number) => {
        const length = table.length;
        const divide = Math.floor(length / number) + (Math.floor( length % number ) > 0 ? 1 : 0);
        const arr = [];
        for (let i = 0; i < divide; i++) {
            arr.push(table.splice(0, number)); 
        }
        return arr;
    }

    /** 테이블 문자열을 날짜 객체로 변경 */
    const tablesWithDate: Table[] = [];
    tables.map((table: Table) => {
        tablesWithDate.push({ date: new Date(table.date), times: table.times });
    });
    const newTables = divideTables(tablesWithDate, 7);

    const times: number[] = handleTimeArr(start_time, end_time);

    const handleTimeCheck = (time: Time) => {
        states.selectedPartywons = time.selected;
    }

    const handleTimeUncheck = () => {
        states.selectedPartywons = [];
    }

    const copyLink = async () => {
        if (states.copyLink) return;

        try {
            await window.navigator.clipboard.writeText(`${location.origin}/p/${routeId}`);
        } catch {
            toastStore.error({ text: "복사하지 못했어요. 주소창의 링크를 복사해 주세요." });
            return;
        }

        states.copyLink = true;
        toastStore.success({ text: "링크가 복사되었어요." });
        setTimeout(() => {
            states.copyLink = false;
        }, 2000);
    }

    const handleSubPageShow = () => {
        router.push(`/p/${routeId}?create=1`);
    }

    const handleSubPageClose = () => {
        router.push(`/p/${routeId}`);
    }

    const handleSubPageNameChange = (e: Event) => {
        const el = e.target as HTMLInputElement;
        states.subPageName = el.value;
        states.subPageNameState = { type: "", msg: "" };
    }

    const handleSubPageTimeChange = (arr: number[][]) => {
        states.subPageTime = arr;
        states.subPageTimeState = { type: "", msg: "" };
    }

    const handleSubPageCreate = async () => {
        if (states.isLoading) return;

        const width = window.innerWidth;
        const name = document.getElementById("name") as HTMLInputElement;

        if (states.subPageName === "") {
            states.subPageNameState = {
                type: "error",
                msg: "이름은 빈칸으로 남길 수 없어요.",
            };

            if (width >= 1024) {
                name.focus({ preventScroll: true });
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                name.focus();
            }
        } else if (partywons.some((obj: Partywon) => obj.name === states.subPageName)) {
            states.subPageNameState = {
                type: "error",
                msg: "중복된 이름은 사용할 수 없어요."
            };

            if (width >= 1024) {
                name.focus({ preventScroll: true });
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                name.focus();
            }
        } else if (states.subPageTime.length === 0) {
            states.subPageTimeState = {
                type: "error",
                msg: "가능한 시간대를 선택해 주세요."
            };
        } else {
            states.isLoading = true;

            try {
                // 검증, 저장, 알림 메일 발송은 서버에서 처리
                const post: any = await $fetch(`/api/p/${routeId}/join`, {
                    method: "post",
                    body: {
                        name: states.subPageName,
                        times: states.subPageTime,
                    }
                });

                partywons.splice(0, partywons.length, ...post.partywons);
                tables.forEach((table: Table, i: number) => {
                    table.times.forEach((time, j) => {
                        time.selected = post.tables[i].times[j].selected;
                    });
                });

                handleSubPageClose();
            } catch (err: any) {
                console.log(err);
                if (err.status === 409) {
                    states.subPageNameState = { type: "error", msg: err.data.message };
                    name.focus();
                } else {
                    toastStore.error({ text: [400, 429].includes(err.status) ? err.data.message : "저장하지 못했어요. 다시 시도해 주세요." });
                }
            }

            states.isLoading = false;
        }
    }

    const onGlobalSubPageCreate = (e: KeyboardEvent) => {
        if (states.query === '1' && isSubmitKey(e)) {
            e.preventDefault();
            handleSubPageCreate();
        }
    }

    onMounted(() => {
        window.addEventListener("keydown", onGlobalSubPageCreate);
    });

    onBeforeUnmount(() => {
        window.removeEventListener("keydown", onGlobalSubPageCreate);
    });
</script>
