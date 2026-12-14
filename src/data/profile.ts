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
  email: 'wangjipeng1217@gmail.com',
  available: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/wangjipeng1217', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jipeng-wang-426ab2386' },
  ],
};

const localized: Record<Lang, LocalizedProfile> = {
  zh: {
    name: '王吉鹏',
    role: '数据科学家 · 机械工程师',
    tagline: { before: '正在让 AI ', em: '帮机械设计师干活', after: '。' },
    description: '王吉鹏的个人网站：数据科学、机器学习与机械设计的作品和思考。',
    bio: [
      '你好，我是王吉鹏，一名数据科学家兼机械工程师，常驻江苏常州。我在昆士兰大学读的计算机科学（数据科学方向），2025 年底毕业。',
      '我做过机器学习实习，也做过轨道交通设备的海外售后。最近在开发一个 AI 辅助机械设计的 agent，让大模型真正进入设计工作流。',
      '平时喜欢钻研机器学习、深度学习和强化学习，也喜欢动手做机械设计。这个网站记录我做过的东西和想过的事。',
    ],
    now: { text: '正在开发 AI 辅助机械设计 agent', when: '2026 · 冬' },
    experience: [
      {
        period: '2026.01 — 2026.05',
        role: '售后服务工程师',
        org: '江苏剑湖视听科技有限公司',
        summary: '负责澳大利亚布里斯班轨道交通 PIS 系统海外项目，包括设备日常维护、更新和测试。',
      },
      {
        period: '2023.07 — 2023.08',
        role: '机器学习实习生',
        org: '天合富家（天合光能旗下）',
        summary: '用 K-means 聚类分析图像区域；与团队用 LangChain 和 OpenAI 大模型搭建内部问答系统。',
      },
      {
        period: '2023 — 2025',
        role: '计算机科学学士 · 数据科学方向',
        org: '昆士兰大学',
        summary: '系统学习数据分析、机器学习与深度学习，GPA 5.5/7，雅思 6.5。',
      },
    ],
    skills: ['数据分析', '机器学习', '深度学习', '强化学习', '计算机视觉', 'Python', 'SQL', '机械设计'],
    marquee: ['接受合作', '欢迎来信', 'Open to work', 'Say hello'],
  },

  en: {
    name: 'Jipeng (Jack) Wang',
    role: 'Data Scientist · Mechanical Engineer',
    tagline: { before: 'Making AI ', em: 'work for mechanical design', after: '.' },
    description: "Jipeng Wang's personal site: work and thoughts on data science, machine learning, and mechanical design.",
    bio: [
      "Hi, I'm Jipeng (Jack) Wang — a data scientist and mechanical engineer based in Changzhou, China. I studied computer science (data science major) at the University of Queensland and graduated at the end of 2025.",
      "I've worked as a machine learning intern and handled after-sales engineering for an overseas rail project. Right now I'm building an AI agent that assists mechanical design.",
      "I enjoy machine learning, deep learning, and reinforcement learning, and I like getting my hands dirty with mechanical design. This site is where I keep my projects and thoughts.",
    ],
    now: { text: 'Building an AI agent for mechanical design', when: 'Winter 2026' },
    experience: [
      {
        period: 'Jan 2026 — May 2026',
        role: 'After-sales Engineer',
        org: 'Jiangsu Jianhu Audiovisual Technology',
        summary: 'Maintenance, updates, and testing for the overseas Brisbane rail PIS system project.',
      },
      {
        period: 'Jul 2023 — Aug 2023',
        role: 'Machine Learning Intern',
        org: 'Trina Home (Trina Solar)',
        summary: 'Used K-means to analyze image regions; helped build an internal Q&A system with LangChain and OpenAI LLMs.',
      },
      {
        period: '2023 — 2025',
        role: 'B.Sc. Computer Science (Data Science)',
        org: 'University of Queensland',
        summary: 'Focused on data analytics, machine learning, and deep learning. GPA 5.5/7, IELTS 6.5.',
      },
    ],
    skills: ['Data analysis', 'Machine learning', 'Deep learning', 'Reinforcement learning', 'Computer vision', 'Python', 'SQL', 'Mechanical design'],
    marquee: ['Open to work', 'Say hello', '接受合作', '欢迎来信'],
  },
};

/** 取某种语言的完整资料（共用部分 + 这种语言的部分） */
export function getProfile(lang: Lang) {
  return { ...shared, ...localized[lang] };
}
