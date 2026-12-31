<template>
  <div class="w-full flex justify-center px-5 pt-4 lg:pt-8 pb-6 lg:pb-20 leading-normal break-keep text-black-3">
    <div class="w-full max-w-xl">
      <PageTitle icon="lucide:message-circle" title="무엇을 도와드릴까요?">
        피드백이나 문의 사항이 있으시면 알려주세요.
      </PageTitle>

      <div class="mt-9 lg:mt-10 flex flex-col gap-6 lg:gap-7">
        <div>
          <label for="email" class="block mb-2 px-1 text-sm lg:text-[0.9375rem] font-semibold">이메일 주소 <span class="text-red-f0">*</span></label>
          <input v-bind:value="states.email" v-on:input="onEmailChange" id="email" type="text" inputmode="email" autocomplete="email" placeholder="example@example.com" v-bind:class="{ 'ring-2 ring-red-f0': states.emailState.type === 'error' }" class="w-full px-4.5 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0 h-12"/>
          <p v-if="states.emailState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.emailState.msg }}</p>
        </div>
        <fieldset id="category" class="min-w-0">
          <legend class="mb-2 px-1 text-sm lg:text-[0.9375rem] font-semibold">문의 분류 <span class="text-red-f0">*</span></legend>
          <div class="flex flex-wrap gap-2">
            <label v-for="category in FEEDBACK_CATEGORIES" :key="category" class="relative cursor-pointer select-none">
              <input v-on:change="onCategoryClick(category)" v-bind:checked="states.category === category" type="radio" name="category" class="peer sr-only"/>
              <span class="block px-3.5 py-2 rounded-full text-sm font-medium duration-200 text-gray-6 bg-gray-f lg:hover:bg-gray-e peer-checked:text-white peer-checked:bg-red-f0 lg:hover:peer-checked:bg-red-f0 peer-focus-visible:ring-2 peer-focus-visible:ring-red-fc">{{ category }}</span>
            </label>
          </div>
          <p v-if="states.categoryState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.categoryState.msg }}</p>
        </fieldset>
        <div>
          <label for="title" class="block mb-2 px-1 text-sm lg:text-[0.9375rem] font-semibold">문의 제목 <span class="text-red-f0">*</span></label>
          <input v-bind:value="states.title" v-on:input="onTitleChange" id="title" type="text" placeholder="제목을 입력해 주세요 (20자 이내)" maxlength="20" v-bind:class="{ 'ring-2 ring-red-f0': states.titleState.type === 'error' }" class="w-full px-4.5 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0 h-12"/>
          <p v-if="states.titleState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.titleState.msg }}</p>
        </div>
        <div>
          <label for="content" class="block mb-2 px-1 text-sm lg:text-[0.9375rem] font-semibold">문의 내용</label>
          <textarea v-bind:value="states.content" v-on:input="onContentChange" id="content" maxlength="5000" class="w-full px-4.5 rounded-2xl lg:text-[0.9375rem] bg-gray-f placeholder:text-gray-9 ring-inset duration-200 focus:ring-2 focus:ring-red-f0 block h-44 py-3.5"></textarea>
        </div>
      </div>

      <div class="mt-7 p-5 lg:p-6 rounded-3xl text-[0.8125rem] text-gray-6 bg-gray-f">
        <div class="flex items-center gap-2 text-sm lg:text-[0.9375rem] font-semibold text-black-3">
          <Icon name="lucide:shield-check" class="shrink-0 text-lg text-red-f0"/>
          (필수) 개인정보 수집·이용에 대한 안내
        </div>
        <p class="mt-4">파티원구함은 이용자 문의를 처리하기 위해 다음과 같이 개인정보를 수집 및 이용하며, 이용자의 개인정보를 안전하게 취급하는데 최선을 다하고 있습니다.</p>
        <dl class="my-5 p-5 flex flex-col gap-3 rounded-2xl bg-surface">
          <div class="flex gap-4">
            <dt class="w-16 shrink-0">수집 항목</dt>
            <dd class="font-medium text-black-3">이메일 주소</dd>
          </div>
          <div class="flex gap-4">
            <dt class="w-16 shrink-0">수집 목적</dt>
            <dd class="font-medium text-black-3">문의・요청・불편 사항 확인 및 처리결과 회신</dd>
          </div>
          <div class="flex gap-4">
            <dt class="w-16 shrink-0">보유 기간</dt>
            <dd class="font-medium text-black-3">6개월</dd>
          </div>
        </dl>
        <p>
          위 동의를 거부 할 권리가 있으며, 동의를 거부하실 경우 문의 처리 및 결과 회신이 제한됩니다.
          더 자세한 내용에 대해서는 <NuxtLink href="/privacy" class="underline underline-offset-2 font-semibold text-black-3 lg:hover:text-red-f0">개인정보 처리방침</NuxtLink>을 참고하시기 바랍니다.
        </p>
      </div>

      <label class="w-fit mt-5 px-1 relative flex items-center gap-2.5 text-sm lg:text-[0.9375rem] font-medium cursor-pointer select-none">
        <input v-on:change="onCheck" v-bind:checked="states.agree" id="check" type="checkbox" class="peer sr-only"/>
        <span class="w-6 h-6 shrink-0 flex justify-center items-center rounded-full text-sm duration-200 text-white bg-gray-d peer-checked:bg-red-f0 peer-focus-visible:ring-2 peer-focus-visible:ring-red-fc">
          <Icon name="lucide:check"/>
        </span>
        위 내용에 동의합니다.
      </label>
      <p v-if="states.agreeState.type === 'error'" class="mt-2 px-1 text-[0.8125rem] text-red-f0">{{ states.agreeState.msg }}</p>

      <div class="w-full h-12 mt-6">
        <Button :click="onSubmit" :isLoading="states.isLoading">문의하기</Button>
      </div>
    </div>
  </div>
  <Toast/>
