---
postSlug: gg-gap-broken-axis
order: 12
title: "Drawing Broken-Axis Plots with gg.gap"
description: "This post mainly records the process of drawing broken-axis plots with gg.gap, along with a few issues I ran into."
date: 2020-05-03
category: "R & data visualization"
lang: en
draft: false
---
This post mainly records the process of drawing broken-axis plots with gg.gap, along with a few issues I ran into.

The reference material actually gives a fairly detailed explanation. Here is the code:

```r
#install.packages("gg.gap")
library(gg.gap)
library(ggplot2)
library(patchwork)
# Build the data
data <-  data.frame(x = c("A", "B", "C", "D"),
             y = c(200, 20, 10, 15))
# Plot the data
p1 = ggplot(data, aes(x = x, y = y, fill = x)) +
  geom_bar(stat = 'identity', position = position_dodge(),show.legend = FALSE) +
  theme_bw() + labs(x = NULL, y = NULL)
p2 <- gg.gap(plot = p1,
             segments = c(30, 190),
             tick_width = 10,
             rel_heights = c(3,0,1),
             ylim = c(0, 200)
)
p1+p2
```

<img src="/images/blog/gg-gap-broken-axis/12-1.png" width="600" height="471" alt="The reference material actually gives a fairly detailed explanation. Here is the code: (Figure 12-1)" loading="lazy" decoding="async" />

The main parameters of `gg.gap` are described below:

- `segments`: The positions to break; in this example, it breaks the y-axis from 30 to 90.
- `tick_width`: Sets the break.
- `rel_heights`: The **proportion** of each section after the break. As shown above, it is divided into three sections from bottom to top. These values are proportions, so `c(6,0,2)` gives the same result as the example.
- `ylim`: The range of the y-axis

At this point, you have a rough understanding of how to use `gg.gap`. However, I often use `theme_bw()` in **ggplot2**, and a broken-axis plot after the **theme** is modified has a small flaw. If you're interested, try it yourself and see what the flaw is.
To stay consistent with the plotting style I used before, I made the following changes to the code: remove the plot's **background color** and **grid**, then draw the broken-axis plot.

```r
p1 <- ggplot(data, aes(x = x, y = y, fill = x)) +
  geom_bar(stat = 'identity', position = position_dodge(),show.legend = FALSE) +
  theme(panel.background = element_rect(fill = "transparent",colour = NA), 
        plot.background = element_rect(fill = "transparent",colour = NA)) +
  labs(x = NULL, y = NULL)

p2 <- gg.gap(plot = p1,
             segments = c(30, 190),
             tick_width = 10,
             rel_heights = c(3,0,1),
             ylim = c(0, 200)
)
p1+p2
```

<img src="/images/blog/gg-gap-broken-axis/12-2.png" width="600" height="534" alt="To stay consistent with the plotting style I used before, I made the following changes to the code: remove the plot&#x27;s background color and grid, then draw the broken-axis… (Figure 12-2)" loading="lazy" decoding="async" />

----

**References:**
[1. ggplot2: Breaking the y-axis — follow-up](https://www.jianshu.com/p/fcd255524e5f?utm_source=desktop&utm_medium=timeline)
[2.gg.gap](https://github.com/ChrisLou-bioinfo/gg.gap)
