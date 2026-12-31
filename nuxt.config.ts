import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-30',
  devtools: { enabled: false },
  pages: true,
  modules: [
    '@nuxtjs/robots',
    '@nuxtjs/google-adsense',
    '@nuxtjs/sitemap',
    '@nuxt/icon',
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
      lightningcss: { errorRecovery: true }
    }
  },
  site: {
    url: 'https://partywon.taedonn.com'
  },
  robots: {
    disallow: ['/p/*'],
    groups: [
      {
        userAgent: ['kakaotalk-scrap', 'facebookexternalhit', 'Twitterbot', 'TelegramBot', 'Slackbot-LinkExpanding', 'Discordbot'],
        allow: ['/']
      }
    ],
    sitemap: '/sitemap.xml'
  },
  icon: {
    mode: 'svg',
    fallbackToApi: false,
    clientBundle: { scan: true }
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
      ],
      script: [
        {
          innerHTML: "if(/(?:^|; )theme=dark(?:;|$)/.test(document.cookie))document.documentElement.classList.add('dark')",
          tagPosition: 'head',
          tagPriority: 'critical'
        }
      ]
    }
  },
  routeRules: {
    '/**': { isr: 60 },
    '/p/**': { isr: false },
    '/api/**': { isr: false }
  },
  runtimeConfig: {
    firebaseServiceAccountKey: '',
    emailId: '',
    emailPassword: '',
    public: {
      kakaoJsKey: 'ee322d088f4647c8707d44d0db4feefa'
    }
  },
  gtag: {
    enabled: process.env.NODE_ENV === 'production',
    id: 'G-BEGXJ5QV11'
  }
})