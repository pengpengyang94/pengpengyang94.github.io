---
postSlug: patchwork-multi-panel-figures
order: 22
title: "Building Multi-Panel Figures with patchwork"
description: "The advantage of patchwork for combining plots is its intuitive and concise syntax."
date: 2020-06-30
category: "R & data visualization"
lang: en
draft: false
---
The advantage of patchwork for combining plots is its **intuitive** and **concise** syntax.

## 1. Installation

There isn't much to say about installing an R package, and with this package it's hard to run into an error at all. Here are the two standard installation methods.

```r
install.packages('patchwork')
devtools::install_github("thomasp85/patchwork")
```

## 2. Common Features

Load the package and build some example plots.

```r
rm(list = ls())
library(ggplot2)
library(patchwork)

p1 <- ggplot(mtcars) + geom_point(aes(mpg, disp)) + ggtitle('Title1')
p2 <- ggplot(mtcars) + geom_boxplot(aes(gear, disp, group = gear)) + ggtitle('Title2')
p3 <- ggplot(mtcars) + geom_bar(aes(gear)) + facet_wrap(~cyl) + ggtitle('Title3')
p4 <- ggplot(mtcars) + geom_bar(aes(carb)) + ggtitle('Title4')
p5 <- ggplot(mtcars) + geom_violin(aes(cyl, mpg, group = cyl)) + ggtitle('Title5')
```

### 2.1 Using `+`

Combines plots.

```r
p1 + p2
```

<img src="/images/blog/patchwork-multi-panel-figures/22-1.png" width="800" height="400" alt="Combines plots. (Figure 22-1)" loading="lazy" decoding="async" />

```r
p1 + p2 + p3 + p4
```

<img src="/images/blog/patchwork-multi-panel-figures/22-2.png" width="800" height="800" alt="Combines plots. (Figure 22-2)" loading="lazy" decoding="async" />

```r
p1 + p2 + p3 + p4 + plot_layout(nrow=1)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-3.png" width="1600" height="400" alt="Combines plots. (Figure 22-3)" loading="lazy" decoding="async" />

### 2.2 Using `|`

Combines plots by row.

```r
p1 | p2
```

<img src="/images/blog/patchwork-multi-panel-figures/22-4.png" width="800" height="400" alt="Combines plots by row. (Figure 22-4)" loading="lazy" decoding="async" />

```r
p1 | p2 | p3 | p4
```

<img src="/images/blog/patchwork-multi-panel-figures/22-5.png" width="1600" height="400" alt="Combines plots by row. (Figure 22-5)" loading="lazy" decoding="async" />

### 2.3 Using `/`

Combines plots by column.

```r
p1 / p2
```

<img src="/images/blog/patchwork-multi-panel-figures/22-6.png" width="400" height="800" alt="Combines plots by column. (Figure 22-6)" loading="lazy" decoding="async" />

```r
p1 / p2 / p3 / p4
```

<img src="/images/blog/patchwork-multi-panel-figures/22-7.png" width="400" height="1600" alt="Combines plots by column. (Figure 22-7)" loading="lazy" decoding="async" />

### 2.4 Using `()`

Groups plots and greatly improves code readability.

```r
(p1 + p2) / (p3 + p4)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-8.png" width="800" height="800" alt="Groups plots and greatly improves code readability. (Figure 22-8)" loading="lazy" decoding="async" />

```r
(p1 | p2) / (p3 | p4)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-9.png" width="800" height="800" alt="Groups plots and greatly improves code readability. (Figure 22-9)" loading="lazy" decoding="async" />

```r
(p1 / p2) | (p3 / p4)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-10.png" width="800" height="800" alt="Groups plots and greatly improves code readability. (Figure 22-10)" loading="lazy" decoding="async" />

```r
(p1 / p2) | p3
```

<img src="/images/blog/patchwork-multi-panel-figures/22-11.png" width="800" height="800" alt="Groups plots and greatly improves code readability. (Figure 22-11)" loading="lazy" decoding="async" />

```r
(p1 | p2) / p3
```

<img src="/images/blog/patchwork-multi-panel-figures/22-12.png" width="800" height="800" alt="Groups plots and greatly improves code readability. (Figure 22-12)" loading="lazy" decoding="async" />

### 2.5 Using `+`, `|`, `/`, and `()` Together

Two ways to build a 3×3 grid, with `plot_spacer()` used to fill empty space.

