---
title: How I built this site
description: From picking a style to writing code — a bento grid, Klein blue, and a little motion.
date: 2026-12-13
tags: [Design, Web]
---

This is a sample post that shows how articles look. Rewrite it, or delete it and write your own.

## Why a personal website

Social platforms come and go. A personal website is one of the few places that is entirely yours: you decide what goes on it and how it looks, and nobody changes the rules on you.

## Minimal, but not boring

I started with a strict black-and-white minimal style, but it felt too plain. The final design keeps the minimal base and adds four things:

- **A bento grid**: different kinds of content in cards of different sizes, so the home page shows everything at a glance.
- **Klein blue**: one accent color for the whole site — the name, links, and highlights.
- **Oversized type**: the name and numbers are set at poster size.
- **Hover motion**: hover over a project and the row turns blue, with a floating preview.

> Less is more, but less is not empty.

## How it works

The site is built with [Astro](https://astro.build), and every post is a Markdown file. To write a new post, add a file to `src/content/blog/en/`:

```md
---
title: Post title
description: One-line summary
date: 2026-12-13
tags: [Notes]
---

Your post starts here.
```

Chinese posts live in `src/content/blog/zh/`. Give both versions the same file name and the site treats them as translations of each other.

## What's next

Fill in the content, then put the site online.
