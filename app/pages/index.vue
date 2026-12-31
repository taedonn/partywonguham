<template>
  <div class="w-full flex justify-center px-5 pt-12 lg:pt-20 pb-12 lg:pb-16 leading-normal break-keep text-black-3">
    <div class="w-full max-w-3xl flex flex-col gap-20 lg:gap-32">
      <section class="flex flex-col items-center text-center">
        <h2 class="text-[1.75rem] lg:text-4xl font-bold leading-tight lg:leading-tight tracking-tight">
          약속 시간 <span class="text-red-f0">정하기!</span>
        </h2>
        <h3 class="mt-2.5 lg:mt-3 text-[0.9375rem] lg:text-base text-gray-6">
          링크 하나로 모두가 만날 수 있는 시간을 찾아요.
        </h3>
        <div class="w-full max-w-40 h-12 mt-6">
          <Button :onClick="onClick">
            약속 잡기
            <Icon name="lucide:arrow-right" class="text-lg"/>
          </Button>
        </div>
        <div class="w-full mt-10 lg:mt-14">
          <TimelineDemo/>
        </div>
      </section>

      <section>
        <h2 class="text-xl lg:text-2xl font-bold leading-snug lg:leading-snug tracking-tight">
          언제 사용하면 좋을까요?
        </h2>
        <ul class="mt-5 lg:mt-6 flex flex-col gap-3">
          <li
            v-for="talk, i in TALKS"
            :key="talk"
            v-bind:class="i % 2 === 0 ? 'self-start rounded-bl-md bg-gray-f' : 'self-end rounded-br-md text-white bg-red-f0'"
            class="px-5 lg:px-6 py-3.5 lg:py-4 rounded-3xl text-sm lg:text-[0.9375rem] font-medium"
          >
            {{ talk }}
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-xl lg:text-2xl font-bold leading-snug lg:leading-snug tracking-tight">
          어떻게 사용해요?
        </h2>
        <ol class="mt-5 lg:mt-6 p-6 lg:p-8 rounded-3xl bg-gray-f">
          <li v-for="step, i in STEPS" :key="step.icon" class="group relative pb-8 last:pb-0 flex items-center gap-4 lg:gap-5">
            <div class="group-last:hidden w-0.5 h-full absolute left-5.25 top-1/2 bg-red-fe"></div>
            <div class="w-11 h-11 relative shrink-0 flex justify-center items-center rounded-2xl text-xl text-red-f0 bg-red-fe">
              <Icon v-bind:name="step.icon"/>
            </div>
            <div>
              <div class="text-xs font-bold text-red-f0">{{ i + 1 }}단계</div>
              <p class="mt-0.5 text-sm lg:text-[0.9375rem] font-semibold">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <h2 class="text-xl lg:text-2xl font-bold leading-snug lg:leading-snug tracking-tight">
          이런 점이 편해요
        </h2>
        <ul class="mt-5 lg:mt-6 grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          <li v-for="feature in FEATURES" :key="feature.title" class="p-5 lg:p-6 rounded-3xl bg-gray-f">
            <Icon v-bind:name="feature.icon" class="text-2xl text-red-f0"/>
            <div class="mt-3 text-sm lg:text-[0.9375rem] font-bold">{{ feature.title }}</div>
            <p class="mt-1 text-[0.8125rem] text-gray-6">{{ feature.text }}</p>
          </li>
        </ul>
      </section>

      <section class="px-6 lg:px-10 py-9 lg:py-12 relative rounded-3xl bg-gray-f overflow-hidden max-lg:text-center">
        <div aria-hidden="true" class="hidden lg:grid absolute -right-6 -top-6 grid-cols-4 gap-2 -rotate-8 mask-l-from-40% mask-l-to-100%">
          <div v-for="opacity, i in PATTERN" :key="i" class="w-20 h-10 rounded-lg overflow-hidden bg-surface">
            <div v-bind:style="`opacity: ${opacity}`" class="w-full h-full bg-gray-d"></div>
          </div>
        </div>
        <h2 class="relative text-xl lg:text-2xl font-bold leading-snug lg:leading-snug tracking-tight">
          궁금한 점이 있으신가요?
        </h2>
        <h3 class="relative mt-1.5 text-sm lg:text-[0.9375rem] text-gray-6">
          불편한 점이나 바라는 기능도 편하게 알려주세요.
        </h3>
        <div class="relative w-full max-w-40 h-12 mt-5 lg:mt-6 max-lg:mx-auto">
          <NuxtLink to="/feedback" class="w-full h-full flex justify-center items-center gap-2.5 rounded-2xl text-[0.9375rem] font-semibold duration-200 text-surface bg-black-3 lg:hover:opacity-85">
            문의하기
            <Icon name="lucide:arrow-right" class="text-lg"/>
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { MAX_CAPACITY, MAX_DATES } from '#shared/utils/common';

  const router = useRouter();

  const TALKS = [
    "약속을 단톡에서 정하기 힘들어요.",
    "모두가 가능한 시간을 한 눈에 보고 싶어요.",
    "약속에 대한 것들만 따로 기록하고 싶어요.",
  ];

  const STEPS = [
    { icon: "lucide:calendar-days", text: "인원수, 날짜, 시간대를 선택해서 일정을 만들어요." },
    { icon: "lucide:link", text: "링크를 다른 사람들과 공유해요." },
    { icon: "lucide:clock", text: "가능한 시간을 선택해요. 선택한 사람이 많은 시간대는 색이 진해져요." },
    { icon: "lucide:bell", text: "알림 수신에 동의한 분들에 한해서 인원수가 채워지면 알림을 보내요." },
  ];

  const FEATURES = [
    { icon: "lucide:user-check", title: "가입 없이", text: "이름만 적으면 바로 참여할 수 있어요." },
    { icon: "lucide:users", title: `최대 ${MAX_CAPACITY}명`, text: "인원수는 정하지 않아도 괜찮아요." },
    { icon: "lucide:calendar-range", title: `최대 ${MAX_DATES}일`, text: "여러 날짜를 한 번에 고를 수 있어요." },
    { icon: "lucide:clock", title: "한 시간 단위", text: "가능한 시간을 드래그로 선택해요." },
    { icon: "lucide:mail-check", title: "이메일 알림", text: "인원이 모두 모이면 메일로 알려줘요." },
    { icon: "lucide:trash", title: "자동 삭제", text: "마지막 날짜에서 30일이 지나면 지워져요." },
  ];

  const PATTERN = [
    0, 0.3, 0, 0.3,
    0.3, 0.6, 0.3, 0,
    0.3, 1, 0.6, 0.3,
    0.6, 1, 1, 0.3,
    0, 0.6, 0.3, 0,
    0, 0.3, 0, 0.3,
  ];

  const onClick = () => {
    router.push("/create");
  }
</script>
