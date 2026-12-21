---
postSlug: markdown-syntax
order: 5
title: "Essential Markdown Syntax for Writers"
description: "This article mainly explains the Markdown syntax commonly used by writers, such as headings, tables of contents, emphasis, line breaks, images and links, blockquotes, code, and horizontal rules. For other syntax, see the reference material at the end."
date: 2019-07-04
category: "Productivity & writing"
lang: en
draft: false
---
**Before We Begin:**

- This article mainly explains the Markdown syntax **commonly used by writers**, such as headings, tables of contents, emphasis, line breaks, images and links, blockquotes, code, and horizontal rules. For other syntax, see the reference material at the end.
- To make the syntax easy to remember without confusion, this article describes only the most convenient way to use most of it.

## Headings

Note: There is a space after `#`. One `#` denotes a level-1 heading, and up to six `#` characters denote a level-6 heading.

```markdown
# Level 1 Heading
###### Level 6 Heading
```

The result looks like this:

<img src="/images/blog/markdown-syntax/5-1.png" width="500" height="138" alt="The result looks like this: (Figure 5-1)" loading="lazy" decoding="async" />

## Table of Contents

Note: Write `[TOC]` wherever you want to insert a table of contents, and configure it however you like. However, because the **outline** can serve the same purpose as a table of contents, this article does not recommend generating a table of contents in order to keep the text concise.

## Emphasis

Note: Surround text with `**` to make it **bold**, with `*` to make it *italic*, and with `~~` to mark it as strikethrough.

```markdown
**Bold**
*Italic*
~~Strikethrough~~
```

## First-Line Indentation

There are two ways:
One is to add `&#160; &#160; &#160; &#160;` at the start of the line
The other is to set your input method to **full-width** mode and then press the **spacebar twice**

## Line Breaks

Note: Add two spaces after the text to indicate a line break.

## Images and Links

Note:
The syntax for inserting an image and a link differs by only one `!`. In image syntax, the contents of `()` can be a **URL** or a **path**, whereas in link syntax, the contents of `()` can only be a **URL**.

<img src="/images/blog/markdown-syntax/5-2.png" width="350" height="69" alt="The syntax for inserting an image and a link differs by only one !. In image syntax, the contents of () can be a URL or a path, whereas in link syntax, the contents of ()… (Figure 5-2)" loading="lazy" decoding="async" />

Note:
The syntax above can only insert an image and cannot adjust the image, so I recommend using the **HTML** image syntax, with which you can change the image's size and position.

<img src="/images/blog/markdown-syntax/5-3.png" width="500" height="31" alt="The syntax above can only insert an image and cannot adjust the image, so I recommend using the HTML image syntax, with which you can change the image&#x27;s size and position… (Figure 5-3)" loading="lazy" decoding="async" />

## Blockquotes

Note: Use `>`+`space`+`content`

```markdown
> Quote
```

The result looks like this:

<img src="/images/blog/markdown-syntax/5-4.png" width="500" height="43" alt="The result looks like this: (Figure 5-4)" loading="lazy" decoding="async" />

## Code

Note:

- Markdown code comes in two forms: `inline code` and `code blocks`
- For `inline code`, add a backtick before and after the text  `
- For a code block, add three backticks on the lines above and below it  ```
- The ``` on the line above a code block, followed by a **space** and the **language name**, enables syntax highlighting for that language; in Typora, you only need to type the **language name** directly.
- With the input method in English mode, press the **key above Tab** to type `

The code is as follows:

<img src="/images/blog/markdown-syntax/5-5.png" width="350" height="150" alt="The code is as follows: (Figure 5-5)" loading="lazy" decoding="async" />

The result looks like this: (**Showing line numbers** can be set in Typora under `File`-`Preferences`-`Code Block`)

```python
f1=open('dif_data_all_v2.tab','r')
lines=f1.readlines()
for i in lines[1:]:
    print(i)
```

## Horizontal Rules

Note: Three or more `-` characters represent a horizontal rule.

## Footnotes

Note: Use `[^marker]` to define a footnote[^1].

<img src="/images/blog/markdown-syntax/5-6.png" width="400" height="78" alt="Note: Use [^marker] to define a footnote[^1]. (Figure 5-6)" loading="lazy" decoding="async" class="align-left" />

[^1]: This is footnote 1

----

References:
[1. Common Markdown Syntax (Personal Summary)](https://www.jianshu.com/p/82e730892d42)
[2. A Comprehensive Collection of Markdown Syntax 2017](https://www.jianshu.com/p/b03a8d7b1719) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