```r
(p1 + plot_spacer() + p2) / (plot_spacer() + p5 + plot_spacer()) / (p3 + plot_spacer() + p4)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-13.png" width="1200" height="1200" alt="Two ways to build a 3×3 grid, with plot_spacer() used to fill empty space. (Figure 22-13)" loading="lazy" decoding="async" />

```r
(p1 / plot_spacer() / p2) | (plot_spacer() / p5 / plot_spacer()) | (p3 / plot_spacer() / p4)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-14.png" width="1200" height="1200" alt="Two ways to build a 3×3 grid, with plot_spacer() used to fill empty space. (Figure 22-14)" loading="lazy" decoding="async" />

### 2.6 Adjusting Plot Relative Plot **Widths** with `plot_layout`

```r
p1 + p2 + (p3 + p4 + plot_layout(ncol = 1)) + p5 + plot_layout(widths = c(2, 1))
```

<img src="/images/blog/patchwork-multi-panel-figures/22-15.png" width="1200" height="1200" alt="2.6 Adjusting Plot Relative Plot Widths with plot_layout (Figure 22-15)" loading="lazy" decoding="async" />

### 2.7 Customizing the Grid with `plot_layout`

The techniques covered above will meet most needs, but for more flexible layout you can use `plot_layout`.

#### 2.7.1 Finer-Grained Grids

In the `layout` below, the four uppercase letters **ABCD** represent plots p1, p2, p3, and p4, respectively, while `#` represents an empty space.

```r
layout <- "
AABBBB
AACCDD
##CCDD
"
p1 + p2 + p3 + p4 + 
  plot_layout(design = layout)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-16.png" width="1000" height="1000" alt="In the layout below, the four uppercase letters ABCD represent plots p1, p2, p3, and p4, respectively, while # represents an empty space. (Figure 22-16)" loading="lazy" decoding="async" />

#### 2.7.2 Direct Layout Without a Grid

Although the layout above is more flexible, it is in essence no different from the basic usage described earlier: both divide the canvas into a grid and then fill in the plots, so they can't produce overlapping figures.
What follows uses `area` to adjust each plot's position on the canvas individually. The advantage is that you can create **arbitrary** **overlays** and **compositions**.
Below, `t`, `l`, `b`, and `r` specify the **relative position** of a plot's **top**, **left**, **bottom**, and **right edges** on the canvas (note that `l` must not be greater than `r`, and `t` must not be greater than `b`). The two examples below illustrate this.

```r
layout <- c(
  area(t = 1, l = 1, b = 2, r = 2),
  area(t = 1, l = 2, b = 1, r = 2)
)
p1 + p2 + 
  plot_layout(design = layout)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-17.png" width="600" height="600" alt="Below, t, l, b, and r specify the relative position of a plot&#x27;s top, left, bottom, and right edges on the canvas (note that l must not be greater than r, and t must not b… (Figure 22-17)" loading="lazy" decoding="async" />

```r
layout <- c(
  area(t = 1, l = 1, b = 1, r = 1),
  area(t = 2, l = 2, b = 2, r = 2)
)
p1 + p2 + 
  plot_layout(design = layout)
```

<img src="/images/blog/patchwork-multi-panel-figures/22-18.png" width="800" height="800" alt="Below, t, l, b, and r specify the relative position of a plot&#x27;s top, left, bottom, and right edges on the canvas (note that l must not be greater than r, and t must not b… (Figure 22-18)" loading="lazy" decoding="async" />

### 2.8 Adding Tags with `plot_annotation`

We've covered various layout operations above. Layout is important, but adding tags to figures is also essential, and it's simple—just look at the example below.

```r
p1 / ((p2 | p3) + plot_layout(tag_level = 'new')) +
  plot_annotation(title = 'This is a title',
                  caption = 'Made with patchwork',
                  theme = theme(plot.tag.position = c(0, 1),
                                plot.tag = element_text(size = 8, hjust = 0.5, vjust = 0),
                                plot.title = element_text(size = 16)),
                  tag_levels = c('A', '1'),# 'A','a','I','i','1'
                  tag_sep = '-', 
                  tag_prefix = 'Fig.',
                  tag_suffix = ':')
```

<img src="/images/blog/patchwork-multi-panel-figures/22-19.png" width="800" height="800" alt="We&#x27;ve covered various layout operations above. Layout is important, but adding tags to figures is also essential, and it&#x27;s simple—just look at the example below. (Figure 22-19)" loading="lazy" decoding="async" />

----

References:
[1. patchwork on GitHub](https://github.com/thomasp85/patchwork)
[2. cowplot Was My Old Flame, patchwork Is My New Love](https://guangchuangyu.github.io/2019/11/patchwork/)
[3. Multiple plots in ggplot2 with patchwork](https://gotellilab.github.io/GotelliLabMeetingHacks/NickGotelli/ggplotPatchwork.html)
