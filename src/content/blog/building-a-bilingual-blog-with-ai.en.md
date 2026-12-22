---
postSlug: building-a-bilingual-blog-with-ai
order: 35
title: "Building a Bilingual Blog with AI: From Setup to Publishing"
description: "This post is a record of how I built and kept updating a bilingual blog with an AI coding assistant. It is organized into four stages: Building the site → Website design → Publishing the first batch of posts → Publishing new posts later. The approach throughout: when unsure, use /grill-me so the AI asks questions first; look at a mockup before changing the site; publish a small batch first, then scale up after confirming."
date: 2026-12-22
category: "Productivity & writing"
lang: en
draft: false
---
This post is a record of how I built and kept updating a bilingual blog with an AI coding assistant. It is organized into four stages: **Building the site → Website design → Publishing the first batch of posts → Publishing new posts later**. The approach throughout: when unsure, use `/grill-me` first so the AI asks questions before acting; look at a mockup before changing the site; publish a small batch first, then scale up after confirming.

## 1. Building the site

Goal: a bilingual personal website centered on a blog, with CV and research as placeholders, versioned with Git, and deployed to GitHub Pages.

Start with the goal and boundaries: “Please help me choose a static site framework and show me a few examples. I prefer a minimal style. Give me a plan first; don't edit any files yet.” Add `/grill-me` (the `grilling` skill), and the AI will ask questions first.

The overall flow:

1. **Choose the stack**: compare a few static site generators, and use Astro in the end.
2. **Build the skeleton**: Chinese `/` and English `/en/` routes; a post collection, post pages, list pages, CV, Research and a 404 page.
3. **Content model**: posts are Markdown; frontmatter records title, date, category, language and slug; drafts and site content are kept separate.
4. **Deploy**: after pushing to `main`, GitHub Actions builds and publishes to GitHub Pages.
5. **Check**: run `pnpm check` and `pnpm build`, then use a browser to check pages, language switching, and mobile.

The environment is Node.js 24 + pnpm 11; locally I use `pnpm install` and `pnpm dev`.

The visual side is in the next section; it used the `design-taste-frontend` and `frontend-design` skills.

## 2. Website design

During design, I explicitly asked the AI to call the `design-taste-frontend` and `frontend-design` skills: start from the subject to set the visual direction and information hierarchy, and show a few comparable page options instead of applying a template.

> Call the `design-taste-frontend` and `frontend-design` skills to redesign a few options as I described earlier.

`grilling` is used to clarify questions; `computer-use` only checks the local environment, not the layout.

After the first round, I pointed out: don't put a huge personal name on the home page; the blog is the focus; CV and research are secondary; also link to other platforms. After a few versions, I chose a paper-texture direction: butter-yellow background, white paper, ink-green text, hand-lettered Chinese headings, and a serif for English headings.

When unsure, I look at a mockup instead of letting the AI edit the source:

> Don't change the site yet—make a visual mockup for me to look at.

Only after confirming did I let the AI write the CSS, components, and pages.

### Case: topic navigation

As the posts grew, I asked for a "browse by topic" entry point, again starting with a mockup. The first version sat below the page heading: three equal columns, with counts, and the current item in deep green.

Then I asked:

> Keep the home page as it is—don't add category buttons there. Just enlarge the "All posts" link on the right. Put the category buttons in the right column of the all-posts page, below "Research / CV".

The second round moved the buttons into a single vertical column in the sidebar; then I added a narrow-screen rule:

> Below 920px, move the same group of category buttons below the page heading.

In the end, the home page keeps only an enlarged "All posts" link next to "Earlier posts". The sidebar buttons include "All posts" and five topics (Bioinformatics tools, Protein structures & modeling, R & data visualization, Linux & environments, Productivity & writing), with counts. Each topic has its own URL, `/blog/topic/<slug>/` (English: `/en/blog/topic/<slug>/`). A topic page's title is the topic name, the list shows only that topic's posts, and language switching stays within the same topic.

Category names and slugs live only in `src/data/categories.ts`; counts are calculated dynamically from posts. To add a category later, update this one file, and the buttons and topic pages are generated together.

## 3. Publishing the first batch of posts

I first picked three pairs of Chinese and English Markdown drafts and asked the AI to bring them into the blog; each came with an image folder. Before publishing, we fixed these rules:

- Use the draft's modified date; use only lowercase letters, digits and hyphens in the slug; for multiple posts on the same day, sort by the original number in descending order.
- Use the first body paragraph as the description; make only the formatting changes needed for publishing, and preserve the wording, code, commands, links, and existing spelling; add `alt` to images; keep existing dead-link notes.
- Put site images in `public/images/blog/<postSlug>/`, and reference them in posts as `/images/blog/<postSlug>/<filename>`.

Each post has two content files: `src/content/blog/<slug>.zh.md` and `<slug>.en.md`. The frontmatter includes `postSlug`, `order`, `title`, `description`, `date`, `category`, `lang`, `draft`. Don't use the field name `slug`: Astro treats it as an entry ID, and files with the same name in Chinese and English would overwrite each other. Posts with `draft: true` don't appear on the home page or in lists, and are not generated as pages.

Keep the original drafts local; don't commit them to the public repository. Chinese and English versions share the same images. After I confirmed the first three, I let the AI publish the rest under the same rules, and later regrouped all posts into five topics.

## 4. Publishing new posts later

To publish a new post later, I only need to:

1. Create a new numbered folder in the local drafts directory, e.g. `1-Poster/35_Article Title/`.
2. Put in the Chinese Markdown; if it's bilingual, also add a same-name `*.en.md`; put images in the `images/` folder in the same directory.
3. Tell me the category, date (the draft's modified date by default), and whether to publish now. Mention any new category separately.

You can use this template directly:

```text
Please publish this new post to the blog:
- Draft folder: 1-Poster/35_Article Title/
- Category: Productivity & writing
- Date: use the draft's modified date (or YYYY-MM-DD)
- Languages: Chinese and English
- I want to see the result first; please check, commit and deploy
```

If you only write Chinese, want to see a first version, or want to translate to English later, just say so. If unsure, add `/grill-me` at the end.

By default, the AI will generate the title, description, and slug; copy images and add `alt`; only do formatting; write the frontmatter and sort; run `check`, `build`, screenshots, and checks at multiple widths; finally commit, push and verify the live site. Before publishing, I check the home page, the all-posts list, and the language switch; if it isn't final, it stays local and is not committed.
