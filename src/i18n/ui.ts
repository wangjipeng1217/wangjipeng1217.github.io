// 网站界面上的固定文字（导航、按钮、标题等），中英文各一份
// 个人资料（名字、介绍、经历……）不在这里，在 src/data/profile.ts

export const languages = {
  zh: '中文',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'zh';

/** 写进 <html lang> 和 hreflang 的语言代码 */
export const htmlLang: Record<Lang, string> = {
  zh: 'zh-CN',
  en: 'en',
};

const zh = {
  'nav.work': '作品',
  'nav.writing': '文章',
  'nav.about': '关于',
  'nav.label': '主导航',
  'lang.label': '切换语言',
  'theme.toggle': '切换深色模式',
  skip: '跳到正文',

  'common.email': '邮箱',
  'common.viewAll': '查看全部',
  'common.readMore': '了解更多',

  'home.hello': '你好，我是',
  'home.available': '接受合作中',
  'home.unavailable': '暂时不接新项目',
  'home.selectedWork': '精选作品',
  'home.projects': '项目',
  'home.latest': '最新文章',
  'home.now': '现在',
  'home.about': '关于我',
  'home.contact': '联系我',
  'home.contactLead': '有合作想法，或者只是想打个招呼，都欢迎写信给我。',

  'work.label': '作品集',
  'work.title': '作品',
  'work.lead': '做过的一些东西：有工作项目，也有业余时间的折腾。',
  'work.back': '全部作品',
  'work.year': '年份',
  'work.tags': '类型',
  'work.visit': '访问网站',
  'work.source': '查看源码',
  'work.prev': '上一个项目',
  'work.next': '下一个项目',

  'writing.label': '博客',
  'writing.title': '文章',
  'writing.lead': '关于设计、代码和日常生活的记录。',
  'writing.back': '全部文章',
  'writing.minutes': '约 {n} 分钟读完',
  'writing.updated': '更新于',
  'writing.newer': '较新的一篇',
  'writing.older': '较早的一篇',
  'writing.empty': '还没有文章，敬请期待。',

  'about.label': '关于',
  'about.intro': '简介',
  'about.experience': '经历',
  'about.skills': '技能',
  'about.contact': '联系我',
  'about.elsewhere': '也可以在这些地方找到我',

  'footer.built': '用 Astro 搭建',
  'footer.top': '回到顶部',

  'notfound.title': '页面走丢了',
  'notfound.lead': '你要找的页面不存在，可能已经被移走或删除了。',
  'notfound.home': '回到首页',
} as const;

export type UIKey = keyof typeof zh;

const en: Record<UIKey, string> = {
  'nav.work': 'Work',
  'nav.writing': 'Writing',
  'nav.about': 'About',
  'nav.label': 'Main navigation',
  'lang.label': 'Switch language',
  'theme.toggle': 'Toggle dark mode',
  skip: 'Skip to content',

  'common.email': 'Email',
  'common.viewAll': 'View all',
  'common.readMore': 'Read more',

  'home.hello': "Hi, I'm",
  'home.available': 'Open to new projects',
  'home.unavailable': 'Not taking new projects',
  'home.selectedWork': 'Selected work',
  'home.projects': 'Projects',
  'home.latest': 'Latest writing',
  'home.now': 'Now',
  'home.about': 'About me',
  'home.contact': 'Get in touch',
  'home.contactLead': 'Have a project in mind, or just want to say hi? My inbox is open.',

  'work.label': 'Portfolio',
  'work.title': 'Work',
  'work.lead': 'Things I have made, from client projects to weekend experiments.',
  'work.back': 'All work',
  'work.year': 'Year',
  'work.tags': 'Type',
  'work.visit': 'Visit site',
  'work.source': 'View source',
  'work.prev': 'Previous project',
  'work.next': 'Next project',

  'writing.label': 'Blog',
  'writing.title': 'Writing',
  'writing.lead': 'Notes on design, code, and everyday life.',
  'writing.back': 'All writing',
  'writing.minutes': '{n} min read',
  'writing.updated': 'Updated',
  'writing.newer': 'Newer',
  'writing.older': 'Older',
  'writing.empty': 'No posts yet. Stay tuned.',

  'about.label': 'About',
  'about.intro': 'Intro',
  'about.experience': 'Experience',
  'about.skills': 'Skills',
  'about.contact': 'Get in touch',
  'about.elsewhere': 'Find me elsewhere',

  'footer.built': 'Built with Astro',
  'footer.top': 'Back to top',

  'notfound.title': 'This page wandered off',
  'notfound.lead': "The page you're looking for doesn't exist. It may have been moved or deleted.",
  'notfound.home': 'Back home',
};

export const ui: Record<Lang, Record<UIKey, string>> = { zh, en };
