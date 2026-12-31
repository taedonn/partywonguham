<template>
  <div class="w-full min-h-[calc(100svh-4rem)] px-5 pt-4 lg:pt-8 pb-4 flex justify-center leading-normal break-keep text-black-3">
    <div v-bind:class="tablesWithDate.length > 3 ? 'max-w-3xl' : 'max-w-xl'" class="w-full flex flex-col">
      <PageTitle icon="lucide:calendar-check" :title="heading" class="mb-5 lg:mb-6">{{ DESCRIPTION }}</PageTitle>

      <AdBanner ad-slot="6230757383" class="has-data-[ad-status=filled]:mb-5 lg:has-data-[ad-status=filled]:mb-6"/>

      <TimelineView
        :partywons="partywons"
        :allowCapacity="allow_capacity"
        :capacity="capacity"
        :hours="times"
        :weeks="weeks"
        :editing="states.editing"
        :disabled="states.isLoading"
        ref="timeline"
        @change="handleTimeChange"
        @focus="cell => states.focused = cell"
      />
      <BestTimes v-if="partywons.length > 0" :days="tablesWithDate" :count="partywons.length" class="mt-3"/>

      <div class="mt-auto pt-4 sticky bottom-4 z-20 flex justify-center pointer-events-none">
        <div ref="bar" class="pointer-events-auto w-full lg:w-120 p-2 rounded-3xl text-sm ring-1 ring-gray-e dark:ring-gray-d shadow-xl shadow-black/15 bg-surface dark:bg-gray-e">
          <div v-if="states.isLeaving" role="alertdialog" aria-labelledby="leave-title" aria-describedby="leave-text">
            <div class="min-h-11 px-2.5 flex flex-col justify-center">
              <p id="leave-title" class="font-semibold">{{ states.editing ? "참여를 취소할까요?" : "내 선택을 모두 삭제할까요?" }}</p>
              <p id="leave-text" class="text-xs text-gray-6 line-clamp-3 wrap-anywhere">{{ states.editing || mine.join(", ") }}님의 이름과 선택한 시간이 모두 지워져요</p>
            </div>
            <div class="mt-1 flex gap-2">
              <button v-on:click="states.isLeaving = false" v-bind:disabled="states.isLoading" type="button" class="flex-1 h-12 rounded-2xl text-[0.9375rem] font-semibold duration-200 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">아니요</button>
              <div class="flex-1 h-12"><Button :click="handleLeave" :isLoading="states.isLoading">{{ states.editing ? "참여 취소" : "모두 삭제" }}</Button></div>
            </div>
          </div>
          <template v-else>
            <div class="flex items-center gap-2">
              <div class="min-w-0 min-h-11 pl-2.5 flex-1 flex flex-col justify-center">
                <p class="font-semibold">
                  <template v-if="barTitle">{{ barTitle }}</template>
                  <template v-else>
                    <span class="pointer-coarse:hidden">드래그해서 시간을 선택해 주세요</span>
                    <span class="hidden pointer-coarse:inline">시간을 눌러 선택해 주세요</span>
                  </template>
                </p>
                <p class="text-xs text-gray-6 line-clamp-2 wrap-anywhere">
                  <template v-if="states.focused">
                    <span class="font-semibold text-red-f0">{{ focusedNames.length }}명</span>
                    {{ focusedNames.join(", ") }}
                  </template>
                  <template v-else-if="states.editing">{{ states.editing }}님의 선택을 수정하고 있어요</template>
                  <template v-else-if="isSelecting">이름을 적으면 참여할 수 있어요</template>
                  <template v-else>파티원 <span class="font-semibold text-red-f0">{{ partywons.length }}{{ allow_capacity ? `/${capacity}` : "명" }}</span><template v-if="mine.length > 0"> · {{ mine.join(", ") }}</template><span v-else class="hidden pointer-coarse:inline"> · 꾹 눌러 움직이면 여러 칸 선택</span></template>
                </p>
              </div>
              <button v-if="isOpen" v-on:click="clearTime" v-bind:disabled="states.isLoading" type="button" v-bind:aria-label="cancelText" class="group group/tip relative min-w-11 h-11 shrink-0 flex justify-end pointer-coarse:justify-center items-center text-gray-6">
                <kbd class="pointer-coarse:hidden px-3 h-9 flex items-center rounded-xl font-sans text-xs font-semibold tracking-wide duration-200 bg-gray-f dark:bg-gray-d group-hover:bg-gray-e dark:group-hover:bg-gray-c">ESC</kbd>
                <Icon name="lucide:x" class="hidden pointer-coarse:block text-xl"/>
                <HoverTip>{{ cancelText }}</HoverTip>
              </button>
              <template v-else>
                <button v-if="mine.length > 0" v-on:click="states.isLeaving = true" type="button" aria-label="내 선택 모두 삭제" class="group/tip relative w-11 h-11 shrink-0 flex justify-center items-center rounded-2xl text-lg duration-200 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">
                  <Icon name="lucide:trash"/>
                  <HoverTip>내 선택 모두 삭제</HoverTip>
                </button>
                <button v-if="mine.length > 0" v-on:click="onEditClick" type="button" aria-label="내 선택 수정" class="group/tip relative w-11 h-11 shrink-0 flex justify-center items-center rounded-2xl text-lg duration-200 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">
                  <Icon name="lucide:pencil"/>
                  <HoverTip>내 선택 수정</HoverTip>
                </button>
                <button v-on:click="share?.open()" type="button" aria-label="공유하기" aria-haspopup="dialog" class="group/tip relative w-11 h-11 shrink-0 flex justify-center items-center rounded-2xl text-lg duration-200 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">
                  <Icon name="lucide:share-2"/>
                  <HoverTip>공유하기</HoverTip>
                </button>
              </template>
            </div>
            <div v-if="states.isPicking" class="mt-1 max-h-32 overflow-y-auto flex flex-wrap gap-2">
              <button v-for="name in mine" :key="name" v-on:click="startEdit(name)" type="button" class="max-w-full px-4 h-11 rounded-2xl font-semibold truncate duration-200 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">{{ name }}</button>
            </div>
            <div v-else-if="isOpen" class="mt-1">
              <p v-if="states.nameState.type === 'error'" role="alert" class="mb-1.5 px-2.5 text-[0.8125rem] text-red-f0">{{ states.nameState.msg }}</p>
              <div class="flex gap-2">
                <button v-if="states.editing" v-on:click="states.isLeaving = true" v-bind:disabled="states.isLoading" type="button" aria-label="참여 취소" class="group/tip relative w-12 h-12 shrink-0 flex justify-center items-center rounded-2xl text-xl duration-200 text-gray-6 bg-gray-f lg:hover:bg-gray-e dark:bg-gray-d dark:lg:hover:bg-gray-c">
                  <Icon name="lucide:trash"/>
                  <HoverTip>참여 취소</HoverTip>
                </button>
                <input type="text" placeholder="이름을 적어주세요" aria-label="이름" v-bind:value="states.name" v-on:input="handleNameChange" id="name" maxlength="20" v-bind:class="{ 'animate-shake ring-2 ring-red-f0': states.nameState.type === 'error' }" class="min-w-0 flex-1 px-4 h-12 rounded-2xl text-base lg:text-[0.9375rem] bg-gray-f dark:bg-surface placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0"/>
                <div class="group/tip relative w-12 h-12 shrink-0">
                  <Button :click="handleSubmit" :isLoading="states.isLoading" :aria-label="submitText">
                    <Icon name="lucide:corner-down-left" class="text-xl"/>
                  </Button>
                  <HoverTip>{{ submitText }}</HoverTip>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
    <ShareDialog ref="share" :title="heading" :description="DESCRIPTION" :path="`/p/${routeId}`"/>
    <Toast/>
  </div>
