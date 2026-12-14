import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 文章：src/content/blog/zh/*.md（中文）和 src/content/blog/en/*.md（英文）
// 中英文用同一个文件名，网站就会把它们当成同一篇文章的两种语言
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // draft: true 的文章只在本地预览时显示，不会发布出去
    draft: z.boolean().default(false),
  }),
});

// 项目：src/content/projects/zh/*.md 和 src/content/projects/en/*.md
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.number().int(),
      // 封面图：写相对于这个 md 文件的路径，比如 ./alpha.png；不写就自动生成一张蓝色占位图
      cover: image().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      tags: z.array(z.string()).default([]),
      // featured: true 的项目会出现在首页
      featured: z.boolean().default(false),
      // 排序：数字越小越靠前
      order: z.number().default(100),
    }),
});

export const collections = { blog, projects };
