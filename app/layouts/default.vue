<template>
  <main class="font-sans relative min-h-screen overflow-clip">
    <Header></Header>
    <slot></slot>

    <Footer></Footer>
    <Tooltip/>
  </main>
</template>

<script setup>
  import "../assets/style.css";

  useSeoMeta({
    title: "파티원구함 - 모두가 만날 수 있는 시간 찾기",
    ogTitle: "파티원구함 - 모두가 만날 수 있는 시간 찾기",
    description: "링크 하나로 모두가 만날 수 있는 시간을 찾아요. 날짜와 시간대를 정해 공유하면, 가입 없이 이름만 적고 참여할 수 있어요.",
    ogDescription: "링크 하나로 모두가 만날 수 있는 시간을 찾아요. 날짜와 시간대를 정해 공유하면, 가입 없이 이름만 적고 참여할 수 있어요.",
    ogImage: "https://partywon.taedonn.com/img/share.png",
    twitterCard: "summary",
    twitterImage: "https://partywon.taedonn.com/img/share_square.png"
  });
</script>