</template>

<script setup lang="ts">
  useSeoMeta({
    title: "피드백 및 문의 - 파티원구함",
    ogTitle: "피드백 및 문의 - 파티원구함",
  });

  import { useToastStore } from '~/stores/toast';
  const toastStore = useToastStore();

  import { emailValidChk, FEEDBACK_CATEGORIES } from '#shared/utils/common';
  import type { State } from '#shared/types/partywon';

  interface States {
    email: string,
    emailState: State,
    category: string,
    categoryState: State,
    title: string,
    titleState: State,
    content: string,
    agree: boolean,
    agreeState: State,
    isLoading: boolean,
  }

  const states: States = reactive({
    email: "",
    emailState: { type: "", msg: "" },
    category: "",
    categoryState: { type: "", msg: "" },
    title: "",
    titleState: { type: "", msg: "" },
    content: "",
    agree: false,
    agreeState: { type: "", msg: "" },
    isLoading: false,
  });

  const onEmailChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.email = el.value;
    states.emailState = { type: "", msg: "" };
  }

  const onCategoryClick = (category: string) => {
    states.category = category;
    states.categoryState = { type: "", msg: "" };
  }

  const onTitleChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.title = el.value;
    states.titleState = { type: "", msg: "" };
  }

  const onContentChange = (e: Event) => {
    const el = e.target as HTMLTextAreaElement;
    states.content = el.value;
  }

  const onCheck = (e: Event) => {
    const el = e.target as HTMLInputElement;
    states.agree = el.checked;
    if (el.checked) states.agreeState = { type: "", msg: "" };
  }

  const onSubmit = async () => {
    if (states.isLoading) return;

    if (states.email === "") {
      states.emailState = { type: "error", msg: "이메일을 입력해 주세요." };
      moveToField("email");
    } else if (!emailValidChk(states.email)) {
      states.emailState = { type: "error", msg: "이메일 형식이 올바르지 않아요." };
      moveToField("email");
    } else if (states.category === "") {
      states.categoryState = { type: "error", msg: "카테고리를 선택해 주세요." };
      moveToField("category");
    } else if (states.title === "") {
      states.titleState = { type: "error", msg: "제목을 입력해 주세요." };
      moveToField("title");
    } else if (!states.agree) {
      states.agreeState = { type: "error", msg: "약관에 동의해야 문의를 제출할 수 있어요." };
      moveToField("check");
    } else {
      states.isLoading = true;

      try {
        await $fetch("/api/sendemail", {
          method: "post",
          body: {
            action: "feedback",
            email: states.email,
            category: states.category,
            title: states.title,
            content: states.content,
          }
        });

        Object.assign(states, { email: "", category: "", title: "", content: "", agree: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        toastStore.success({ text: "문의가 제출되었어요." });
      } catch (err: any) {
        console.log(err);
        toastStore.error({ text: [400, 429].includes(err.status) ? err.data.message : "문의를 제출하지 못했어요. 다시 시도해 주세요." });
      }

      states.isLoading = false;
    }
  }

  const onGlobalSubmit = (e: KeyboardEvent) => {
    if (isSubmitKey(e)) onSubmit();
  }

  onMounted(() => {
    window.addEventListener("keydown", onGlobalSubmit);
  });

  onUnmounted(() => {
    window.removeEventListener("keydown", onGlobalSubmit);
  });
</script>
