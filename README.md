# 手记 / Notes

Pengpeng Yang 的个人网站：[pengpengyang94.github.io](https://pengpengyang94.github.io/)

一个以 Blog 为主的双语个人站点。视觉方向来自「一纸 / One Sheet」：

- 黄油色桌面、单张白纸、墨绿文字
- 标题使用霞鹜文楷与 Fraunces，界面使用 Instrument Sans
- 中文默认在 `/`，英文在 `/en/`
- CV 与学术成果是次要入口

站点使用 Astro 静态构建，推送到 `main` 后由 GitHub Actions 发布到 GitHub Pages。

## 本地运行

需要 Node.js 24 和 pnpm 11。

```bash
pnpm install
pnpm dev
pnpm build
pnpm check
```

构建输出在 `dist/`。

## 目录

```text
src/
  components/          共享的页面组件
  content/blog/        Blog 文章（Markdown）
  data/categories.ts   主题分类、slug 与主题页链接
  data/site.ts         导航、链接与双语文案
  layouts/             HTML 基础布局
  lib/posts.ts         文章查询与日期格式化
  lib/pagination.ts    文章列表分页（每页 15 篇）
  pages/               中英文页面路由
  styles/global.css    整体样式与响应式规则
public/
  fonts/               自托管字体与许可证
  favicon.svg
  og-image.png
  robots.txt
docs/
  CONTENT_GUIDE.md     文章格式与更新说明
```

## 页面

| 中文 | English |
| --- | --- |
| `/` | `/en/` |
| `/blog/` | `/en/blog/` |
| `/blog/page/<n>/` | `/en/blog/page/<n>/` |
| `/blog/topic/<slug>/` | `/en/blog/topic/<slug>/` |
| `/blog/topic/<slug>/page/<n>/` | `/en/blog/topic/<slug>/page/<n>/` |
| `/research/` | `/en/research/` |
| `/cv/` | `/en/cv/` |

Blog 已发布 `1-Poster` 中编号 1–35 的全部 35 篇中英文文章（70 个语言页面），分为生信工具、蛋白结构与分子模拟、R 与数据可视化、Linux 与开发环境、效率工具与写作五类。CV 和 Research 目前仍为占位状态；Google Scholar 链接已接入 Research 页面。

文章图片统一存放在 `public/images/blog/<postSlug>/`，中英文共用。原始 `1-Poster/`、`整理的文档/` 和 `链接检查报告.md` 是本地素材，不进入公开仓库。

文章列表每页 15 篇：第 1 页仍是 `/blog/`，后续页面使用 `/blog/page/2/`、`/blog/page/3/` 等地址；主题页同理。

## 部署

`.github/workflows/deploy.yml` 在每次推送到 `main` 时执行 `withastro/action` 构建，并通过 `actions/deploy-pages` 发布。仓库名称为 `pengpengyang94.github.io`，因此使用账号级 GitHub Pages 地址，不需要 `base` 路径或 `CNAME`。
