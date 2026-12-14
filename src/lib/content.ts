import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { localizePath } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

/** 文件放在 zh/ 还是 en/ 文件夹里，决定了它是哪种语言 */
export function entryLang(id: string): Lang {
  return id.startsWith('en/') ? 'en' : 'zh';
}

/** 去掉语言文件夹，得到网址里用的名字：zh/hello-world → hello-world */
export function entrySlug(id: string): string {
  return id.replace(/^(zh|en)\//, '');
}

// 草稿只在本地预览（npm run dev）时显示
const showDrafts = import.meta.env.DEV;

/** 某种语言的全部文章，新的在前 */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    (entry) => entryLang(entry.id) === lang && (showDrafts || !entry.data.draft),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** 某种语言的全部项目，按 order 排序 */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const projects = await getCollection('projects', (entry) => entryLang(entry.id) === lang);
  return projects.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export function postHref(post: Post, lang: Lang): string {
  return localizePath(`/blog/${entrySlug(post.id)}`, lang);
}

export function projectHref(project: Project, lang: Lang): string {
  return localizePath(`/projects/${entrySlug(project.id)}`, lang);
}

/** 另一种语言里有同名的文章 / 项目就链过去，没有就退回到列表页 */
export async function alternateHref(
  kind: 'blog' | 'projects',
  slug: string,
  target: Lang,
): Promise<string> {
  const ids =
    kind === 'blog'
      ? (await getPosts(target)).map((entry) => entry.id)
      : (await getProjects(target)).map((entry) => entry.id);
  const exists = ids.some((id) => entrySlug(id) === slug);
  return localizePath(exists ? `/${kind}/${slug}` : `/${kind}`, target);
}

/** 估算阅读时间：中文约 400 字 / 分钟，英文约 220 词 / 分钟 */
export function readingMinutes(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, ' ');
  const cjk = text.match(/[㐀-鿿豈-﫿]/g)?.length ?? 0;
  const words =
    text.replace(/[㐀-鿿豈-﫿]/g, ' ').match(/[A-Za-z0-9'’-]+/g)?.length ?? 0;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

/** 占位图上的字：英文取前两个单词的首字母，中文取第一个字 */
export function initials(title: string): string {
  const trimmed = title.trim();
  if (/^[A-Za-z0-9]/.test(trimmed)) {
    const words = trimmed.match(/[A-Za-z0-9]+/g) ?? [];
    return words
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }
  return Array.from(trimmed)[0] ?? '·';
}
