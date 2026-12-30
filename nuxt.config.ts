import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/4.x/api/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-30',
  devtools: { enabled: false }, // @vue/devtools-core와 버전 충돌로 개발 서버 화면이 멈춰서 끔
  pages: true, // 페이지 라우팅
  modules: [
    '@nuxtjs/robots',
    '@nuxtjs/google-adsense',
    '@nuxtjs/sitemap',
    '@nuxt/icon',
    '@nuxt/image',
    '@pinia/nuxt',
    'nuxt-gtag'
  ],
  css: [
    '~/assets/pretendard.css',
    '~/assets/main.css'
  ],
  vite: {
    plugins: [tailwindcss()],
    css: {
      // @nuxtjs/google-adsense의 잘못된 CSS(display:none important!) 때문에 빌드가 실패하지 않도록 해당 선언만 건너뜀
      lightningcss: { errorRecovery: true }
    }
  },
  site: { // robots, sitemap에서 사용하는 사이트 주소
    url: 'https://partywon.taedonn.com'
  },
  robots: {
    disallow: ['/create?step=*', '/p/*'],
    sitemap: '/sitemap.xml'
  },
  icon: {
    mode: 'svg',
    fallbackToApi: false,
    clientBundle: { scan: true } // 화면에 쓰는 아이콘을 번들에 넣어 추가 요청 없이 표시
  },
  googleAdsense: {
    id: 'ca-pub-7819549426971576'
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'ko'
      },
      meta: [
        {
          name: 'naver-site-verification',
          content: '7a2dc0fff377a5d96fc033a03dc2d609de64cdec'
        }
      ]
    }
  },
  routeRules: { // https://github.com/danielroe/nuxt-vercel-isr
    '/**': { isr: 60 },
    '/p/**': { isr: false }, // 참여 현황이 바로 보이도록 약속 페이지는 캐시하지 않음
    '/api/**': { isr: false } // API 응답은 캐시하지 않음
  },
  runtimeConfig: {
    // 서버 전용 비밀값 (public에 넣으면 브라우저에 노출됨)
    firebaseServiceAccountKey: '',
    emailId: '',
    emailPassword: ''
  },
  gtag: {
    id: process.env.NUXT_PUBLIC_FIREBASE_MEASUREMENT_ID
  }
})