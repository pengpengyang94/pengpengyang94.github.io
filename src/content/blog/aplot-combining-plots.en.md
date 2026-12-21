---
postSlug: aplot-combining-plots
order: 30
title: "Combining Plots with aplot"
description: "This post mainly records my learning process with the aplot package; see the references for the author's original posts."
date: 2020-08-27
category: "R & data visualization"
lang: en
draft: false
---
This post mainly records my learning process with the **aplot** package; see the references for the author's original posts.
**aplot** is another **R** package for combining plots, and it is more convenient than **cowplot** and **patchwork** when aligning axes between plots. It also includes four built-in functions for inserting plots above, below, left, and right of the main plot. Overall, it is similar to **complexHeatmap**: both draw all kinds of complex figures by aligning coordinates.

## 1. Basic Usage

```r
p <- ggplot(mtcars, aes(mpg, disp)) + geom_point()
p2 <- ggplot(mtcars, aes(mpg)) +
  geom_density(fill='steelblue', alpha=.5) +
  theme_classic()

p3 <- ggplot(mtcars, aes(x=1, y=disp)) +
  geom_boxplot(fill='firebrick', alpha=.5) +
  theme_classic()

ap1 <- p %>%
  insert_top(p2, height=.3) %>%
  insert_right(p3, width=.1)

ap2 <- p %>%
  insert_top(p2+ggtree::theme_dendrogram(), height=.3) %>%
  insert_right(p3+theme_void(), width=.1)
```

<img src="/images/blog/aplot-combining-plots/30-1.png" width="1842" height="996" alt="1. Basic Usage (Figure 30-1)" loading="lazy" decoding="async" />

From **ap1**, you can see at a glance that the corresponding axes are aligned. Modifying the theme then gives the combined plot shown in **ap2**.

Save the plot with the `ggsave` function. No, your eyes aren't deceiving you: the name and usage are exactly the same as in **ggplot2**, which is very convenient.

```r
ggsave(filename="ap1.png", plot=ap1, height = 6, width = 6, dpi = 600)
ggsave(filename="ap2.png", plot=ap2, height = 6, width = 6, dpi = 600)
```

## 2. Combining with a Phylogenetic Tree

```r
rm(list = ls())
library(ggtree)
set.seed(2020-08-26)
x <- rtree(10)
d <- data.frame(taxa=x$tip.label, value = abs(rnorm(10)))
p <- ggtree(x) + geom_tiplab(align = TRUE) + xlim(NA, 3)

library(ggstance)
p2 <- ggplot(d, aes(value, taxa)) + geom_colh() +
  scale_x_continuous(expand=c(0,0))
```

Combining the plots directly with **patchwork** clearly shows that the tree and the bar chart do not match.

```r
library(patchwork)
ap1 <- p | p2
```

<img src="/images/blog/aplot-combining-plots/30-2.png" width="3600" height="2400" alt="Combining the plots directly with patchwork clearly shows that the tree and the bar chart do not match. (Figure 30-2)" loading="lazy" decoding="async" />

With **aplot**, the alignment problem is easily solved.

```r
ap2 <- p2 %>% insert_left(p)
```

<img src="/images/blog/aplot-combining-plots/30-3.png" width="3600" height="2400" alt="With aplot, the alignment problem is easily solved. (Figure 30-3)" loading="lazy" decoding="async" />

Combine the plots with **aplot** and modify the **p2** theme to make the figure look nicer.

```r
ap3 <- (p2+theme_void()) %>% insert_left(p) 
```

<img src="/images/blog/aplot-combining-plots/30-4.png" width="3600" height="2400" alt="Combine the plots with aplot and modify the p2 theme to make the figure look nicer. (Figure 30-4)" loading="lazy" decoding="async" />

## 3. Single-Cell Bubble Plot

