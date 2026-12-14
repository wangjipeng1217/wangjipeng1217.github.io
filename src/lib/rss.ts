import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getProfile } from '../data/profile';
import { htmlLang, type Lang } from '../i18n/ui';
import { getPosts, postHref } from './content';

/** 生成某种语言的 RSS 订阅：/rss.xml 和 /en/rss.xml */
export async function buildRss(context: APIContext, lang: Lang) {
  const profile = getProfile(lang);
  const posts = await getPosts(lang);
  return rss({
    title: profile.name,
    description: profile.description,
    site: context.site ?? 'https://example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post, lang),
      categories: post.data.tags,
    })),
    customData: `<language>${htmlLang[lang].toLowerCase()}</language>`,
  });
}
