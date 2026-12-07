export default defineNuxtConfig({
  // App
  css: ['~/assets/css/global.css'],
  app: {
    head: {
      htmlAttrs: {
        class: 'bg-bg',
      },
      meta: [
        { name: 'theme-color', content: '#FFFCF0' },
        { name: 'theme-color', content: '#100F0F', media: '(prefers-color-scheme: dark)' },
      ],
    },
  },

  // Dev
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Build
  builder: 'vite',
  nitro: {
    preset: 'cloudflare-module',
    cloudflare: {
      deployConfig: true,
      wrangler: {
        name: 'personal-website',
        preview_urls: false,
        workers_dev: false,
        d1_databases: [
          {
            binding: 'DB',
            database_name: 'personal-website',
            database_id: '8b571b90-c792-452d-92b4-a0f783c92b40',
          },
        ],
      },
    },
  },

  // Modules
  modules: [
    '@nuxt/eslint',
    '@unocss/nuxt',
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    '@nuxt/image',
    '@nuxt/content',
    '@nuxtjs/seo',
    '@nuxt/scripts',
    '@nuxt/hints',
    '@nuxt/a11y',
  ],
  eslint: {
    config: {
      standalone: false,
    },
  },
  fonts: {
    provider: 'local',
    families: [
      {
        name: 'Geist',
        weights: [400],
        global: true,
      },
      {
        name: 'Geist Mono',
        weights: [400],
        global: true,
      },
      {
        name: 'Geist Serif',
        weights: [300, 400],
        global: true,
      },
    ],
  },
  image: {
    format: ['avif', 'webp'],
    dir: 'assets/images',
  },
  scripts: {
    registry: {
      cloudflareWebAnalytics: {
        token: 'a290ea7ec4d44f0a9f5d8e1461bbe9e0',
        trigger: 'onNuxtReady',
      },
    },
  },
  content: {
    database: {
      type: 'd1',
      bindingName: 'DB',
    },
    experimental: {
      sqliteConnector: 'native',
    },
  },
  // SEO
  site: {
    url: 'https://tobyngn.me',
    name: 'Toby Nguyen',
    description: 'Toby Nguyen\'s personal website',
    defaultLocale: 'en',
  },
  robots: {
    blockNonSeoBots: true,
  },
  schemaOrg: {
    enabled: false,
  },
  sitemap: {
    zeroRuntime: true,
  },
  aiReady: {
    enabled: false,
  },
  skewProtection: {
    enabled: false,
  },
})
