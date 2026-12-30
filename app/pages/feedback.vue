<template>
    <div class="w-full flex justify-center px-5 lg:px-0 pt-5 lg:pt-24 pb-24 leading-relaxed text-black-3">
        <div class="w-3xl">
            <div class="px-6 py-10 lg:px-14 flex flex-col lg:flex-row items-center gap-8 lg:gap-14 rounded-xl bg-orange-fe">
                <div aria-hidden="true" class="relative w-40 h-32 shrink-0">
                    <div class="w-24 h-24 absolute left-8 top-4 flex justify-center items-center rounded-3xl text-5xl text-white bg-orange-f6">
                        <Icon name="fa6-solid:comment-dots"/>
                    </div>
                    <div class="w-12 h-12 absolute right-0 top-0 flex justify-center items-center rounded-full border-4 border-orange-fe text-lg text-orange-f6 bg-white">
                        <Icon name="fa6-solid:lightbulb"/>
                    </div>
                    <div class="w-12 h-12 absolute left-0 bottom-0 flex justify-center items-center rounded-full border-4 border-orange-fe text-lg text-orange-f6 bg-white">
                        <Icon name="fa6-solid:envelope"/>
                    </div>
                    <div class="w-10 h-10 absolute right-3 bottom-0 flex justify-center items-center rounded-full border-4 border-orange-fe text-sm text-white bg-orange-f3">
                        <Icon name="fa6-solid:heart"/>
                    </div>
                </div>
                <div class="text-center lg:text-left">
                    <h2 class="text-2xl font-bold">무엇을 도와드릴까요?</h2>
                    <p class="mt-3">
                        피드백이나 문의 사항이 있으시면 알려주세요.<br/>
                        최대한 빠른 시일 내에 답변 드릴게요.
                    </p>
                </div>
            </div>
            <div class="mt-12 leading-relaxed">
                <div class="text-sm text-right"><span class="text-red-e">*</span> 필수 입력 사항</div>
                <div class="w-full h-px mt-2 bg-gray-4"></div>
                <div class="w-full my-5 flex">
                    <label for="email" class="w-32 lg:w-36 h-full mt-3 pl-5 flex items-center shrink-0 font-semibold">이메일 주소 <span class="ml-0.5 text-red-e">*</span></label>
                    <div class="w-full">
                        <input v-bind:value="states.email" v-on:input="onEmailChange" id="email" type="text" placeholder="example@example.com" class="w-full px-3 py-2.5 border border-gray-6 placeholder:text-gray-9"/>
                        <div v-if="states.emailState.type === 'error'" class="w-full mt-2 text-xs text-red-e">
                            {{ states.emailState.msg }}
                        </div>
                    </div>
                </div>
                <div class="w-full h-px bg-gray-4"></div>
                <div class="w-full my-5 flex">
                    <div class="w-32 lg:w-36 h-full mt-3 pl-5 flex items-center shrink-0 font-semibold">문의 분류 <span class="ml-0.5 text-red-e">*</span></div>
                    <div class="w-full flex flex-col">
                        <div data-select="category">
                            <input v-model="states.categoryShow" type="checkbox" id="category" class="hidden peer"/>
                            <label for="category" class="block group relative w-full px-4 py-2.5 cursor-pointer border border-gray-6">
                                <div class="relative w-full select-none">
                                    {{ states.category || "카테고리 선택" }}
                                    <Icon name="fa6-solid:angle-down" class="group-peer-checked:rotate-180 absolute right-1 top-1/2 -translate-y-1/2"/>
                                </div>
                                <ul v-if="states.categoryShow" id="category-select" class="w-[calc(100%+2px)] h-32 overflow-y-auto py-2 absolute z-10 -left-px top-11.5 border border-gray-6 bg-white">
                                    <li v-for="category in FEEDBACK_CATEGORIES" v-on:click="onCategoryClick(category)" class="select-none w-full px-4 py-1 lg:hover:bg-orange-fe">{{ category }}</li>
                                </ul>
                            </label>
                        </div>
                        <div v-if="states.categoryState.type === 'error'" class="w-full mt-2 text-xs text-red-e">
                            {{ states.categoryState.msg }}
                        </div>
                    </div>
                </div>
                <div class="w-full h-px bg-gray-d"></div>
                <div class="w-full my-5 flex">
                    <label for="title" class="w-32 lg:w-36 h-full mt-3 pl-5 flex items-center shrink-0 font-semibold">문의 제목 <span class="ml-0.5 text-red-e">*</span></label>
                    <div class="w-full">
                        <input v-bind:value="states.title" v-on:input="onTitleChange" id="title" type="text" placeholder="제목을 입력해 주세요 (20자 이내)" maxlength="20" class="w-full px-4 py-2.5 border border-gray-6 placeholder:text-gray-9"/>
                        <div v-if="states.titleState.type === 'error'" class="w-full mt-2 text-xs text-red-e">
                            {{ states.titleState.msg }}
                        </div>
                    </div>
                </div>
                <div class="w-full h-px bg-gray-d"></div>
                <div class="w-full my-5 flex">
                    <label for="content" class="w-32 lg:w-36 h-full mt-3 pl-5 flex items-center shrink-0 font-semibold">문의 내용</label>
                    <textarea v-bind:value="states.content" v-on:input="onContentChange" id="content" maxlength="5000" class="w-full h-60 px-4 py-2.5 border border-gray-6 placeholder:text-gray-9"></textarea>
                </div>
                <div class="w-full h-px bg-gray-4"></div>
                <div class="text-base mt-12">개인정보 수집·이용에 대한 안내</div>
                <div class="font-semibold mt-3">(필수) 개인정보 수집·이용에 대한 안내</div>
                <div class="mt-8 text-gray-6">파티원구함은 이용자 문의를 처리하기 위해 다음과 같이 개인정보를 수집 및 이용하며, 이용자의 개인정보를 안전하게 취급하는데 최선을 다하고 있습니다.</div>
                <div class="flex flex-col lg:flex-row mt-8 border-y-2 border-gray-d text-gray-6">
                    <div class="w-full lg:w-1/3 flex lg:block lg:border-r border-b lg:border-b-0 border-gray-d">
                        <div class="w-32 lg:w-full p-4 border-r lg:border-r-0 lg:border-b border-gray-d">수집 항목</div>
                        <div class="w-full p-4">이메일 주소</div>
                    </div>
                    <div class="w-full lg:w-1/3 flex lg:block lg:border-r border-b lg:border-b-0 border-gray-d">
                        <div class="w-32 lg:w-full p-4 border-r lg:border-r-0 lg:border-b border-gray-d">수집 목적</div>
                        <div class="w-full p-4">문의・요청・불편 사항 확인 및 처리결과 회신</div>
                    </div>
                    <div class="w-full lg:w-1/3 flex lg:block border-b lg:border-b-0 border-gray-d">
                        <div class="w-32 lg:w-full p-4 border-r lg:border-r-0 lg:border-b border-gray-d">보유 기간</div>
                        <div class="w-full p-4">6개월</div>
                    </div>
                </div>
                <div class="mt-8 text-gray-6">
                    위 동의를 거부 할 권리가 있으며, 동의를 거부하실 경우 문의 처리 및 결과 회신이 제한됩니다.<br class="hidden sm:block"/>
                    더 자세한 내용에 대해서는 <NuxtLink href="/privacy" class="underline underline-offset-2 font-semibold text-black-3 lg:hover:text-orange-f6">개인정보 처리방침</NuxtLink>을 참고하시기 바랍니다.
                </div>
                <div class="mt-10 flex items-center gap-2 text-black-3">
                    <input v-on:change="onCheck" v-bind:checked="states.agree" id="check" type="checkbox" class="peer hidden"/>
                    <label for="check" class="group w-5 h-5 flex justify-center items-center text-lg cursor-pointer">
                        <Icon name="fa6-regular:square-check" class="group-peer-checked:hidden block"/>
                        <Icon name="fa6-solid:square-check" class="group-peer-checked:block hidden text-orange-f6"/>
                    </label>
                    <div class="mb-px">위 내용에 동의합니다.</div>
                </div>
                <div v-if="states.agreeState.type === 'error'" class="w-full mt-2 text-xs text-red-e">
                    {{ states.agreeState.msg }}
                </div>
                <div class="w-full mt-12 flex justify-end">
                    <div class="w-40 lg:w-44 h-12">
                        <Button :click="onSubmit" :isLoading="states.isLoading">문의하기</Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <Toast/>
