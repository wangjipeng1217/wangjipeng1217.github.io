import type { ImageMetadata } from 'astro';

// 头像：把照片放进 src/assets/，命名为 avatar.jpg（也可以是 .jpeg / .png / .webp / .avif），
// 首页和“关于”页就会自动用上；没有照片时显示一个灰色的占位头像。
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/avatar.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export const avatar: ImageMetadata | undefined = Object.values(files)[0]?.default;
