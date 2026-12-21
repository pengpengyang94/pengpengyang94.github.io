---
postSlug: ggalt-scatter-points
order: 31
title: "Highlighting Points in a Scatter Plot with ggalt"
description: "Still using PPT or AI to draw circles on your figures? I recently discovered that ggalt can do this in just a few lines of code, saving you from spending ages on a drawing you are still not happy with. It really saves time and effort."
date: 2020-11-22
category: "R & data visualization"
lang: en
draft: false
---
Still using PPT or AI to draw circles on your figures? I recently discovered that **ggalt** can do this in just a few lines of code, saving you from spending ages on a drawing you are still not happy with. It really saves time and effort.
Here is a practical example: when presenting **PCA** results, you often need to circle a particular group, and of course that is not the only case—**ggalt** can draw circles whenever you need them. Without further ado, here is the code (mainly based on the code in reference 1, with some modifications and notes of my own).

```r
## Install ggalt
BiocManager::install("ggalt")

## Load packages
rm(list = ls())
library(ggplot2)
library(ggalt)
library(ggfortify)
library(patchwork)
theme_set(theme_classic())

## Perform PCA on the iris dataset and get the PC coordinates to prepare the data
df <- iris[c(1, 2, 3, 4)]
pca_mod <- prcomp(df)  
df_pc <- data.frame(pca_mod$x, Species=iris$Species) 

## p1 shows the PCA results directly
p1 <- ggplot(df_pc, aes(PC1, PC2, col=Species)) + 
  geom_point(aes(shape=Species), size=2) +   
  labs(title="Iris Clustering (P1)", 
       caption="Source: Iris") + 
  coord_cartesian(xlim = 1.2 * c(min(df_pc$PC1), max(df_pc$PC1)),
                  ylim = 1.2 * c(min(df_pc$PC2), max(df_pc$PC2))) +
  scale_color_manual(values = c('#e41a1c','#377eb8','#4daf4a')) 

## p2 uses ggalt to circle each of the three species separately
df_pc_set <- df_pc[df_pc$Species == "setosa",]

p2 <- p1 + labs(title="Iris Clustering (P2)") + 
  geom_encircle(data = df_pc_set, aes(x=PC1, y=PC2), s_shape=0.5, expand=0.05, size=5, show.legend = T) + 
  geom_encircle(data = df_pc[df_pc$Species == 'versicolor',], s_shape=0.5, expand=0.05, size=5, fill='#377eb840', show.legend = F) +
  geom_encircle(data = subset(df_pc, Species=='virginica'), s_shape=1, expand=0.05, fill='#4daf4a40', colour="#4daf4a00")

p1 + p2
```

<img src="/images/blog/ggalt-scatter-points/31-1.png" width="7200" height="3000" alt="Here is a practical example: when presenting PCA results, you often need to circle a particular group, and of course that is not the only case—ggalt can draw circles when… (Figure 31-1)" loading="lazy" decoding="async" />

The changes in the figure above are made with the `geom_encircle` function in **ggalt**. To achieve all the variations above, you only need to understand the following few points.

## How Do I Specify Which Data to Circle?

If you do not specify any data, all data is circled.
**setosa** uses the **ggplot2** way of specifying data: first build **df_pc_set** outside the plot, then specify the data used for the x and y axes. As a reminder, `aes(x=PC1, y=PC2)` can use other columns too; just change it as needed.
**versicolor** and **virginica** are specified by subsetting the data frame directly and by using the `subset` function to extract a subset, respectively.

## What Parameters Can I Adjust for the Circle?

Circle smoothness, `s_shape`: a number between 0 and 2, with 1 as the dividing point. Values above 1 are smoother, values below 1 are more jagged, and 1 connects points with straight lines.
Circle expansion, `expand`: negative values shrink the circle, and positive values expand it.
Circle thickness, `size`: note that this is the thickness of the circle's line.
Circle color, `fill` and `colour`: both are color parameters, but they set the fill color inside the circle and the circle's line color, respectively.
Circle legend, `show.legend`: followed by a logical value (**TRUE** or **FALSE**); choose according to your needs.

**Tip**
How did the figure above get transparent fills without using the `alpha` parameter to adjust transparency, and how did the line of the virginica circle disappear?
Both effects are achieved by appending a **two-digit** number to a **hexadecimal color** to adjust its transparency; the difference is full transparency versus semi-transparency. The reason I did not use `alpha` to adjust transparency is that it can only adjust the transparency of the fill color, not the line color. To round things off, I simply did not want to use it.

Finally, note that **ggalt** can do much more than draw circles. If you are interested, check out reference 2 to explore further.

----

**References:**
[1. 50 ggplot2 visualization examples](https://mp.weixin.qq.com/s?__biz=MzI5MTcwNjA4NQ==&mid=2247503608&idx=1&sn=284f4e9b2b7804fa8c3fef8fd36fdd0e&chksm=ec0e0b72db798264233e0588445ff4e824d7a9940d98621e5183186657b508ebf70a5055ace5&scene=126&sessionid=1605660758&key=f81f61931e0112476291ed4b19c7a9749a2a100e3f87ccef8317bbcc54efaf1399729e247410d1125dd431a062ba8428582f4c784a9c81186f765dca474d9b8d6a644021780552ff45efe1402f53e580f2f81b07b5450b4e67349d3eea6ac94fe3b44edecb104b218d3261507c127b029f0959b124f8422cd65ea1beb5cf01fb&ascene=1&uin=NjkwMTYwNDgw&devicetype=Windows+10+x64&version=6209051a&lang=zh_CN&exportkey=AdxwZoef%2Fe62TgeJ%2FH4mIDA%3D&pass_ticket=vQgZzcjc2IiUuk68kXb8LLaP2nUV5tnPXV9ldMzn04wumdUB4cwLDyWDt%2FK5m31m&wx_header=0)
[2. hrbrmstr/ggalt](https://github.com/hrbrmstr/ggalt)