</template>

<script setup lang="ts">
    import { useToastStore } from '~/stores/toast';
    const toastStore = useToastStore();

    import { emailValidChk, FEEDBACK_CATEGORIES } from '#shared/utils/common';
    import type { State } from '#shared/types/partywon';

    interface States {
        email: string,
        emailState: State,
        category: string,
        categoryShow: boolean,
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
        categoryShow: false,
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

    const onMouseDown = (e: MouseEvent) => {
        const el = e.target as HTMLElement;
        if (!el.closest('[data-select="category"]')) states.categoryShow = false;
    }

    const onSubmit = async () => {
        if (states.isLoading) return;

        const width = window.innerWidth;
        const email = document.getElementById("email") as HTMLInputElement;
        const title = document.getElementById("title") as HTMLInputElement;

        if (states.email === "") {
            states.emailState = { type: "error", msg: "이메일을 입력해 주세요." };
            
            if (width >= 1024) {
                email.focus({ preventScroll: true });
                window.scrollTo({ top: 160, behavior: 'smooth' });
            } else {
                email.focus();
            }
        } else if (!emailValidChk(states.email)) {
            states.emailState = { type: "error", msg: "이메일 형식이 올바르지 않아요." };
            
            if (width >= 1024) {
                email.focus({ preventScroll: true });
                window.scrollTo({ top: 160, behavior: 'smooth' });
            } else {
                email.focus();
            }
        } else if (states.category === "") {
            states.categoryState = { type: "error", msg: "카테고리를 선택해 주세요." };

            if (width >= 1024) {
                window.scrollTo({ top: 240, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 240 });
            }
        } else if (states.title === "") {
            states.titleState = { type: "error", msg: "제목을 입력해 주세요." };

            if (width >= 1024) {
                title.focus({ preventScroll: true });
                window.scrollTo({ top: 320, behavior: 'smooth' });
            } else {
                title.focus();
            }
        } else if (!states.agree) {
            states.agreeState = { type: "error", msg: "약관에 동의해야 문의를 제출할 수 있어요." };

            if (width >= 1024) {
                window.scrollTo({ top: document.body.offsetHeight, behavior: "smooth" });
            } else {
                window.scrollTo({ top: document.body.offsetHeight });
            }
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
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("keydown", onGlobalSubmit);
    });

    onUnmounted(() => {
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("keydown", onGlobalSubmit);
    });
</script>