```r
rm(list = ls())
library(readr)
library(tidyr)
library(dplyr)
library(ggplot2)
library(ggtree)

file <- system.file("extdata", "scRNA_dotplot_data.tsv.gz", package="aplot")
gene_cluster <- readr::read_tsv(file)

dot_plot <- gene_cluster %>%
  mutate(`% Expressing` = (cell_exp_ct/cell_ct) * 100) %>%
  filter(count > 0, `% Expressing` > 1) %>%
  ggplot(aes(x=cluster, y = Gene, color = count, size = `% Expressing`)) +
  geom_point() +
  cowplot::theme_cowplot() +
  theme(axis.line  = element_blank()) +
  theme(axis.text.x = element_text(angle = 90, vjust = 0.5, hjust=1)) +
  ylab(NULL) +
  theme(axis.ticks = element_blank()) +
  scale_color_gradientn(colours = viridis::viridis(20), limits = c(0,4), oob = scales::squish, name = 'log2 (count + 1)') +
  scale_y_discrete(position = "right")

mat <- gene_cluster %>%
  select(-cell_ct, -cell_exp_ct, -Group) %>%  # drop unused columns to faciliate widening
  pivot_wider(names_from = cluster, values_from = count) %>%
  data.frame() # make df as tibbles -> matrix annoying
row.names(mat) <- mat$Gene  # put gene in `row`
mat <- mat[,-1] #drop gene column as now in rows
clust <- hclust(dist(mat %>% as.matrix())) # hclust with distance matrix

ggtree_plot <- ggtree::ggtree(clust)

v_clust <- hclust(dist(mat %>% as.matrix() %>% t()))
ggtree_plot_col <- ggtree(v_clust) + layout_dendrogram()

labels= ggplot(gene_cluster, aes(cluster, y=1, fill=Group)) + geom_tile() +
  scale_fill_brewer(palette = 'Set1',name="Cell Type") +
  theme_void()
```

The code above that builds the four plots **ggtree_plot**, **dot_plot**, **ggtree_plot_col**, and **labels** is well worth studying. With **patchwork**, you can only get the result shown below.

```r
library(patchwork)
ggtree_plot | dot_plot | (ggtree_plot_col / labels)
```

<img src="/images/blog/aplot-combining-plots/30-5.png" width="8400" height="4800" alt="The code above that builds the four plots ggtree_plot, dot_plot, ggtree_plot_col, and labels is well worth studying. With patchwork, you can only get the result shown bel… (Figure 30-5)" loading="lazy" decoding="async" />

With **aplot**, you can easily get the impressive figure shown below.

```r
ap2 <- dot_plot %>%
  insert_left(ggtree_plot, width=.2) %>%
  insert_top(labels, height=.02) %>%
  insert_top(ggtree_plot_col, height=.1)
```

<img src="/images/blog/aplot-combining-plots/30-6.png" width="4800" height="4800" alt="With aplot, you can easily get the impressive figure shown below. (Figure 30-6)" loading="lazy" decoding="async" />

----

**References**:
[1. The aplot package: draw more complex figures](https://mp.weixin.qq.com/s?__biz=MzI5NjUyNzkxMg==&mid=2247489567&idx=1&sn=4510e1e05cfab5f302675b1b5b1febea&chksm=ec43a958db34204e363c95f3a9c9cce0d2c509c71258f9f9f3d312fd456919adde4afd7bf0b8&scene=158#rd)
[2. Combining plots? I did some quick math and discovered it's not so simple!](https://mp.weixin.qq.com/s?__biz=MzI5NjUyNzkxMg==&mid=2247489236&idx=1&sn=d03a6f74aed1ddc85483b364b6e1da5d&chksm=ec43a793db342e8567fa9e42b431ef7bbc9d6f8a2f4a27bd9cdd9b25b9445419b7b1352e6154&scene=158#rd)
[3.YuLab-SMU/aplot](https://github.com/YuLab-SMU/aplot)
[4. aplot online vignette](https://guangchuangyu.github.io/pkgdocs/aplot.html) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