</template>

<script setup lang="ts">
  import { useToastStore } from '~/stores/toast';
  const toastStore = useToastStore();

  import { handleTimeArr } from '#shared/utils/common';
  import type { Partywon, Table, Time, State } from '#shared/types/partywon';

  interface States {
    name: string,
    nameState: State,
    selectedTimes: number[][],
    focused: { date: Date, time: Time } | null,
    editing: string,
    isPicking: boolean,
    isLeaving: boolean,
    isLoading: boolean,
  }

  const route = useRoute();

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
    mine,
    tables,
    capacity,
    allow_capacity
  } = data.value;

  const DESCRIPTION = "가능한 시간을 모두 선택해 주세요.";
  const heading = title || "언제 만날까요?";

  useSeoMeta({
    title: `${heading} - 파티원구함`,
    ogTitle: heading,
    description: DESCRIPTION,
    ogDescription: DESCRIPTION,
  });

  const states: States = reactive({
    name: "",
    nameState: { type: "", msg: "" },
    selectedTimes: [],
    focused: null,
    editing: "",
    isPicking: false,
    isLeaving: false,
    isLoading: false,
  });

  const timeline = useTemplateRef<{ clear: () => void, load: (name: string) => void }>("timeline");
  const bar = useTemplateRef<HTMLElement>("bar");
  const share = useTemplateRef<{ open: () => void }>("share");

  const isSelecting = computed(() => states.selectedTimes.length > 0);

  const isOpen = computed(() => isSelecting.value || states.editing !== "" || states.isPicking || states.isLeaving);

  const submitText = computed(() => states.editing ? "수정하기" : "참여하기");
  const cancelText = computed(() => states.isPicking ? "닫기" : states.editing ? "수정 그만하기" : "선택 취소");

  const focusedNames = computed(() => states.focused?.time.selected.filter(name => name !== states.editing) ?? []);

  const focusedTime = computed(() => {
    if (!states.focused) return "";
    const { date, time: { time } } = states.focused;
    return `${formatDate(date)} ${formatTime(time)} ~ ${formatTime(time + 1)}`;
  });

  const barTitle = computed(() => {
    if (focusedTime.value) return focusedTime.value;
    if (isSelecting.value) return `${states.selectedTimes.flat().length}시간 선택했어요`;
    if (states.editing) return "선택한 시간이 없어요";
    if (states.isPicking) return "누구의 선택을 수정할까요?";
    return mine.length > 0 ? "참여했어요" : "";
  });

  const tablesWithDate: Table[] = tables.map((table: Table) => ({ date: new Date(table.date), times: table.times }));

  const weeks = Array.from({ length: Math.ceil(tablesWithDate.length / 7) }, (_, i) => tablesWithDate.slice(i * 7, (i + 1) * 7));

  const times: number[] = handleTimeArr(start_time, end_time);

  const handleTimeChange = (times: number[][]) => {
    states.selectedTimes = times;
    states.isPicking = false;
    states.isLeaving = false;
  }

  const clearTime = () => {
    if (states.editing) states.name = "";
    states.editing = "";
    timeline.value?.clear();
    states.nameState = { type: "", msg: "" };
  }

  const startEdit = (name: string) => {
    states.editing = name;
    states.name = name;
    states.nameState = { type: "", msg: "" };
    timeline.value?.load(name);
  }

  const onEditClick = () => {
    if (mine.length === 1) startEdit(mine[0]);
    else states.isPicking = true;
  }

  const onEscape = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || e.isComposing || !isOpen.value || states.isLoading) return;
    if (document.querySelector("dialog[open]")) return;
    if (states.isLeaving) states.isLeaving = false;
    else clearTime();
  }

  const handleNameChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.name = el.value;
    states.nameState = { type: "", msg: "" };
  }

  const onGlobalSubmit = (e: KeyboardEvent) => {
    if (!(isSelecting.value || states.editing) || states.isLeaving || !isSubmitKey(e)) return;
    e.preventDefault();
    handleSubmit();
  }

  const setNameError = (msg: string) => {
    states.nameState = { type: "error", msg };
    document.getElementById("name")?.focus({ preventScroll: true });
  }

  const send = async (action: "join" | "edit" | "leave", body: object, message: string) => {
    states.isLoading = true;

    try {
      const post: any = await $fetch(`/api/p/${routeId}/${action}`, { method: "post", body });

      partywons.splice(0, partywons.length, ...post.partywons);
      mine.splice(0, mine.length, ...post.mine);
      tables.forEach((table: Table, i: number) => {
        table.times.forEach((time, j) => {
          time.selected = post.tables[i].times[j].selected;
        });
      });

      clearTime();
      states.name = "";
      toastStore.success({ text: message });
    } catch (err: any) {
      console.log(err);
      if (err.status === 409) setNameError(err.data.message);
      else toastStore.error({ text: [400, 403, 429].includes(err.status) ? err.data.message : "저장하지 못했어요. 다시 시도해 주세요." });
    }

    states.isLoading = false;
  }

  const handleSubmit = () => {
    if (states.isLoading) return;

    const { editing, selectedTimes: times } = states;
    const name = states.name.trim();
    if (name === "") return setNameError("이름은 빈칸으로 남길 수 없어요.");
    if (name !== editing && partywons.some((partywon: Partywon) => partywon.name === name)) {
      return setNameError(!editing && mine.includes(name) ? "이미 참여했어요. 선택을 취소하고 연필 버튼으로 수정해 주세요." : "중복된 이름은 사용할 수 없어요.");
    }
    if (!isSelecting.value) return toastStore.error({ text: "가능한 시간대를 선택해 주세요." });

    if (editing) send("edit", { target: editing, name, times }, "선택을 수정했어요.");
    else send("join", { name, times }, "참여했어요. 이 브라우저에서 다시 수정할 수 있어요.");
  }

  const handleLeave = () => {
    if (states.isLoading) return;
    if (states.editing) send("leave", { target: states.editing }, "참여를 취소했어요.");
    else send("leave", { all: true }, "내 선택을 모두 삭제했어요.");
  }

  const bottomBarTop = useBottomBarTop();
  let observer: ResizeObserver | undefined;

  const updateBarTop = () => {
    bottomBarTop.value = bar.value ? Math.round(window.innerHeight - bar.value.getBoundingClientRect().top) : 0;
  }

  onMounted(() => {
    observer = new ResizeObserver(updateBarTop);
    if (bar.value) observer.observe(bar.value);
    window.addEventListener("scroll", updateBarTop, { passive: true });
    window.addEventListener("resize", updateBarTop);
    window.addEventListener("keydown", onEscape);
    window.addEventListener("keydown", onGlobalSubmit);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    window.removeEventListener("scroll", updateBarTop);
    window.removeEventListener("resize", updateBarTop);
    window.removeEventListener("keydown", onEscape);
    window.removeEventListener("keydown", onGlobalSubmit);
    bottomBarTop.value = 0;
  });
</script>
