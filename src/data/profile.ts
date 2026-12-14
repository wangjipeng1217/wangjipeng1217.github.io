// ============================================================
// 个人资料：把这里的占位内容换成你自己的
// 上半部分（邮箱、社交链接）两种语言共用，下半部分中英文各一份
// ============================================================

import type { Lang } from '../i18n/ui';
import type { IconName } from '../lib/icons';

export interface SocialLink {
  label: string;
  href: string;
  /** 首页大卡片里显示图标的链接，目前支持 'github' */
  icon?: IconName;
}

export interface Experience {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export interface LocalizedProfile {
  name: string;
  /** 一句话身份，显示在关于页大标题下面和浏览器标签上 */
  role: string;
  /** 首页名字下面那句话；em 部分会用宋体斜体 + 克莱因蓝强调 */
  tagline: { before: string; em: string; after: string };
  /** 搜索引擎和分享卡片里显示的简介 */
  description: string;
  /** 关于页的自我介绍，一项是一段；第一段也会显示在首页 */
  bio: string[];
  /** 首页“现在”卡片：最近在忙什么 */
  now: { text: string; when: string };
  experience: Experience[];
  skills: string[];
  /** 首页底部跑马灯里滚动的文字 */
  marquee: string[];
}

interface SharedProfile {
  email: string;
  /** true 显示“接受合作中”，false 显示“暂时不接新项目” */
  available: boolean;
  socials: SocialLink[];
}

const shared: SharedProfile = {
  email: 'hello@example.com',
  available: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
    { label: 'X / Twitter', href: 'https://x.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
};

const localized: Record<Lang, LocalizedProfile> = {
  zh: {
    name: '你的名字',
    role: '设计师 · 开发者',
    tagline: { before: '设计师，也是', em: '写代码的人', after: '。' },
    description: '你的名字的个人网站：作品、文章，和一些关于我的事。',
    bio: [
      '你好，我是你的名字。这里用两三句话介绍自己：你在做什么、关心什么、擅长什么。',
      '再写一段你的经历或做事方式。比如：我喜欢把复杂的事情做简单，相信好的设计用起来不费力。',
      '工作之外，我喜欢读书、散步和拍照。这个网站记录我做过的东西，和想过的事。',
    ],
    now: { text: '在做这个网站', when: '2026 · 冬' },
    experience: [
      {
        period: '2024 — 至今',
        role: '产品设计师',
        org: '某某科技',
        summary: '负责核心产品的交互和视觉设计，搭建团队的设计系统。',
      },
      {
        period: '2021 — 2024',
        role: '前端工程师',
        org: '某某工作室',
        summary: '用 TypeScript 和 React 开发客户项目，参与过十几个网站和小程序。',
      },
      {
        period: '2017 — 2021',
        role: '视觉传达设计 本科',
        org: '某某大学',
        summary: '学习字体、版式和品牌设计。',
      },
    ],
    skills: ['产品设计', '交互设计', '设计系统', 'TypeScript', 'React', 'Astro', 'Figma', '写作'],
    marquee: ['接受合作', '欢迎来信', 'Open to work', 'Say hello'],
  },

  en: {
    name: 'Your Name',
    role: 'Designer · Developer',
    tagline: { before: 'A designer who also ', em: 'writes code', after: '.' },
    description: "Your Name's personal website: work, writing, and a little about me.",
    bio: [
      "Hi, I'm Your Name. Use two or three sentences here to say what you do, what you care about, and what you're good at.",
      'Add a paragraph about your background or how you work. For example: I like making complicated things simple, and I believe good design should feel effortless.',
      'Outside of work I read, walk, and take photos. This site keeps track of things I have made and thought about.',
    ],
    now: { text: 'Building this website', when: 'Winter 2026' },
    experience: [
      {
        period: '2024 — now',
        role: 'Product Designer',
        org: 'Some Tech Co.',
        summary: 'Interaction and visual design for the core product; built the team design system.',
      },
      {
        period: '2021 — 2024',
        role: 'Front-end Engineer',
        org: 'Some Studio',
        summary: 'Built a dozen client websites and mini-programs with TypeScript and React.',
      },
      {
        period: '2017 — 2021',
        role: 'B.A. Visual Communication',
        org: 'Some University',
        summary: 'Studied type, layout, and brand design.',
      },
    ],
    skills: ['Product design', 'Interaction design', 'Design systems', 'TypeScript', 'React', 'Astro', 'Figma', 'Writing'],
    marquee: ['Open to work', 'Say hello', '接受合作', '欢迎来信'],
  },
};

/** 取某种语言的完整资料（共用部分 + 这种语言的部分） */
export function getProfile(lang: Lang) {
  return { ...shared, ...localized[lang] };
}
