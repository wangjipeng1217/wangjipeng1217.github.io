// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 配置说明：https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 网站的线上网址。站点地图、RSS 和分享卡片里的链接都靠它生成；以后换成自己的域名时改这里。
  site: 'https://wangjipeng1217.github.io',

  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      // 中文页面不加前缀（/about），英文页面加 /en（/en/about）
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'zh',
        locales: { zh: 'zh-CN', en: 'en' },
      },
    }),
  ],

  markdown: {
    shikiConfig: {
      // 文章里代码块的配色：浅色、深色模式各一套
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
