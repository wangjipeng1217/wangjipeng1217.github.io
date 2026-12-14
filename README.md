# 我的个人网站

极简便当格 × 克莱因蓝，中英双语。用 [Astro](https://astro.build) 生成静态网站。

线上地址：<https://wangjipeng1217.github.io>

## 快速开始

需要先装好 Node.js 22.23 或更新的版本（这台电脑已经装了 26）。在这个文件夹里打开终端：

```powershell
npm install      # 第一次运行前安装依赖（装过了可以跳过）
npm run dev      # 本地预览，浏览器打开 http://localhost:4321
npm run build    # 生成正式网站，结果在 dist 文件夹
npm run preview  # 预览 dist 里生成好的网站
```

预览时改完文件并保存，浏览器会自动刷新。

> 如果终端提示找不到 `npm`，关掉终端重新打开（刚装完 Node.js 时会遇到）。

## 改成你自己的

| 想改什么 | 改哪里 |
|---|---|
| 名字、一句话介绍、经历、技能、邮箱、社交链接 | `src/data/profile.ts` |
| 头像 | 把照片放进 `src/assets/`，命名为 `avatar.jpg`（也可以是 png / webp） |
| 导航、按钮等界面上的字 | `src/i18n/ui.ts` |
| 颜色、字体、圆角 | `src/styles/global.css` 最上面的变量 |
| 网址（换成自己的域名时再改） | `astro.config.mjs` 里的 `site` |
| 浏览器标签上的小图标 | `public/favicon.svg` |

## 写文章

在 `src/content/blog/zh/` 里新建一个 `.md` 文件，开头写上：

```md
---
title: 文章标题
description: 一句话简介
date: 2026-12-13
tags: [随笔, 设计]
draft: false   # 改成 true 就是草稿，只在本地预览时显示
---

正文从这里开始，用 Markdown 写。
```

- 文件名就是网址：`my-first-post.md` 对应 `/blog/my-first-post/`。建议用英文字母和连字符。
- 英文版放在 `src/content/blog/en/`，**文件名和中文版保持一样**，右上角的“中 / EN”就能在两篇之间切换。只写一种语言也可以，切换时会回到另一种语言的文章列表。

## 加项目

在 `src/content/projects/zh/` 里新建 `.md` 文件：

```md
---
title: 项目名称
summary: 一句话介绍
year: 2026
tags: [产品设计, 前端]
featured: true                 # 显示在首页
order: 1                       # 数字越小越靠前
url: https://example.com       # 可选：项目网址
repo: https://github.com/xxx   # 可选：源码地址
cover: ./my-cover.png          # 可选：封面图，和这个 md 文件放在一起
---

项目介绍正文。
```

没有封面图时，网站会自动生成一张蓝色占位图。英文版放在 `src/content/projects/en/`，同样保持文件名一致。

## 目录结构

```
src/
├─ components/         组件：便当格卡片、项目列表、文章列表……
│  └─ pages/           每个页面的主体，中英文共用
├─ content/            文章和项目（Markdown）
│  ├─ blog/zh、en/
│  └─ projects/zh、en/
├─ data/profile.ts     个人资料
├─ i18n/               界面文字和语言切换
├─ layouts/            页面外壳：页眉、页脚、深色模式
├─ pages/              网址对应的文件，en/ 里是英文页面
└─ styles/global.css   全站样式
```

## 部署上线

网站发布在 GitHub Pages：<https://wangjipeng1217.github.io>。源码在仓库 [wangjipeng1217/wangjipeng1217.github.io](https://github.com/wangjipeng1217/wangjipeng1217.github.io) 里，这个仓库是公开的。

### 更新网站

改完内容后，在这个文件夹里打开终端，依次运行：

```powershell
npm run build                      # 先在本地构建一次，确认没有报错
git add -A
git commit -m "写一句这次改了什么"
git push
```

推送以后，GitHub 会自动重新构建并发布，一两分钟后刷新网站就能看到。构建进度在仓库的 **Actions** 页面里看，出错时那里会显示原因。发布流程写在 `.github/workflows/deploy.yml`。

这台电脑已经用 GitHub CLI（gh）登录过，推送时不用再输密码。换了电脑的话，先运行 `gh auth login` 登录一次。

### 以后想换成自己的域名

1. 在域名商那里加一条 CNAME 解析，指向 `wangjipeng1217.github.io`。如果想用不带 www 的根域名，要按 [GitHub 的说明](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site) 加 A 记录。
2. 打开仓库的 **Settings → Pages**，在 **Custom domain** 里填上域名并保存；等证书生成好以后，勾选 **Enforce HTTPS**。
3. 把 `astro.config.mjs` 里的 `site` 改成新域名，然后推送。

### 国内访问

github.io 在国内一般都能打开，偶尔会慢一些。如果想更快、更稳定，可以改用国内云厂商的静态网站托管，不过一般需要一个备案过的域名。
