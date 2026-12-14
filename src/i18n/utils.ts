import { defaultLang, ui, type Lang, type UIKey } from './ui';

// 部署在子路径时（比如 GitHub Pages 的 /仓库名/），所有站内链接都要带上它
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 取界面文字：const t = useTranslations('zh'); t('nav.work') → “作品” */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    let text = ui[lang][key] ?? ui[defaultLang][key];
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replace(`{${name}}`, String(value));
      }
    }
    return text;
  };
}

function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) return pathname.slice(BASE.length) || '/';
  return pathname;
}

/** 去掉语言前缀：/en/blog/a → /blog/a */
export function stripLang(pathname: string): string {
  const path = stripBase(pathname);
  if (path === '/en' || path === '/en/') return '/';
  if (path.startsWith('/en/')) return path.slice(3);
  return path;
}

/** 给站内路径加上语言前缀：('/blog', 'en') → /en/blog/ */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefix = lang === defaultLang ? BASE : `${BASE}/${lang}`;
  return withTrailingSlash(`${prefix}${clean}`);
}

/**
 * 页面地址统一以 / 结尾（/about/），和构建出来的 about/index.html 对应。
 * 这样 GitHub Pages 不用再多跳转一次，规范网址和站点地图里的地址也都一致。
 * 像 /rss.xml 这样带扩展名的文件地址保持不变。
 */
function withTrailingSlash(path: string): string {
  if (path.endsWith('/') || /\.[a-z0-9]+$/i.test(path)) return path;
  return `${path}/`;
}

/** 当前页面在另一种语言里的地址：/about ↔ /en/about */
export function getAlternateUrl(url: URL, target: Lang): string {
  return localizePath(stripLang(url.pathname), target);
}

/** 日期格式：中文 “2026 年 12 月 8 日 / 12-08”，英文 “Dec 8, 2026 / Dec 08” */
export function formatDate(date: Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
  if (lang === 'zh') {
    const y = date.getUTCFullYear();
    const m = date.getUTCMonth() + 1;
    const d = date.getUTCDate();
    if (style === 'long') return `${y} 年 ${m} 月 ${d} 日`;
    return `${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }
  const options: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
      : { month: 'short', day: '2-digit', timeZone: 'UTC' };
  return new Intl.DateTimeFormat('en', options).format(date);
}
