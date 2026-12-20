# 内容更新说明

维护时可以直接把一份同时含中文、英文的 Markdown 发给我。我会拆成两个文件并补齐下面这些元数据。读者看到的页面只显示当前语言的版本；语言切换会跳到另一语言的同一篇文章，找不到时回到该语言的 Blog 首页。

## 文章文件

每篇文章有两个文件，共用同一个 `postSlug`：

```text
src/content/blog/my-first-note.zh.md
src/content/blog/my-first-note.en.md
```

示例（中文文件）：

```md
---
postSlug: my-first-note
title: 文章的中文标题
description: 一句用于首页与分享卡片的摘要。
date: 2026-12-20
category: 实验记录
lang: zh
draft: false
---

这里开始写正文。
```

英文文件的 frontmatter 结构相同，`title`、`description`、`category` 改为英文，`lang` 改为 `en`，`postSlug` 保持一致。

## 注意

- `postSlug` 只使用小写英文字母、数字和连字符，例如 `my-first-note`；中英文文件必须相同。
- 不要使用 frontmatter 字段名 `slug`。Astro 的 glob loader 会把它当作内容条目 ID，导致同名的中英文条目互相覆盖；本站使用 `postSlug`。
- `date` 使用 `YYYY-MM-DD`。
- 设置 `draft: true` 时，该文章不会出现在首页、归档列表或生成的静态页面中。
- `description` 可选；不提供时不会显示摘要。
- 不要发布占位标题、占位日期或虚构内容。当前站点没有示例文章。
- 以后可增加图片：放在 `public/` 下，在 Markdown 中以 `/...` 路径引用。

## 发布

提交到 `main` 并推送到 GitHub 后，Actions 会自动构建并部署。也可以用 `workflow_dispatch` 手动触发。
