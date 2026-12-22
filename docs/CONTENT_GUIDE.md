# 内容更新说明

维护时可以给成对的中英文 Markdown 文件，也可以给一份同时含中文、英文的 Markdown。我会整理成两个文件并补齐下面这些元数据。读者看到的页面只显示当前语言的版本；语言切换会跳到另一语言的同一篇文章，找不到时回到该语言的 Blog 首页。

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
order: 35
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
- `order` 是该篇在原稿目录中的编号；发布日期相同时，首页和文章列表按编号从大到小排列。
- `date` 使用 `YYYY-MM-DD`。
- 设置 `draft: true` 时，该文章不会出现在首页、归档列表或生成的静态页面中。
- `description` 可选；不提供时不会显示摘要。
- 不要发布占位标题、占位日期或虚构内容。当前站点已发布 `1-Poster` 中编号 1–35 的全部 35 篇文章。
- 不要把尚未发布的草稿、原始素材目录或检查报告提交到公开仓库；它们已加入 `.gitignore`。

## 分类

当前使用以下五类，中英文页面分别显示中文或英文分类名，文章 `category` 必须使用对应语言的名称：

| 中文 | English | URL slug |
| --- | --- | --- |
| 生信工具 | Bioinformatics tools | `bioinformatics` |
| 蛋白结构与分子模拟 | Protein structures & modeling | `protein-structures` |
| R 与数据可视化 | R & data visualization | `r-data-visualization` |
| Linux 与开发环境 | Linux & environments | `linux-environments` |
| 效率工具与写作 | Productivity & writing | `productivity-writing` |

分类按钮只出现在「全部文章」页，点击后进入独立主题页，例如 `/blog/topic/r-data-visualization/` 或 `/en/blog/topic/r-data-visualization/`。分类的 slug、双语名称和主题页链接统一维护在 `src/data/categories.ts`；增删或改名分类时需要同步修改该文件。

文章列表每页显示 15 篇。第 1 页仍是 `/blog/` 或 `/en/blog/`，第 2 页起使用 `/blog/page/2/` 这样的地址；主题页同理。分页由 `src/lib/pagination.ts` 统一控制。

## 图片存放位置

网站上实际使用的图片放在：

```text
public/images/blog/<postSlug>/
```

例如 `you-get-guide` 的图片放在 `public/images/blog/you-get-guide/3-1.png`，在 Markdown 中用网站根路径引用：

```md
![you-get 支持的部分网站列表截图](/images/blog/you-get-guide/3-7.png)
```

如果需要固定的显示宽度，也可以使用 HTML：

```html
<img src="/images/blog/you-get-guide/3-1.png" width="300" alt="图片说明" loading="lazy" decoding="async" />
```

- 同一篇文章的中英文版本共用 `public/images/blog/<postSlug>/` 里的图片。
- 原始素材留在 `1-Poster/<文章名>/images/`，不需要为网站改名或移动。发布时我会复制到上面的网站目录，并把 `./images/...` 引用改写成 `/images/blog/<postSlug>/...`。
- 文件名建议只用小写英文字母、数字和连字符；每张图片都应写 `alt` 文本。

## 发布

提交到 `main` 并推送到 GitHub 后，Actions 会自动构建并部署。也可以用 `workflow_dispatch` 手动触发。
