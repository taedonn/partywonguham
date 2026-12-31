<template>
  <div class="w-full h-0 opacity-0 pointer-events-none has-data-[ad-status=filled]:h-25 has-data-[ad-status=filled]:opacity-100 has-data-[ad-status=filled]:pointer-events-auto transition-[height,margin,opacity] duration-300 delay-300">
    <Adsbygoogle
      :ad-slot="adSlot"
      :ad-style="{ display: 'block', width: '100%', height: '100px' }"
      data-full-width-responsive="false"
    />
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    adSlot: string,
  }>();

  // 구글 제공 코드. 수정하지 말 것
  useHead({
    script: [
      { key: "ad-recovery", src: "https://fundingchoicesmessages.google.com/i/pub-7819549426971576?ers=1", async: true },
      {
        key: "ad-recovery-signal",
        tagPosition: "bodyClose",
        innerHTML: "(function() {function signalGooglefcPresent() {if (!window.frames['googlefcPresent']) {if (document.body) {const iframe = document.createElement('iframe'); iframe.style = 'width: 0; height: 0; border: none; z-index: -1000; left: -1000px; top: -1000px;'; iframe.style.display = 'none'; iframe.name = 'googlefcPresent'; document.body.appendChild(iframe);} else {setTimeout(signalGooglefcPresent, 0);}}}signalGooglefcPresent();})();",
      },
    ],
  });
</script>
