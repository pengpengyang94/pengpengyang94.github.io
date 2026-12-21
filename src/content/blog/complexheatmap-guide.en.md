---
postSlug: complexheatmap-guide
order: 16
title: "ComplexHeatmap: A Practical Guide"
description: "This article is mainly a translation and interpretation of the ComplexHeatmap Complete Reference (last revised on 2020-04-29). I have adjusted some examples based on my understanding to shorten the original content; the main purpose is to record my learning of the ComplexHeatmap package so I can look back on it later."
date: 2020-05-13
category: "R & data visualization"
lang: en
draft: false
---
This article is mainly a translation and interpretation of the **[ComplexHeatmap Complete Reference](https://jokergoo.github.io/ComplexHeatmap-reference/book/)** (last revised on 2020-04-29). I have adjusted some examples based on my understanding to shorten the original content; the main purpose is to record my learning of the **ComplexHeatmap** package so I can look back on it later.
**ComplexHeatmap** can draw not only a single heatmap but also more complex figures that combine multiple heatmaps and annotations, so it is worth learning the author's layout approach first.
The figure below is the author's layout diagram. The red area in the middle is where the heatmap is drawn—it can be a single heatmap or multiple heatmaps—and all four sides can hold the four kinds of information shown below.

<img src="/images/blog/complexheatmap-guide/16-1.png" width="1344" height="960" alt="The figure below is the author&#x27;s layout diagram. The red area in the middle is where the heatmap is drawn—it can be a single heatmap or multiple heatmaps—and all four sid… (Figure 16-1)" loading="lazy" decoding="async" />

Following the chapter order of the original, this article is divided into the following eight sections, with some material omitted. If anything is unclear, refer to the original.
The installation code for **ComplexHeatmap** is shown below; either option works:

```r
install.packages("ComplexHeatmap")
devtools::install_github("jokergoo/ComplexHeatmap")
```

## 1 A Single Heatmap

This section mainly introduces how to draw a single heatmap, which is the most common need in heatmap plotting. Once you understand this part, you can implement most of the functionality of other R heatmap packages (such as **pheatmap**).

```r
# Load R packages
rm(list = ls())
library(ComplexHeatmap)

# Prepare data
set.seed(123)
nr1 = 4; nr2 = 8; nr3 = 6; nr = nr1 + nr2 + nr3
nc1 = 6; nc2 = 8; nc3 = 10; nc = nc1 + nc2 + nc3
mat = cbind(rbind(matrix(rnorm(nr1*nc1, mean = 1,   sd = 0.5), nr = nr1),
                  matrix(rnorm(nr2*nc1, mean = 0,   sd = 0.5), nr = nr2),
                  matrix(rnorm(nr3*nc1, mean = 0,   sd = 0.5), nr = nr3)),
            rbind(matrix(rnorm(nr1*nc2, mean = 0,   sd = 0.5), nr = nr1),
                  matrix(rnorm(nr2*nc2, mean = 1,   sd = 0.5), nr = nr2),
                  matrix(rnorm(nr3*nc2, mean = 0,   sd = 0.5), nr = nr3)),
            rbind(matrix(rnorm(nr1*nc3, mean = 0.5, sd = 0.5), nr = nr1),
                  matrix(rnorm(nr2*nc3, mean = 0.5, sd = 0.5), nr = nr2),
                  matrix(rnorm(nr3*nc3, mean = 1,   sd = 0.5), nr = nr3))
            )
mat = mat[sample(nr, nr), sample(nc, nc)] # randomly shuffle rows and columns
rownames(mat) = paste0("row", seq_len(nr))
colnames(mat) = paste0("column", seq_len(nc))
```

The code using the default parameters and the resulting plot are shown below:

```r
Heatmap(mat)
```

<img src="/images/blog/complexheatmap-guide/16-2.png" width="900" height="900" alt="The code using the default parameters and the resulting plot are shown below: (Figure 16-2)" loading="lazy" decoding="async" />

Here's a quick tip for **batch plotting**: you can use the following code inside a loop:

```r
ht = Heatmap(mat)
draw(ht)
```

### 1.1 Colors

Whether a heatmap looks good depends heavily on **color**.

```r
col_fun = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red"))
Heatmap(mat, name = "mat", col = col_fun)
```

<img src="/images/blog/complexheatmap-guide/16-3.png" width="900" height="900" alt="Whether a heatmap looks good depends heavily on color. (Figure 16-3)" loading="lazy" decoding="async" />

The code above uses the `col` argument to change the default **blue**-white-red scheme to **green**-white-red. The color mapping runs from -2 to 2, and **values outside this range will use the color at the corresponding threshold**. The code below verifies this. Used well, this threshold-color technique can improve the contrast of a heatmap.

```r
mat2 = mat
mat2[1, 1] = 100000 # set an extreme value
Heatmap(mat2, name = "mat", col = col_fun)
Heatmap(mat2, name = "mat", col = circlize::colorRamp2(c(-20, 0, 20), c("green", "white", "red")))
```

<img src="/images/blog/complexheatmap-guide/16-4.png" width="1406" height="703" alt="The code above uses the col argument to change the default blue-white-red scheme to green-white-red. The color mapping runs from -2 to 2, and values outside this range wi… (Figure 16-4)" loading="lazy" decoding="async" />

The plot above removes only the effect of extreme values on color, not their effect on clustering. This is discussed in the clustering section.
In addition to using `circlize::colorRamp2` to set the colors assigned to thresholds, you can also pass a vector of colors directly to change the palette.

```r
Heatmap(mat, name = "mat", col = rev(rainbow(10)))
Heatmap(mat, name = "mat", col = c('#7b3294','#c2a5cf','#f7f7f7','#a6dba0','#008837'))
```

<img src="/images/blog/complexheatmap-guide/16-5.png" width="1407" height="703" alt="In addition to using circlize::colorRamp2 to set the colors assigned to thresholds, you can also pass a vector of colors directly to change the palette. (Figure 16-5)" loading="lazy" decoding="async" />

Worth noting: **ComplexHeatmap** supports **NA values** in the matrix, and `na_col` controls their color. The code below sets the **NA value** color to black.

```r
mat_with_na = mat
na_index = sample(c(TRUE, FALSE), nrow(mat)*ncol(mat), replace = TRUE, prob = c(1, 9))
mat_with_na[na_index] = NA
Heatmap(mat_with_na, name = "mat", na_col = "black")
```

<img src="/images/blog/complexheatmap-guide/16-6.png" width="900" height="900" alt="Worth noting: ComplexHeatmap supports NA values in the matrix, and na_col controls their color. The code below sets the NA value color to black. (Figure 16-6)" loading="lazy" decoding="async" />

Both the border of the heatmap body and the border of each cell in the heatmap can be adjusted.

```r
# border of the heatmap body
Heatmap(mat, name = "mat", border = TRUE)

# border of each cell in the heatmap
Heatmap(mat, name = "mat", rect_gp = gpar(col = "white", lwd = 3))
```

<img src="/images/blog/complexheatmap-guide/16-7.png" width="1406" height="703" alt="Both the border of the heatmap body and the border of each cell in the heatmap can be adjusted. (Figure 16-7)" loading="lazy" decoding="async" />

Finally, compare the differences among color spaces. If you want to explore further, use the code below as a starting point to find a palette that suits you. The available color spaces are **RGB**, **HSV**, **HLS**, **LAB**, **XYZ**, **sRGB**, and **LUV**.

```r
f1 = circlize::colorRamp2(seq(min(mat), max(mat), length = 3), c("blue", "#EEEEEE", "red"))
f2 = circlize::colorRamp2(seq(min(mat), max(mat), length = 3), c("blue", "#EEEEEE", "red"), 
                space = "RGB")
Heatmap(mat, name = "mat1", col = f1, column_title = "LAB color space") + # default
Heatmap(mat, name = "mat2", col = f2, column_title = "RGB color space")
```

<img src="/images/blog/complexheatmap-guide/16-8.png" width="1000" height="600" alt="Finally, compare the differences among color spaces. If you want to explore further, use the code below as a starting point to find a palette that suits you. The availabl… (Figure 16-8)" loading="lazy" decoding="async" />

### 1.2 Titles

All title-related parameters contain `title`. The main ones are row titles and column titles; the most useful settings are demonstrated below:

```r
Heatmap(mat, name = "mat", 
        column_title = "I am a column title", # column title
        row_title = "I am a row title") + # row title
Heatmap(mat, name = "mat", column_title = "I am a column title at the bottom", 
        column_title_side = "bottom") + # title position ("left", "right","top", "bottom")
Heatmap(mat, name = "mat", column_title = "column title", column_title_rot = 90) # rotation angle (0, 90, 270)
```

<img src="/images/blog/complexheatmap-guide/16-9.png" width="1200" height="700" alt="All title-related parameters contain title. The main ones are row titles and column titles; the most useful settings are demonstrated below: (Figure 16-9)" loading="lazy" decoding="async" />

```r
Heatmap(mat, name = "mat", column_title = "I am a big column title", 
        column_title_gp = gpar(fontsize = 20, # title size
                               fontface = "bold")) + # title font
Heatmap(mat, name = "mat", column_title = "I am a column title", 
        column_title_gp = gpar(fill = "green", # title background color
                               col = "white", # title color
                               border = "black")) # title border color
```

<img src="/images/blog/complexheatmap-guide/16-10.png" width="1000" height="447" alt="All title-related parameters contain title. The main ones are row titles and column titles; the most useful settings are demonstrated below: (Figure 16-10)" loading="lazy" decoding="async" />

You can also set titles for each group after splitting the heatmap.

```r
Heatmap(mat, name = "mat", row_km = 2, row_title = "cluster_%s", 
        row_title_gp = gpar(fontsize = 20,fontface = "bold"))
```

<img src="/images/blog/complexheatmap-guide/16-11.png" width="900" height="900" alt="You can also set titles for each group after splitting the heatmap. (Figure 16-11)" loading="lazy" decoding="async" />

### 1.3 Clustering

**Clustering** has two steps: first **calculate distances**, then **cluster**. **ComplexHeatmap** provides built-in methods for both steps, and you can also supply a **custom** method.

The code below is mainly about graphical control parameters:

```r
Heatmap(mat, name = "mat1", cluster_rows = FALSE) # turn off row clustering
Heatmap(mat, name = "mat2", show_column_dend = FALSE) # hide the column dendrogram
Heatmap(mat, name = "mat3", 
        row_dend_side = "right", # row dendrogram side
        column_dend_side = "bottom") # column dendrogram side
Heatmap(mat, name = "mat4", 
        column_dend_height = unit(1, "cm"), # column dendrogram height 
        row_dend_width = unit(4, "cm")) # row dendrogram width
```

<img src="/images/blog/complexheatmap-guide/16-12.png" width="1181" height="1181" alt="The code below is mainly about graphical control parameters: (Figure 16-12)" loading="lazy" decoding="async" />

#### 1.3.1 Distance methods

Use `clustering_distance_rows/clustering_distance_columns` to choose a distance method or supply a custom one. The built-in distance methods are **euclidean**, **maximum**, **manhattan**, **canberra**, **binary**, **minkowski**, **pearson**, **spearman**, and **kendall**; **NA values** are allowed.

```r
Heatmap(mat, name = "mat", clustering_distance_rows = "pearson",
        column_title = "pre-defined distance method (1 - pearson)")

# you can define a custom distance for a matrix; the function should take only one argument
Heatmap(mat, name = "mat", clustering_distance_rows = function(m) dist(m),
        column_title = "a function that calculates distance matrix")

# you can define a custom distance for vectors; the function should take two arguments (this is slower)
Heatmap(mat, name = "mat", clustering_distance_rows = function(x, y) 1 - cor(x, y),
        column_title = "a function that calculates pairwise distance")
```

<img src="/images/blog/complexheatmap-guide/16-13.png" width="2812" height="937" alt="Use clustering_distance_rows/clustering_distance_columns to choose a distance method or supply a custom one. The built-in distance methods are euclidean, maximum, manhatt… (Figure 16-13)" loading="lazy" decoding="async" />

Now for some neat custom tricks. Earlier we saw that extreme values affect clustering; we can **remove that effect when calculating distances**.

```r
# build a matrix containing extreme values
mat_with_outliers = mat
for(i in  1:10) mat_with_outliers[i, i] = 1000

# custom distance function
robust_dist = function(x, y) {
  qx = quantile(x, c(0.1, 0.9))
  qy = quantile(y, c(0.1, 0.9))
  l = x > qx[1] & x < qx[2] & y > qy[1] & y < qy[2]
  x = x[l]
  y = y[l]
  sqrt(sum((x - y)^2))
}

# pass a custom distance function via clustering_distance_* 
Heatmap(mat_with_outliers, name = "mat", 
        col = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red")),
        clustering_distance_rows = robust_dist,
        clustering_distance_columns = robust_dist,
        column_title = "robust_dist")

# use the default method
Heatmap(mat_with_outliers, name = "mat", 
        col = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red")),
        column_title = "dist")
```

<img src="/images/blog/complexheatmap-guide/16-14.png" width="1181" height="590" alt="Now for some neat custom tricks. Earlier we saw that extreme values affect clustering; we can remove that effect when calculating distances. (Figure 16-14)" loading="lazy" decoding="async" />

With a suitable method, strings can be clustered too.

```r
mat_letters = matrix(sample(letters[1:4], 100, replace = TRUE), 10)

# distance in the ASCII table
dist_letters = function(x, y) {
  x = strtoi(charToRaw(paste(x, collapse = "")), base = 16)
  y = strtoi(charToRaw(paste(y, collapse = "")), base = 16)
  sqrt(sum((x - y)^2))
}

Heatmap(mat_letters, name = "letters", col = structure(2:5, names = letters[1:4]),
        clustering_distance_rows = dist_letters, clustering_distance_columns = dist_letters,
        cell_fun = function(j, i, x, y, w, h, col) { # add text to each grid
          grid.text(mat_letters[i, j], x, y)
        })
```

<img src="/images/blog/complexheatmap-guide/16-15.png" width="700" height="700" alt="With a suitable method, strings can be clustered too. (Figure 16-15)" loading="lazy" decoding="async" />

#### 1.3.2 Clustering methods

Use `clustering_method_rows/clustering_method_columns` to choose a clustering method or supply a custom one. The built-in methods include **ward.D**, **ward.D2**, **single**, **complete**, and others.

```r
Heatmap(mat, name = "mat", clustering_method_rows = "single")
```

<img src="/images/blog/complexheatmap-guide/16-16.png" width="600" height="600" alt="Use clustering_method_rows/clustering_method_columns to choose a clustering method or supply a custom one. The built-in methods include ward.D, ward.D2, single, complete… (Figure 16-16)" loading="lazy" decoding="async" />

The three ways of supplying a custom method below all have the same effect:

```r
library(cluster)
Heatmap(mat, name = "mat", 
        cluster_rows = diana(mat),
        cluster_columns = agnes(t(mat)), 
        column_title = "clustering objects")

# if cluster_columns is set as a function, you don't need to transpose the matrix
Heatmap(mat, name = "mat", 
        cluster_rows = diana,
        cluster_columns = agnes, 
        column_title = "clustering functions")

Heatmap(mat, name = "mat", 
        cluster_rows = function(m) as.dendrogram(diana(m)),
        cluster_columns = function(m) as.dendrogram(agnes(m)), 
        column_title = "clutering functions")
```

<img src="/images/blog/complexheatmap-guide/16-17.png" width="1772" height="590" alt="The three ways of supplying a custom method below all have the same effect: (Figure 16-17)" loading="lazy" decoding="async" />

When there are many rows and columns, speed becomes a concern. We can use `fastcluster` to speed up clustering. The two approaches below are equivalent; just run them and see:

```r
# use fastcluster to speed up clustering
fh = function(x) fastcluster::hclust(dist(x))
Heatmap(mat, name = "mat", cluster_rows = fh, cluster_columns = fh)

# make fastcluster the default clustering method
ht_opt$fast_hclust = TRUE # used in all heatmaps

group = kmeans(t(mat), centers = 3)$cluster
Heatmap(mat, name = "mat", cluster_columns = cluster_within_group(mat, group))

ht_opt(RESET = TRUE) # reset to the default settings
```

#### 1.3.3 Render dendrograms

You can either use the dendrogram produced by the default clustering or pass in one you have already built, as shown below:

```r
library(dendextend)
row_dend = as.dendrogram(hclust(dist(mat)))
row_dend = color_branches(row_dend, k = 2) # `color_branches()` returns a dendrogram object
Heatmap(mat, name = "mat", cluster_rows = row_dend)

Heatmap(mat, name = "mat", cluster_rows = row_dend, row_dend_gp = gpar(col = "red")) # dendrogram color
```

<img src="/images/blog/complexheatmap-guide/16-18.png" width="1181" height="590" alt="You can either use the dendrogram produced by the default clustering or pass in one you have already built, as shown below: (Figure 16-18)" loading="lazy" decoding="async" />

#### 1.3.4 Reorder dendrograms

You can use the `row_dend_reorder` parameter to reorder the clustered result, or sort it externally and pass it in through `cluster_rows`.

```r
m2 = matrix(1:100, nr = 10, byrow = TRUE)
Heatmap(m2, name = "mat", row_dend_reorder = FALSE, column_title = "no reordering")
Heatmap(m2, name = "mat", row_dend_reorder = TRUE, column_title = "apply reordering")

# reorder with dendsort, then pass the result in
Heatmap(mat, name = "mat", column_title = "default reordering")
library(dendsort)
dend = dendsort(hclust(dist(mat)))
Heatmap(mat, name = "mat", cluster_rows = dend, column_title = "reorder by dendsort")
```

<img src="/images/blog/complexheatmap-guide/16-19.png" width="1772" height="591" alt="You can use the row_dend_reorder parameter to reorder the clustered result, or sort it externally and pass it in through cluster_rows. (Figure 16-19)" loading="lazy" decoding="async" />

### 1.4 Set row and column orders

Clustering is not required, of course. You can skip clustering and use a custom order by passing a vector of row or column names in the desired order to `row_order/column_order`.

```r
Heatmap(mat, name = "mat", 
        row_order = order(as.numeric(gsub("row", "", rownames(mat)))), 
        column_order = order(as.numeric(gsub("column", "", colnames(mat)))))

Heatmap(mat, name = "mat", 
        row_order = sort(rownames(mat)), 
        column_order = sort(colnames(mat)))
```

<img src="/images/blog/complexheatmap-guide/16-20.png" width="1181" height="593" alt="Clustering is not required, of course. You can skip clustering and use a custom order by passing a vector of row or column names in the desired order to row_order/column_… (Figure 16-20)" loading="lazy" decoding="async" />

### 1.5 Dimension names

Below are some parameters related to names.

```r
Heatmap(mat, name = "mat1", 
        row_names_side = "left", column_names_side = "top", # row/column name side
        row_dend_side = "right", column_dend_side = "bottom") # row/column dendrogram side

Heatmap(mat, name = "mat2", show_row_names = FALSE) # hide row names
Heatmap(mat, name = "mat3", row_names_gp = gpar(fontsize = 20, # row name size
                                               col = c(rep("red", 10), rep("blue", 8)))) # row name color

Heatmap(mat, name = "mat4", 
        row_names_centered = TRUE, # center row names
        column_names_centered = TRUE) # center column names

Heatmap(mat, name = "mat5", 
        column_names_rot = 45, # column name rotation angle 
        column_names_side = "top", # column name side
        column_dend_side = "bottom") # column dendrogram side
```

<img src="/images/blog/complexheatmap-guide/16-21.png" width="1772" height="1182" alt="Below are some parameters related to names. (Figure 16-21)" loading="lazy" decoding="async" />

If names are too long, you can use `row_names_max_width` to display the full names.

```r
mat2 = mat
rownames(mat2)[1] = paste(c(letters, LETTERS), collapse = "")
Heatmap(mat2, name = "mat")
Heatmap(mat2, name = "mat", 
        row_names_max_width = max_text_width(
          rownames(mat2), 
          gp = gpar(fontsize = 12)
        ))
```

<img src="/images/blog/complexheatmap-guide/16-22.png" width="1181" height="591" alt="If names are too long, you can use row_names_max_width to display the full names. (Figure 16-22)" loading="lazy" decoding="async" />

In the right-hand plot above, the long name is shown, but the heatmap is barely visible. This is because the width was too small when saving the image; just **make the image wide enough when saving**.

You can use `row_labels/column_labels` to change row/column names, and mathematical expressions are supported.

```r
row_labels = structure(paste0(letters[1:24], 1:24), names = paste0("row", 1:24))
column_labels = structure(paste0(LETTERS[1:24], 1:24), names = paste0("column", 1:24))
Heatmap(mat, name = "mat", 
        row_labels = row_labels[rownames(mat)], 
        column_labels = column_labels[colnames(mat)])

Heatmap(mat, name = "mat", 
        row_labels = expression(alpha, beta, gamma, delta, epsilon,
                                zeta, eta, theta, iota, kappa, lambda,
                                mu, nu, xi, omicron, pi, rho, sigma))
```

<img src="/images/blog/complexheatmap-guide/16-23.png" width="1181" height="590" alt="You can use row_labels/column_labels to change row/column names, and mathematical expressions are supported. (Figure 16-23)" loading="lazy" decoding="async" />

### 1.6 Heatmap split

The parameters used to split a heatmap are `row_km, row_split`, `column_km`, and `column_split`. They are explained one by one below; just make sure you understand the examples.

#### 1.6.1 Split by k-means clustering

```r
Heatmap(mat, name = "mat", 
        row_km = 2, # split rows by k-means
        column_km = 3) # split columns by k-means
```

<img src="/images/blog/complexheatmap-guide/16-24.png" width="700" height="700" alt="1.6.1 Split by k-means clustering (Figure 16-24)" loading="lazy" decoding="async" />

#### 1.6.2 Split by categorical variables

```r
# split by a vector
Heatmap(mat, name = "mat", 
        row_split = rep(c("A", "B"), 9), 
        column_split = rep(c("C", "D"), 12))

# split by a data frame
Heatmap(mat, name = "mat", 
        row_split = data.frame(rep(c("A", "B"), 9), 
                               rep(c("C", "D"), each = 9)))

# split on both dimensions
Heatmap(mat, name = "mat", 
        row_split = factor(rep(c("A", "B"), 9)),
        column_split = factor(rep(c("C", "D"), 12)))
```

<img src="/images/blog/complexheatmap-guide/16-25.png" width="1772" height="591" alt="1.6.2 Split by categorical variables (Figure 16-25)" loading="lazy" decoding="async" />

```r
Heatmap(mat, name = "mat1", 
        row_split = rep(c("A", "B"), 9), 
        row_km = 2)

# essentially, split by a data frame
cl = kmeans(mat, centers = 2)$cluster
Heatmap(mat, name = "mat2", row_split = cbind(cl, rep(c("A", "B"), 9)))

# essentially, split by a vector
pa = cluster::pam(mat, k = 3)
Heatmap(mat, name = "mat3", row_split = paste0("pam", pa$clustering))

# remember when `row_order` is set, row clustering is turned off
Heatmap(mat, name = "mat4", row_order = 18:1, row_km = 2)

# Character matrix can only be split by row_split/column_split argument.
# split by the first column in `discrete_mat`
discrete_mat = matrix(sample(letters[1:4], 100, replace = TRUE), 10, 10)
Heatmap(discrete_mat, name = "mat5", col = 1:4, row_split = discrete_mat[, 1])

# remove the dashed line marking the split: show_parent_dend_line
Heatmap(mat, name = "mat6", row_km = 2, column_km = 3, show_parent_dend_line = FALSE)
```

<img src="/images/blog/complexheatmap-guide/16-26.png" width="1771" height="1181" alt="1.6.2 Split by categorical variables (Figure 16-26)" loading="lazy" decoding="async" />

#### 1.6.3 Split by dendrogram

```r
Heatmap(mat, name = "mat1", row_split = 2, column_split = 3)

dend = hclust(dist(mat))
dend = dendextend::color_branches(dend, k = 2)
Heatmap(mat, name = "mat2", cluster_rows = dend, row_split = 2)

split = data.frame(cutree(hclust(dist(mat)), k = 2), rep(c("A", "B"), 9))
Heatmap(mat, name = "mat3", row_split = split, show_parent_dend_line = FALSE)
```

<img src="/images/blog/complexheatmap-guide/16-27.png" width="1772" height="591" alt="1.6.3 Split by dendrogram (Figure 16-27)" loading="lazy" decoding="async" />

#### 1.6.4 Order of slices

```r
Heatmap(mat, name = "mat1", 
        row_split = rep(LETTERS[1:3], 6),
        column_split = rep(letters[1:6], 4))

# clustering is similar as previous heatmap with branches in some nodes in the dendrogram flipped
Heatmap(mat, name = "mat2", 
        row_split = factor(rep(LETTERS[1:3], 6), levels = LETTERS[3:1]),
        column_split = factor(rep(letters[1:6], 4), levels = letters[6:1]))

# remove the portion of the dendrogram above the dashed split line: cluster_row_slices/cluster_column_slices
# now the order is exactly what we set
Heatmap(mat, name = "mat", 
        row_split = factor(rep(LETTERS[1:3], 6), levels = LETTERS[3:1]),
        column_split = factor(rep(letters[1:6], 4), levels = letters[6:1]),
        cluster_row_slices = FALSE, 
        cluster_column_slices = FALSE)
```

<img src="/images/blog/complexheatmap-guide/16-28.png" width="1772" height="593" alt="1.6.4 Order of slices (Figure 16-28)" loading="lazy" decoding="async" />

#### 1.6.5 Titles for splitting

```r
split = data.frame(rep(c("A", "B"), 9), rep(c("C", "D"), each = 9))
Heatmap(mat, name = "mat1", row_split = split, row_title = "%s|%s")
Heatmap(mat, name = "mat2", row_split = split, row_title = "%s\n%s")
Heatmap(mat, name = "mat3", row_split = 2, row_title = "cluster_%s")

Heatmap(mat, name = "mat4", row_split = split, row_title = NULL)
Heatmap(mat, name = "mat5", row_split = split, row_title = "there are four slices")
ht = Heatmap(mat, name = "mat6", row_split = split, row_title = "%s|%s")
draw(ht, row_title = "I am a row title")
```

<img src="/images/blog/complexheatmap-guide/16-29.png" width="1771" height="1191" alt="1.6.5 Titles for splitting (Figure 16-29)" loading="lazy" decoding="async" />

#### 1.6.6 Graphic parameters for splitting

```r
Heatmap(mat, name = "mat", 
        row_km = 2, row_title_gp = gpar(col = c("red", "blue"), font = 1:2),
        row_names_gp = gpar(col = c("green", "orange"), fontsize = c(10, 14)),
        column_km = 3, column_title_gp = gpar(fill = c("red", "blue", "green"), font = 1:3),
        column_names_gp = gpar(col = c("green", "orange", "purple"), fontsize = c(10, 14, 8)))
```

<img src="/images/blog/complexheatmap-guide/16-30.png" width="800" height="800" alt="1.6.6 Graphic parameters for splitting (Figure 16-30)" loading="lazy" decoding="async" />

#### 1.6.7 Gaps between slices

```r
Heatmap(mat, name = "mat1", row_km = 3, row_gap = unit(5, "mm"))
Heatmap(mat, name = "mat2", row_km = 3, row_gap = unit(c(2, 4), "mm"))
```

<img src="/images/blog/complexheatmap-guide/16-31.png" width="1181" height="590" alt="1.6.7 Gaps between slices (Figure 16-31)" loading="lazy" decoding="async" />

Note that after splitting, the heatmap border changes.

```r
Heatmap(mat, name = "mat1", row_km = 2, column_km = 3, border = TRUE)
Heatmap(mat, name = "mat2", row_km = 2, column_km = 3, 
        row_gap = unit(0, "mm"), column_gap = unit(0, "mm"), border = TRUE)
```

<img src="/images/blog/complexheatmap-guide/16-32.png" width="1181" height="590" alt="Note that after splitting, the heatmap border changes. (Figure 16-32)" loading="lazy" decoding="async" />

####  1.6.8 Split heatmap annotations

After splitting, annotations are split along with the heatmap.

```r
Heatmap(mat, name = "mat", row_km = 2, column_km = 3,
        top_annotation = HeatmapAnnotation(foo1 = 1:24, bar1 = anno_points(runif(24))),
        right_annotation = rowAnnotation(foo2 = 18:1, bar2 = anno_barplot(runif(18)))
        )
```

<img src="/images/blog/complexheatmap-guide/16-33.png" width="900" height="900" alt="After splitting, annotations are split along with the heatmap. (Figure 16-33)" loading="lazy" decoding="async" />

### 1.7 Heatmap as raster image

This section mainly compares the file sizes of images saved with different quality settings.

```r
Heatmap(mat, use_raster = TRUE, raster_quality = 2)

set.seed(123)
mat2 = matrix(rnorm(10000*100), ncol = 100)
pdf("heatmap.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = FALSE)
dev.off()

pdf("heatmap_raster_by_png.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = TRUE, 
        raster_device = "png")
dev.off()

pdf("heatmap_raster_by_jpeg.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = TRUE, 
        raster_device = "jpeg")
dev.off()

pdf("heatmap_raster_by_tiff.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = TRUE, 
        raster_device = "tiff")
dev.off()

pdf("heatmap_raster_by_CairoPNG.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = TRUE, 
        raster_device = "CairoPNG")
dev.off()

pdf("heatmap_raster_by_CairoJPEG.pdf", width = 8, height = 8)
Heatmap(mat2, cluster_rows = FALSE, cluster_columns = FALSE, use_raster = TRUE, 
        raster_device = "CairoJPEG")
dev.off

all_files = c("heatmap.pdf", "heatmap_raster_by_png.pdf", 
              "heatmap_raster_by_jpeg.pdf", "heatmap_raster_by_tiff.pdf",
              "heatmap_raster_by_CairoPNG.pdf", "heatmap_raster_by_CairoJPEG.pdf")
fs = file.size(all_files)
names(fs) = all_files
sapply(fs, function(x) paste(round(x/1024), "KB"))
```

### 1.8 Customize the heatmap body

#### 1.8.1 cell_fun

`cell_fun` draws in each cell repeatedly, with 7 arguments.
- `j`: column index in the matrix. Column index corresponds to the x-direction in the viewport, that's why j is put as the first argument.
- `i`: row index in the matrix.
- `x`: x coordinate of middle point of the cell which is measured in the viewport of the heatmap body.
- `y`: y coordinate of middle point of the cell which is measured in the viewport of the heatmap body.
- `width`: width of the cell. The value is unit(1/ncol(sub_mat), "npc") where sub_mat correspond to the sub-matrix by row splitting and column splitting.
- `height`: height of the cell. The value is unit(1/nrow(sub_mat), "npc").
- `fill`: color of the cell.

```r
small_mat = mat[1:9, 1:9]
col_fun = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red"))
Heatmap(small_mat, name = "mat1", col = col_fun,
        cell_fun = function(j, i, x, y, width, height, fill) {
          grid.text(sprintf("%.1f", small_mat[i, j]), x, y, gp = gpar(fontsize = 10))
        })

Heatmap(small_mat, name = "mat2",  col = col_fun,
        cell_fun = function(j, i, x, y, width, height, fill) {
          if(small_mat[i, j] > 0)
            grid.text(sprintf("%.1f", small_mat[i, j]), x, y, gp = gpar(fontsize = 10))
        })

Heatmap(small_mat, name = "mat3", col = col_fun,
        row_km = 2, column_km = 2,
        cell_fun = function(j, i, x, y, width, height, fill) {
          grid.text(sprintf("%.1f", small_mat[i, j]), x, y, gp = gpar(fontsize = 10))
        })
```

<img src="/images/blog/complexheatmap-guide/16-34.png" width="1772" height="591" alt="- fill: color of the cell. (Figure 16-34)" loading="lazy" decoding="async" />

```r
cor_mat = cor(small_mat)
od = hclust(dist(cor_mat))$order
cor_mat = cor_mat[od, od]
nm = rownames(cor_mat)
col_fun = circlize::colorRamp2(c(-1, 0, 1), c("green", "white", "red"))
# `col = col_fun` here is used to generate the legend
Heatmap(cor_mat, name = "correlation", col = col_fun, rect_gp = gpar(type = "none"), 
        cell_fun = function(j, i, x, y, width, height, fill) {
          grid.rect(x = x, y = y, width = width, height = height, 
                    gp = gpar(col = "grey", fill = NA))
          if(i == j) {
            grid.text(nm[i], x = x, y = y)
          } else if(i > j) {
            grid.circle(x = x, y = y, r = abs(cor_mat[i, j])/2 * min(unit.c(width, height)), 
                        gp = gpar(fill = col_fun(cor_mat[i, j]), col = NA))
          } else {
            grid.text(sprintf("%.1f", cor_mat[i, j]), x, y, gp = gpar(fontsize = 10))
          }
        }, cluster_rows = FALSE, cluster_columns = FALSE,
        show_row_names = FALSE, show_column_names = FALSE)
```

<img src="/images/blog/complexheatmap-guide/16-35.png" width="800" height="800" alt="- fill: color of the cell. (Figure 16-35)" loading="lazy" decoding="async" />

#### 1.8.2 layer_fun

`cell_fun` adds graphics cell by cell, while `layer_fun` adds graphics in a block-wise manner.

```r
mfoo = matrix(1:9, nr = 3)
mfoo[1:2, c(1, 3)]
# but we actually want mfoo[1, 1] and mfoo[2, 3]
pindex(mfoo, 1:2, c(1, 3))

col_fun = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red"))
Heatmap(small_mat, name = "mat1", col = col_fun,
        layer_fun = function(j, i, x, y, width, height, fill) {
          # since grid.text can also be vectorized
          grid.text(sprintf("%.1f", pindex(small_mat, i, j)), x, y, gp = gpar(fontsize = 10))
        })

Heatmap(small_mat, name = "mat2", col = col_fun, 
        layer_fun = function(j, i, x, y, width, height, fill) {
          v = pindex(small_mat, i, j)
          l = v > 0
          grid.text(sprintf("%.1f", v[l]), x[l], y[l], gp = gpar(fontsize = 10))
        })

Heatmap(small_mat, name = "mat3", col = col_fun,
        row_km = 2, column_km = 2,
        layer_fun = function(j, i, x, y, width, height, fill) {
          v = pindex(small_mat, i, j)
          grid.text(sprintf("%.1f", v), x, y, gp = gpar(fontsize = 10))
          if(sum(v > 0)/length(v) > 0.75) {
            grid.rect(gp = gpar(lwd = 2, fill = "transparent"))
          }
        })

Heatmap(small_mat, name = "mat4", col = col_fun,
        row_km = 2, column_km = 2,
        layer_fun = function(j, i, x, y, width, height, fill, slice_r, slice_c) {
          v = pindex(small_mat, i, j)
          grid.text(sprintf("%.1f", v), x, y, gp = gpar(fontsize = 10))
          if(slice_r != slice_c) {
            grid.rect(gp = gpar(lwd = 2, fill = "transparent"))
          }
        })
```

<img src="/images/blog/complexheatmap-guide/16-36.png" width="1173" height="1181" alt="cell_fun adds graphics cell by cell, while layer_fun adds graphics in a block-wise manner. (Figure 16-36)" loading="lazy" decoding="async" />

```r
Heatmap(small_mat, name = "mat", col = col_fun,
        row_km = 2, column_km = 2,
        layer_fun = function(j, i, x, y, w, h, fill) {
          # restore_matrix() is explained after this chunk of code
          ind_mat = restore_matrix(j, i, x, y)
          for(ir in seq_len(nrow(ind_mat))) {
            # start from the second column
            for(ic in seq_len(ncol(ind_mat))[-1]) {
              ind1 = ind_mat[ir, ic-1] # previous column
              ind2 = ind_mat[ir, ic]   # current column
              v1 = small_mat[i[ind1], j[ind1]]
              v2 = small_mat[i[ind2], j[ind2]]
              if(v1 * v2 > 0) { # if they have the same sign
                col = ifelse(v1 > 0, "darkred", "darkgreen")
                grid.segments(x[ind1], y[ind1], x[ind2], y[ind2],
                              gp = gpar(col = col, lwd = 2))
                grid.points(x[c(ind1, ind2)], y[c(ind1, ind2)], 
                            pch = 16, gp = gpar(col = col), size = unit(4, "mm"))
              }
            }
          }
        })
```

<img src="/images/blog/complexheatmap-guide/16-37.png" width="800" height="800" alt="cell_fun adds graphics cell by cell, while layer_fun adds graphics in a block-wise manner. (Figure 16-37)" loading="lazy" decoding="async" />

### 1.9 Size of the heatmap

```r
# control the heatmap body size
Heatmap(mat, name = "mat1", width = unit(8, "cm"), height = unit(8, "cm"))

# control the heatmap size (including annotations and legends)
Heatmap(mat, name = "mat2", heatmap_width = unit(8, "cm"), heatmap_height = unit(8, "cm"))
```

<img src="/images/blog/complexheatmap-guide/16-38.png" width="1550" height="771" alt="1.9 Size of the heatmap (Figure 16-38)" loading="lazy" decoding="async" />

To make the size relationship clearer, the figure above was saved at 600×600 and given a black border afterward.

### 1.10 Get orders and dendrograms

```r
ht = Heatmap(small_mat)
ht = draw(ht)

row_order(ht)
column_order(ht)
```

### 1.11 Subset a heatmap

```r
ht = Heatmap(mat, name = "mat", row_km = 2)
ht
ht[1:10, 1:10]
```

<img src="/images/blog/complexheatmap-guide/16-39.png" width="1417" height="709" alt="1.11 Subset a heatmap (Figure 16-39)" loading="lazy" decoding="async" />

As the figure above shows, this feature essentially **takes a subset of the input matrix** and then draws the heatmap. Another way to look at it: by putting the desired order inside the brackets, you can reorder the heatmap without clustering!

## 2 Heatmap Annotations

Before we get into the details, let's prepare a matrix and take a quick look at the code for drawing heatmap annotations.

```r
# build the matrix
rm(list = ls())
set.seed(123)
mat = matrix(rnorm(100), 10)
rownames(mat) = paste0("R", 1:10)
colnames(mat) = paste0("C", 1:10)
```

```r
column_ha = HeatmapAnnotation(foo1 = runif(10), bar1 = anno_barplot(runif(10)))
row_ha = rowAnnotation(foo2 = runif(10), bar2 = anno_barplot(runif(10)))
Heatmap(mat, name = "mat", top_annotation = column_ha, right_annotation = row_ha)

Heatmap(mat, name = "mat", bottom_annotation = column_ha, left_annotation = row_ha)
```

<img src="/images/blog/complexheatmap-guide/16-40.png" width="1181" height="590" alt="Before we get into the details, let&#x27;s prepare a matrix and take a quick look at the code for drawing heatmap annotations. (Figure 16-40)" loading="lazy" decoding="async" />

### 2.1 Simple annotation

A simple annotation uses different colors to show different information for each row or column.

```r
# annotate with 1 to 10
ha = HeatmapAnnotation(foo = 1:10)
draw(ha)

# annotate with the letters a, b, c
ha = HeatmapAnnotation(bar = sample(letters[1:3], 10, replace = TRUE))
draw(ha)

# map 1 to 10 with a color gradient
col_fun = circlize::colorRamp2(c(0, 5, 10), c("blue", "white", "red"))
ha = HeatmapAnnotation(foo = 1:10, col = list(foo = col_fun))
draw(ha)

# annotate with the letters a, b, c and assign each a different color
ha = HeatmapAnnotation(bar = sample(letters[1:3], 10, replace = TRUE),
                       col = list(bar = c("a" = "red", "b" = "green", "c" = "blue")))
draw(ha)

# combine the previous two annotations and assign each its own colors
ha = HeatmapAnnotation(
  foo = 1:10, 
  bar = sample(letters[1:3], 10, replace = TRUE),
  col = list(foo = col_fun,
             bar = c("a" = "red", "b" = "green", "c" = "blue")
  )
)
draw(ha)
```

The five examples above are shown below, in order:

<img src="/images/blog/complexheatmap-guide/16-41.png" width="1015" height="442" alt="The five examples above are shown below, in order: (Figure 16-41)" loading="lazy" decoding="async" />

```r
# NA value
ha = HeatmapAnnotation(
  foo = c(1:4, NA, 6:10), 
  bar = c(NA, sample(letters[1:3], 9, replace = TRUE)),
  col = list(foo = col_fun,
             bar = c("a" = "red", "b" = "green", "c" = "blue")),
  na_col = "black"
)
draw(ha)

# border around each cell
ha = HeatmapAnnotation(
  foo = 1:10, 
  bar = sample(letters[1:3], 10, replace = TRUE),
  col = list(foo = col_fun,
             bar = c("a" = "red", "b" = "green", "c" = "blue")
  ),
  gp = gpar(col = "black")
)
draw(ha)

# two ways to add a two-row annotation
ha = HeatmapAnnotation(foo = cbind(a = runif(10), b = runif(10)))
draw(ha)
ha = HeatmapAnnotation(foo = cbind(runif(10), runif(10)))
draw(ha)
```

The four examples above are shown below, in order:

<img src="/images/blog/complexheatmap-guide/16-42.png" width="1031" height="446" alt="The four examples above are shown below, in order: (Figure 16-42)" loading="lazy" decoding="async" />

```r
# pass in a data frame
anno_df = data.frame(foo = 1:10,
                     bar = sample(letters[1:3], 10, replace = TRUE))
ha = HeatmapAnnotation(df = anno_df,
                       col = list(foo = col_fun,
                                  bar = c("a" = "red", "b" = "green", "c" = "blue")
                       )
)
draw(ha)

# a data frame plus extra annotations
ha = HeatmapAnnotation(df = anno_df,
                       foo2 = rnorm(10),
                       col = list(foo = col_fun,
                                  bar = c("a" = "red", "b" = "green", "c" = "blue")
                       )
)
draw(ha)

# border around each annotation
ha = HeatmapAnnotation(
  foo = cbind(1:10, 10:1),
  bar = sample(letters[1:3], 10, replace = TRUE),
  col = list(foo = col_fun,
             bar = c("a" = "red", "b" = "green", "c" = "blue")
  ),
  border = TRUE
)
draw(ha)

# annotation size: simple_anno_size
ha = HeatmapAnnotation(
  foo = cbind(a = 1:10, b = 10:1), 
  bar = sample(letters[1:3], 10, replace = TRUE),
  col = list(foo = col_fun,
             bar = c("a" = "red", "b" = "green", "c" = "blue")
  ),
  simple_anno_size = unit(3, "cm")
)
draw(ha)
```

The four examples above are shown below, in order:

<img src="/images/blog/complexheatmap-guide/16-43.png" width="1027" height="988" alt="The four examples above are shown below, in order: (Figure 16-43)" loading="lazy" decoding="async" />

### 2.2 Simple annotation as an annotation function

```r
ha = HeatmapAnnotation(foo = anno_simple(1:10, 
                                         pch = c(1:4, NA, 6:8, NA, 10, 11), # shape
                                         pt_gp = gpar(col = "red"), pt_size = unit(1:10, "mm")))
draw(ha)

ha = HeatmapAnnotation(foo = anno_simple(1:10, 
                                         pch = sample(letters[1:3], 10, replace = TRUE)))
draw(ha)

ha = HeatmapAnnotation(foo = anno_simple(cbind(1:10, 10:1), pch = 1:10))
draw(ha)

# pass pch as a matrix
pch = matrix(1:20, nc = 2)
pch[sample(length(pch), 10)] = NA
ha = HeatmapAnnotation(foo = anno_simple(cbind(1:10, 10:1), pch = pch))
draw(ha)
```

The four examples above are shown below, in order:

<img src="/images/blog/complexheatmap-guide/16-44.png" width="1030" height="439" alt="The four examples above are shown below, in order: (Figure 16-44)" loading="lazy" decoding="async" />

```r
set.seed(123)
pvalue = 10^-runif(10, min = 0, max = 3)
is_sig = pvalue < 0.01
pch = rep("*", 10)
pch[!is_sig] = NA
# color mapping for -log10(pvalue)
pvalue_col_fun = circlize::colorRamp2(c(0, 2, 3), c("green", "white", "red")) 
ha = HeatmapAnnotation(
  pvalue = anno_simple(-log10(pvalue), col = pvalue_col_fun, pch = pch),
  annotation_name_side = "left")
ht = Heatmap(matrix(rnorm(100), 10), name = "mat", top_annotation = ha)
# now we generate two legends, one for the p-value
# see how we define the legend for pvalue
lgd_pvalue = Legend(title = "p-value", col = pvalue_col_fun, at = c(0, 1, 2, 3), 
                    labels = c("1", "0.1", "0.01", "0.001"))
# and one for the significant p-values
lgd_sig = Legend(pch = "*", type = "points", labels = "< 0.01")
# these two self-defined legends are added to the plot by `annotation_legend_list`
draw(ht, annotation_legend_list = list(lgd_pvalue, lgd_sig))
```

<img src="/images/blog/complexheatmap-guide/16-45.png" width="800" height="800" alt="The four examples above are shown below, in order: (Figure 16-45)" loading="lazy" decoding="async" />

### 2.3 Empty annotation

Use anno_empty to create an empty annotation. See the two examples below for what it is good for.

**Example 1**: Use an empty annotation to add row names on the right

```r
random_text = function(n) {
  sapply(1:n, function(i) {
    paste0(sample(letters, sample(4:10, 1)), collapse = "")
  })
}
text_list = list(
  text1 = random_text(4),
  text2 = random_text(4),
  text3 = random_text(4),
  text4 = random_text(4)
)
# note how we set the width of this empty annotation
ha = rowAnnotation(foo = anno_empty(border = FALSE, 
                                    width = max_text_width(unlist(text_list)) + unit(4, "mm")))
Heatmap(matrix(rnorm(1000), nrow = 100), name = "mat", row_km = 4, right_annotation = ha)
for(i in 1:4) {
  decorate_annotation("foo", slice = i, {
    grid.rect(x = 0, width = unit(2, "mm"), gp = gpar(fill = i, col = NA), just = "left")
    grid.text(paste(text_list[[i]], collapse = "\n"), x = unit(4, "mm"), just = "left")
  })
}
```

<img src="/images/blog/complexheatmap-guide/16-46.png" width="500" height="700" alt="Example 1: Use an empty annotation to add row names on the right (Figure 16-46)" loading="lazy" decoding="async" />

**Example 2**: Use an empty annotation to add space above for a scatter plot

```r
ha = HeatmapAnnotation(foo = anno_empty(border = TRUE, height = unit(3, "cm")))
ht = Heatmap(matrix(rnorm(100), nrow = 10), name = "mat", top_annotation = ha)
ht = draw(ht)
co = column_order(ht)
value = runif(10)
decorate_annotation("foo", {
  # value on x-axis is always 1:ncol(mat)
  x = 1:10
  # while values on y-axis is the value after column reordering
  value = value[co]
  pushViewport(viewport(xscale = c(0.5, 10.5), yscale = c(0, 1)))
  grid.lines(c(0.5, 10.5), c(0.5, 0.5), gp = gpar(lty = 2),
             default.units = "native")
  grid.points(x, value, pch = 16, size = unit(2, "mm"),
              gp = gpar(col = ifelse(value > 0.5, "red", "blue")), default.units = "native")
  grid.yaxis(at = c(0, 0.5, 1))
  popViewport()
})
```

<img src="/images/blog/complexheatmap-guide/16-47.png" width="700" height="700" alt="Example 2: Use an empty annotation to add space above for a scatter plot (Figure 16-47)" loading="lazy" decoding="async" />

### 2.4 Block annotation

```r
Heatmap(matrix(rnorm(100), 10), name = "mat",
        top_annotation = HeatmapAnnotation(foo = anno_block(gp = gpar(fill = 2:4))),
        column_km = 3)

Heatmap(matrix(rnorm(100), 10), 
        top_annotation = HeatmapAnnotation(foo = anno_block(gp = gpar(fill = 2:4),
                                                            labels = c("group1", "group2", "group3"), 
                                                            labels_gp = gpar(col = "white", fontsize = 10))),
        column_km = 3,
        left_annotation = rowAnnotation(foo = anno_block(gp = gpar(fill = 2:4),
                                                         labels = c("group1", "group2", "group3"), 
                                                         labels_gp = gpar(col = "white", fontsize = 10))),
        row_km = 3)
```

<img src="/images/blog/complexheatmap-guide/16-48.png" width="1418" height="711" alt="2.4 Block annotation (Figure 16-48)" loading="lazy" decoding="async" />

### 2.5 Points annotation

```r
# one set of values
Heatmap(matrix(rnorm(100), 10), name = "mat1",
        top_annotation = HeatmapAnnotation(foo = anno_points(runif(10)))) 
# two sets of values
Heatmap(matrix(rnorm(100), 10), name = "mat2",
        top_annotation = HeatmapAnnotation(foo = anno_points(matrix(runif(20), nc = 2), 
                                                             pch = 1:2, gp = gpar(col = 2:3))))
# points annotation parameter settings
Heatmap(matrix(rnorm(100), 10), name = "mat3",
        top_annotation = HeatmapAnnotation(foo = anno_points(runif(10), 
                                                             ylim = c(0, 1), # y-axis range
                                                             height = unit(2, "cm"), # height
                                                             axis_param = list( # axis settings
                                                               side = "left", # position
                                                               at = c(0, 0.5, 1), # ticks
                                                               labels = c("zero", "half", "one") # tick labels
                                                             ))))
# note the parameter differences between row and column annotations
Heatmap(matrix(rnorm(100), 10), name = "mat4",
        left_annotation = rowAnnotation(foo = anno_points(runif(10), 
                                                          ylim = c(0, 1),
                                                          width = unit(2, "cm"), # width
                                                          axis_param = list(
                                                            side = "bottom",
                                                            at = c(0, 0.5, 1), 
                                                            labels = c("zero", "half", "one"),
                                                            labels_rot = 45 # label rotation angle
                                                          ))))
```

<img src="/images/blog/complexheatmap-guide/16-49.png" width="1181" height="1189" alt="2.5 Points annotation (Figure 16-49)" loading="lazy" decoding="async" />

### 2.6 Lines annotation

```r
# one set of values
Heatmap(matrix(rnorm(100), 10), name = "mat1",
        top_annotation = HeatmapAnnotation(foo = anno_lines(runif(10)))) 
# two sets of values
Heatmap(matrix(rnorm(100), 10), name = "mat2",
        top_annotation = HeatmapAnnotation(foo = anno_lines(cbind(c(1:5, 1:5), c(5:1, 5:1)), 
                                                            gp = gpar(col = 2:3), add_points = TRUE, 
                                                            pt_gp = gpar(col = 5:6), pch = c(1, 16)))) 
# smooth curve
Heatmap(matrix(rnorm(100), 10), name = "mat3",
        top_annotation = HeatmapAnnotation(foo = anno_lines(runif(10), 
                                                            smooth = TRUE, # smooth curve
                                                            height = unit(2, "cm")))) # height
```

<img src="/images/blog/complexheatmap-guide/16-50.png" width="1772" height="591" alt="2.6 Lines annotation (Figure 16-50)" loading="lazy" decoding="async" />

### 2.7 Barplot annotation

```r
# default
Heatmap(matrix(rnorm(100), 10), name = "mat1",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(1:10)))

Heatmap(matrix(rnorm(100), 10), name = "mat2",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(1:10, bar_width = 1, # bar width (0-1)
                                                              gp = gpar(fill = 1:10)))) # fill color

# set the baseline: "min", "max", or a numeric value
Heatmap(matrix(rnorm(100), 10), name = "mat3",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(seq(-5, 4), baseline = "min")))
Heatmap(matrix(rnorm(100), 10), name = "mat4",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(seq(-5, 4), baseline = 0)))
```

<img src="/images/blog/complexheatmap-guide/16-51.png" width="1181" height="1193" alt="2.7 Barplot annotation (Figure 16-51)" loading="lazy" decoding="async" />

```r
# stacked bar plot
Heatmap(matrix(rnorm(100), 10), name = "mat1",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(cbind(1:10, 1:10), 
                                                              gp = gpar(fill = 2:3, col = 2:3),
                                                              height = unit(2, "cm")))) # height
# percentage-stacked bar plot
m = matrix(runif(4*10), nc = 4)
m = t(apply(m, 1, function(x) x/sum(x)))
Heatmap(matrix(rnorm(100), 10), name = "mat2",
        top_annotation = HeatmapAnnotation(foo = anno_barplot(m, gp = gpar(fill = 2:5), 
                                                              bar_width = 1, 
                                                              height = unit(3, "cm"))))

# reverse
ha_list = rowAnnotation(axis_reverse = anno_barplot(m, gp = gpar(fill = 2:5), 
                                                    axis_param = list(direction = "reverse"), 
                                                    bar_width = 1, width = unit(4, "cm"))) +
  rowAnnotation(axis_normal = anno_barplot(m, gp = gpar(fill = 2:5), 
                                           bar_width = 1, width = unit(4, "cm")))
draw(ha_list, ht_gap = unit(4, "mm")) # gap between annotations
```

<img src="/images/blog/complexheatmap-guide/16-52.png" width="2049" height="708" alt="2.7 Barplot annotation (Figure 16-52)" loading="lazy" decoding="async" />

### 2.8 Boxplot annotation

```r
set.seed(12345)
m = matrix(rnorm(100), 10)

ha = HeatmapAnnotation(foo = anno_boxplot(m, height = unit(3, "cm"))) # height
Heatmap(matrix(rnorm(100), 10), name = "mat1",top_annotation = ha)

ha = HeatmapAnnotation(foo = anno_boxplot(m, height = unit(3, "cm"), gp = gpar(fill = 1:10))) # fill color
Heatmap(matrix(rnorm(100), 10), name = "mat2",top_annotation = ha)

ha = HeatmapAnnotation(foo = anno_boxplot(m, height = unit(3, "cm"), 
                                          box_width = 0.9, # box width
                                          outline = FALSE)) # remove outliers
Heatmap(matrix(rnorm(100), 10), name = "mat3",top_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-53.png" width="1772" height="590" alt="2.8 Boxplot annotation (Figure 16-53)" loading="lazy" decoding="async" />

### 2.9 Histogram annotation

```r
m = matrix(rnorm(1000), nc = 100)
ha = rowAnnotation(foo = anno_histogram(m)) # apply `m` on rows
Heatmap(matrix(rnorm(100), 10), name = "mat1",right_annotation = ha)

ha = rowAnnotation(foo = anno_histogram(m, n_breaks = 100, # set the number of breaks
                                        gp = gpar(fill = 1:10))) # set the fill color
Heatmap(matrix(rnorm(100), 10), name = "mat2",right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-54.png" width="1181" height="591" alt="2.9 Histogram annotation (Figure 16-54)" loading="lazy" decoding="async" />

### 2.10 Density annotation

```r
ha = rowAnnotation(foo = anno_density(m))
Heatmap(matrix(rnorm(100), 10), name = "mat1",right_annotation = ha)

# Joyplot
ha = rowAnnotation(foo = anno_density(m, joyplot_scale = 2, 
                                      gp = gpar(fill = "#e41a1c60"), # fill with a color that includes transparency
                                      border = FALSE)) # remove the border
Heatmap(matrix(rnorm(100), 10), name = "mat2",right_annotation = ha)

# type:"violine" for violin plot 
ha = rowAnnotation(foo = anno_density(m, type = "violin", 
                                      gp = gpar(fill = 1:10)))
Heatmap(matrix(rnorm(100), 10), name = "mat3",right_annotation = ha)

# type:"heatmap" for heatmap visualization of density distribution 
m2 = matrix(rnorm(50*10), nrow = 10)
ha = rowAnnotation(foo = anno_density(m2, type = "heatmap", 
                                      width = unit(6, "cm"))) # width
Heatmap(matrix(rnorm(100), 10), name = "mat4",right_annotation = ha)

ha = rowAnnotation(foo = anno_density(m2, type = "heatmap", width = unit(6, "cm"), 
                                      heatmap_colors = c("white", "orange"))) # heatmap color
Heatmap(matrix(rnorm(100), 10), name = "mat5",right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-55.png" width="1772" height="1175" alt="2.10 Density annotation (Figure 16-55)" loading="lazy" decoding="async" />

### 2.11 Joyplot annotation

```r
m = matrix(rnorm(1000), nc = 10)
lt = apply(m, 2, function(x) data.frame(density(x)[c("x", "y")]))
ha = rowAnnotation(foo = anno_joyplot(lt, width = unit(4, "cm"), # width
                                      gp = gpar(fill = 1:10), # fill color
                                      transparency = 0.75, # transparency
                                      scale = 3)) # relative height; values above 1 increase the height
Heatmap(matrix(rnorm(100), 10), name = "mat",right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-56.png" width="800" height="800" alt="2.11 Joyplot annotation (Figure 16-56)" loading="lazy" decoding="async" />

### 2.12 Horizon chart annotation

```r
# a list
lt = lapply(1:10, function(x) cumprod(1 + runif(1000, -x/100, x/100)) - 1)
# default appearance
ha = rowAnnotation(foo = anno_horizon(lt))
Heatmap(matrix(rnorm(100), 10), name = "mat1",right_annotation = ha)

# flip negative values: negative_from_top
ha = rowAnnotation(foo = anno_horizon(lt, negative_from_top = TRUE))
Heatmap(matrix(1:100, 10), name = "mat2",right_annotation = ha)

# colors and gaps
ha = rowAnnotation(foo = anno_horizon(lt,gp = gpar(pos_fill = "orange", # positive fill color
                                                   neg_fill = "darkgreen"), # negative fill color
                                      gap = unit(1, "mm"))) # gap
Heatmap(matrix(1:100, 10), name = "mat3",right_annotation = ha)

# fill colors can also be a vector
ha = rowAnnotation(foo = anno_horizon(lt, gp = gpar(pos_fill = rep(c("orange", "red"), each = 10),
                                                    neg_fill = rep(c("darkgreen", "blue"), each = 10))))
Heatmap(matrix(1:100, 10), name = "mat4",right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-57.png" width="1181" height="1195" alt="2.12 Horizon chart annotation (Figure 16-57)" loading="lazy" decoding="async" />

### 2.13 Text annotation

```r
ha = rowAnnotation(foo = anno_text(month.name[1:10], 
                                   gp = gpar(fontsize = 1:12+4), # size
                                   rot = 30, # angle
                                   location = 0, # position
                                   just = "left")) # justification ("left", "right", "centre", "center", "bottom", and "top" )
Heatmap(matrix(1:100, 10), name = "mat1",right_annotation = ha)

ha = rowAnnotation(foo = anno_text(month.name[1:10], location = 0.5, just = "center",
                                   gp = gpar(fill = 1:10, # background fill color
                                             col = "white", # text color 
                                             border = "black"), # border color
                                   width = max_text_width(month.name)*1.2)) # width
Heatmap(matrix(1:100, 10), name = "mat2",right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-58.png" width="1181" height="591" alt="2.13 Text annotation (Figure 16-58)" loading="lazy" decoding="async" />

### 2.14 Mark annotation

```r
m = matrix(rnorm(1000), nrow = 100)
ha = rowAnnotation(foo = anno_mark(at = c(1:4, 20, 60, 97:100), 
                                   labels = month.name[1:10],
                                   link_width = unit(10, "mm"), # line length
                                   padding = unit(5, "mm"), # label padding
                                   extend = unit(0, "mm")))
Heatmap(m, name = "mat", cluster_rows = FALSE, right_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-59.png" width="600" height="600" alt="2.14 Mark annotation (Figure 16-59)" loading="lazy" decoding="async" />

### 2.15 Summary annotation

Summarize information about each block after splitting.

```r
# bar plot
ha = HeatmapAnnotation(summary = anno_summary(height = unit(4, "cm")))
v = sample(letters[1:2], 50, replace = TRUE)
split = sample(letters[1:2], 50, replace = TRUE)

Heatmap(v, name = "mat1", col = c("a" = "red", "b" = "blue"),
        top_annotation = ha, width = unit(2, "cm"), row_split = split)

# box plot
ha = HeatmapAnnotation(summary = anno_summary(gp = gpar(fill = 2:3), 
                                              height = unit(4, "cm")))
v = rnorm(50)
Heatmap(v, name = "mat2", top_annotation = ha, width = unit(2, "cm"), 
        row_split = split)
```

<img src="/images/blog/complexheatmap-guide/16-60.png" width="673" height="937" alt="Summarize information about each block after splitting. (Figure 16-60)" loading="lazy" decoding="async" />

```r
m = matrix(rnorm(50*10), nrow = 50)
ht_list = Heatmap(m, name = "main_matrix")

ha = HeatmapAnnotation(summary = anno_summary(height = unit(3, "cm")))
v = sample(letters[1:2], 50, replace = TRUE)
ht_list = ht_list + Heatmap(v, name = "mat1", top_annotation = ha, width = unit(1, "cm"))

ha = HeatmapAnnotation(summary = anno_summary(gp = gpar(fill = 2:3), 
                                              height = unit(3, "cm")))
v = rnorm(50)
ht_list = ht_list + Heatmap(v, name = "mat2", top_annotation = ha, width = unit(1, "cm"))

split = sample(letters[1:2], 50, replace = TRUE)
lgd_boxplot = Legend(labels = c("group a", "group b"), title = "group",
                     legend_gp = gpar(fill = c("red", "blue")))
draw(ht_list, row_split = split, ht_gap = unit(5, "mm"), 
     heatmap_legend_list = list(lgd_boxplot))
```

<img src="/images/blog/complexheatmap-guide/16-61.png" width="800" height="800" alt="Summarize information about each block after splitting. (Figure 16-61)" loading="lazy" decoding="async" />

### 2.16 Zoom annotation

```r
set.seed(123)
m = matrix(rnorm(100*10), nrow = 100)
subgroup = sample(letters[1:3], 100, replace = TRUE, prob = c(1, 5, 10))
rg = range(m)
panel_fun = function(index, nm) {
  pushViewport(viewport(xscale = rg, yscale = c(0, 2)))
  grid.rect()
  grid.xaxis(gp = gpar(fontsize = 8))
  grid.boxplot(m[index, ], pos = 1, direction = "horizontal")
  popViewport()
}
anno = anno_zoom(align_to = subgroup, # which groups to plot
                 which = "row", 
                 panel_fun = panel_fun, # how to plot them
                 size = unit(2, "cm"), 
                 gap = unit(1, "cm"), 
                 width = unit(4, "cm"))
Heatmap(m, name = "mat", right_annotation = rowAnnotation(foo = anno), row_split = subgroup)
```

<img src="/images/blog/complexheatmap-guide/16-62.png" width="800" height="800" alt="2.16 Zoom annotation (Figure 16-62)" loading="lazy" decoding="async" />

### 2.17 Multiple annotations

```r
set.seed(123)
mat = matrix(rnorm(100), 10)

ha = HeatmapAnnotation(foo = 1:10, 
                       bar = cbind(1:10, 10:1),
                       pt = anno_points(1:10),
                       # show_legend = c(bar = FALSE),
                       show_legend = c(T,F), # whether to show the legend
                       show_annotation_name = c(T,T,F), # whether to show annotation names
                       border = c(F,T) ,# whether to show borders
                       gap = unit(c(2,4), "mm")
                       )
Heatmap(mat, name = "mat1", top_annotation = ha)

ha = HeatmapAnnotation(foo = 1:10, 
                       bar = cbind(1:10, 10:1),
                       pt = anno_points(1:10),
                       gp = gpar(col = "red") # color of lines or borders
)
Heatmap(mat, name = "mat2", top_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-63.png" width="1181" height="590" alt="2.17 Multiple annotations (Figure 16-63)" loading="lazy" decoding="async" />

### 2.18 Size of annotations

```r
ha = HeatmapAnnotation(foo = cbind(1:10, 10:1), 
                       bar = 1:10,
                       pt = anno_points(1:10))
Heatmap(mat, name = "mat1", top_annotation = ha)

# add length units directly to annotation_height
ha = HeatmapAnnotation(foo = cbind(1:10, 10:1), 
                       bar = 1:10,
                       pt = anno_points(1:10),
                       annotation_height = unit(1:3, "cm"))
Heatmap(mat, name = "mat2", top_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-64.png" width="1181" height="590" alt="2.18 Size of annotations (Figure 16-64)" loading="lazy" decoding="async" />

- `height`: determines the total height of the annotations
- `annotation_height`: determines the relative size of each annotation.

```r
# foo: 2cm, bar: 4cm, pt: 6cm
ha = HeatmapAnnotation(foo = cbind(1:10, 10:1), 
                       bar = 1:10,
                       pt = anno_points(1:10),
                       annotation_height = 1:3, height = unit(12, "cm"))
Heatmap(mat, name = "mat1", top_annotation = ha)

# foo: 1.5cm, bar: 1.5cm, pt: 3cm
ha = HeatmapAnnotation(foo = cbind(1:10, 10:1), 
                       bar = 1:10,
                       pt = anno_points(1:10),
                       annotation_height = unit(c(1, 1, 3), c("null", "null", "cm")), height = unit(6, "cm"))
Heatmap(mat, name = "mat2", top_annotation = ha)

# foo: 2cm, bar: 1cm, pt: 3cm
ha = HeatmapAnnotation(foo = cbind(1:10, 10:1), 
                       bar = 1:10,
                       pt = anno_points(1:10),
                       annotation_height = unit(c(2, 1, 3), c("cm", "null", "cm")), height = unit(6, "cm"))
Heatmap(mat, name = "mat3", top_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-65.png" width="1772" height="590" alt="- annotation_height: determines the relative size of each annotation. (Figure 16-65)" loading="lazy" decoding="async" />

### 2.19 Utility functions

This section introduces a few handy utility functions.

```r
ha = HeatmapAnnotation(foo = 1:10, 
                       bar = cbind(1:10, 10:1),
                       pt = anno_points(1:10))
length(ha) # number of annotations
nobs(ha) # number of rows
names(ha) # annotation names

names(ha) = c("FOO", "BAR", "PT") # rename annotations
names(ha)
```

The same applies to multiple annotations.

```r
ha1 = HeatmapAnnotation(foo = 1:10, 
                        bar = cbind(1:10, 10:1),
                        pt = anno_points(1:10))
ha2 = HeatmapAnnotation(FOO = runif(10), 
                        BAR = sample(c("a", "b"), 10, replace = TRUE),
                        PT = anno_points(rnorm(10)))
ha = c(ha1, ha2)
names(ha)
```

### 2.20 Implement new annotation functions

Custom annotations.

```r
x = 1:10
anno1 = AnnotationFunction(
  fun = function(index, k, n) {
    n = length(index)
    pushViewport(viewport(xscale = c(0.5, n + 0.5), yscale = c(0, 10)))
    grid.rect()
    grid.points(1:n, x[index], default.units = "native")
    if(k == 1) grid.yaxis()
    popViewport()
  },
  var_import = list(x = x),
  n = 10,
  subsetable = TRUE,
  height = unit(2, "cm")
)
anno1

m = rbind(1:10, 11:20)
Heatmap(m, top_annotation = HeatmapAnnotation(foo = anno1))
Heatmap(m, top_annotation = HeatmapAnnotation(foo = anno1), 
        column_split = rep(c("A", "B"), each = 5))
```

<img src="/images/blog/complexheatmap-guide/16-66.png" width="1181" height="591" alt="Custom annotations. (Figure 16-66)" loading="lazy" decoding="async" />

## 3 A List of Heatmaps

This section mainly explains how to combine multiple heatmaps. As before, let's start by building the matrices.

```r
set.seed(123)
mat1 = matrix(rnorm(80, 2), 8, 10)
mat1 = rbind(mat1, matrix(rnorm(40, -2), 4, 10))
rownames(mat1) = paste0("R", 1:12)
colnames(mat1) = paste0("C", 1:10)

mat2 = matrix(runif(60, max = 3, min = 1), 6, 10)
mat2 = rbind(mat2, matrix(runif(60, max = 2, min = 0), 6, 10))
rownames(mat2) = paste0("R", 1:12)
colnames(mat2) = paste0("C", 1:10)

le = sample(letters[1:3], 12, replace = TRUE)
names(le) = paste0("R", 1:12)

ind = sample(12, 12)
mat1 = mat1[ind, ]
mat2 = mat2[ind, ]
le = le[ind]
```

We built three objects above: mat1, mat2, and le. The simplest, most direct way to combine heatmaps is with `+`. Run the code below to get a feel for the different combinations; we'll cover the relevant parameters afterward.

```r
ht1 = Heatmap(mat1, name = "rnorm")
ht2 = Heatmap(mat2, name = "runif")
ht3 = Heatmap(le, name = "letters")

ht1 + ht2 + ht3
ht_list = ht1 + ht2 + ht3
ht1 + ht_list
ht_list + ht1
ht_list + ht_list
```

When we introduced single heatmaps, we mentioned the issue of plotting in a loop. Now that we understand combinations, we can first use a `list` to store the heatmaps.

```r
ht_list = NULL  ## Heatmap(...) + NULL gives you a HeatmapList object
for(s in sth) {
  ht_list = ht_list + Heatmap(...)
}
```

### 3.1 Titles

```r
col_rnorm = circlize::colorRamp2(c(-3, 0, 3), c("green", "white", "red"))
col_runif = circlize::colorRamp2(c(0, 3), c("white", "orange"))
col_letters = c("a" = "pink", "b" = "purple", "c" = "blue")

ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm,
              row_title = "Heatmap 1", column_title = "Heatmap 1")
ht2 = Heatmap(mat2, name = "runif", col = col_runif,
              row_title = "Heatmap 2", column_title = "Heatmap 2")
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3

draw(ht_list, 
     row_title = "Three heatmaps, row title", # row title
     row_title_gp = gpar(col = "red"), # row title parameters
     column_title = "Three heatmaps, column title", # column title
     column_title_gp = gpar(fontsize = 16)) # column title parameters
```

<img src="/images/blog/complexheatmap-guide/16-67.png" width="800" height="800" alt="3.1 Titles (Figure 16-67)" loading="lazy" decoding="async" />

### 3.2 Size of heatmaps

Pass a length value to the parameter.

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, width = unit(4, "cm"))
ht2 = Heatmap(mat2, name = "runif", col = col_runif, width = unit(6, "cm"))
ht3 = Heatmap(le, name = "letters", col = col_letters, width = unit(1, "cm"))
ht1 + ht2 + ht3
```

<img src="/images/blog/complexheatmap-guide/16-68.png" width="800" height="800" alt="Pass a length value to the parameter. (Figure 16-68)" loading="lazy" decoding="async" />

Or pass a proportion: simply use a plain number as shown below.

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, width = 6)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, width = 4)
ht3 = Heatmap(le, name = "letters", col = col_letters, width = 1)
ht1 + ht2 + ht3
```

<img src="/images/blog/complexheatmap-guide/16-69.png" width="800" height="800" alt="Or pass a proportion: simply use a plain number as shown below. (Figure 16-69)" loading="lazy" decoding="async" />

### 3.3 Gap between heatmaps

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, ht_gap = unit(3, "mm"))
draw(ht_list, ht_gap = unit(c(3, 10), "mm"))
```

<img src="/images/blog/complexheatmap-guide/16-70.png" width="800" height="800" alt="3.3 Gap between heatmaps (Figure 16-70)" loading="lazy" decoding="async" />

### 3.4 Automatic adjustment to the main heatmap

The row clustering and splitting for the heatmaps are all based on the main heatmap. By default, the first heatmap is the main heatmap.

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, row_km = 2)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht2 + ht1 + ht3 # ht2 is the main heatmap and row_km in ht1 is ignored
```

<img src="/images/blog/complexheatmap-guide/16-71.png" width="800" height="800" alt="The row clustering and splitting for the heatmaps are all based on the main heatmap. By default, the first heatmap is the main heatmap. (Figure 16-71)" loading="lazy" decoding="async" />

Here are some examples of the related parameters:

```r
ht_list = ht2 + ht1 + ht3
draw(ht_list, main_heatmap = "rnorm", # adjust the main heatmap
     row_dend_side = "right", # row dendrogram side
     row_sub_title_side = "left") # row subtitle side
```

<img src="/images/blog/complexheatmap-guide/16-72.png" width="800" height="800" alt="Here are some examples of the related parameters: (Figure 16-72)" loading="lazy" decoding="async" />

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, auto_adjust = FALSE)
draw(ht_list)
```

<img src="/images/blog/complexheatmap-guide/16-73.png" width="1181" height="590" alt="Here are some examples of the related parameters: (Figure 16-73)" loading="lazy" decoding="async" />

### 3.5 Control main heatmap in draw() function

In `draw()` function, following main heatmap settings control row orders of all heatmaps.
- `cluster_rows`
- `clustering_distance_rows`
- `clustering_method_rows`
- `row_dend_width`
- `show_row_dend`
- `row_dend_reorder`
- `row_dend_gp`
- `row_order`

Following settings control the row slices.
- `row_gap`
- `row_km`
- `row_km_repeats`
- `row_split`

Following settings control the heatmap height.
- `height`
- `heatmap_height`

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, row_km = 2, cluster_rows = FALSE)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, row_km = 1, 
     row_split = le, 
     cluster_rows = TRUE)
```

<img src="/images/blog/complexheatmap-guide/16-74.png" width="800" height="800" alt="- heatmap_height (Figure 16-74)" loading="lazy" decoding="async" />

### 3.6 Annotations as components are adjusted

A heatmap whose annotations are **not all** simple annotations will have its annotations aligned automatically. If an annotation's height has already been set, it cannot be aligned automatically.

```r
ha1 = HeatmapAnnotation(foo1 = 1:10, 
                        bar1 = anno_points(1:10), 
                        annotation_name_side = "left")
ha2 = HeatmapAnnotation(bar2 = anno_barplot(1:10))
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, top_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, top_annotation = ha2)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, ht_gap = unit(c(6, 2), "mm")) 
```

<img src="/images/blog/complexheatmap-guide/16-75.png" width="800" height="800" alt="A heatmap whose annotations are not all simple annotations will have its annotations aligned automatically. If an annotation&#x27;s height has already been set, it cannot be a… (Figure 16-75)" loading="lazy" decoding="async" />

If some heatmaps have annotations and others do not, their annotations cannot be aligned automatically.

```r
ha1 = HeatmapAnnotation(foo1 = 1:10, annotation_name_side = "left")
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, top_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht1 + ht2 + ht3
```

<img src="/images/blog/complexheatmap-guide/16-76.png" width="800" height="800" alt="If some heatmaps have annotations and others do not, their annotations cannot be aligned automatically. (Figure 16-76)" loading="lazy" decoding="async" />

The case below fails to auto-align because at least one heatmap consists entirely of simple annotations.

```r
ha1 = HeatmapAnnotation(foo1 = 1:10, annotation_name_side = "left")
ha2 = HeatmapAnnotation(bar2 = anno_barplot(1:10, height = unit(2, "cm")))
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, top_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, top_annotation = ha2)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, ht_gap = unit(c(6, 2), "mm"))

ha1 = HeatmapAnnotation(foo1 = 1:10, annotation_name_side = "left")
ha2 = HeatmapAnnotation(bar2 = cbind(b1 = 1:10, b2 = 11:20, b3 = 21:30))
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, top_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, top_annotation = ha2)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list)
```

<img src="/images/blog/complexheatmap-guide/16-77.png" width="1181" height="591" alt="The case below fails to auto-align because at least one heatmap consists entirely of simple annotations. (Figure 16-77)" loading="lazy" decoding="async" />

To keep the annotations aligned, use `HeatmapAnnotation` with `simple_anno_size_adjust = TRUE`.

```r
ha1 = HeatmapAnnotation(foo1 = 1:10, annotation_name_side = "left", simple_anno_size_adjust = TRUE)
ha2 = HeatmapAnnotation(bar2 = anno_barplot(1:10, height = unit(2, "cm")))
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, top_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, top_annotation = ha2)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list, ht_gap = unit(c(6, 2), "mm"))
```

<img src="/images/blog/complexheatmap-guide/16-78.png" width="800" height="800" alt="To keep the annotations aligned, use HeatmapAnnotation with simple_anno_size_adjust = TRUE. (Figure 16-78)" loading="lazy" decoding="async" />

The second heatmap has no bottom annotation, so the column names of the first heatmap are placed at the very bottom.

```r
ha1 = HeatmapAnnotation(foo1 = 1:10, bar1 = anno_points(1:10), annotation_name_side = "left")
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, bottom_annotation = ha1)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht3 = Heatmap(le, name = "letters", col = col_letters)
ht_list = ht1 + ht2 + ht3
draw(ht_list)
```

<img src="/images/blog/complexheatmap-guide/16-79.png" width="800" height="800" alt="The second heatmap has no bottom annotation, so the column names of the first heatmap are placed at the very bottom. (Figure 16-79)" loading="lazy" decoding="async" />

### 3.7 Concatenate with annotations

```r
# concatenate a heatmap and annotations
ha1 = rowAnnotation(foo = 1:12, bar = anno_barplot(1:12, width = unit(4, "cm")))
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, row_km = 2)
ht1 + ha1

# the code below is equivalent to the code above
Heatmap(mat1, name = "rnorm", col = col_rnorm, row_km = 2) + 
  rowAnnotation(foo = 1:12) +
  rowAnnotation(bar = anno_barplot(1:12, width = unit(4, "cm")))
```

<img src="/images/blog/complexheatmap-guide/16-80.png" width="1182" height="591" alt="3.7 Concatenate with annotations (Figure 16-80)" loading="lazy" decoding="async" />

```r
rowAnnotation(foo = 1:12) +
  Heatmap(mat1, name = "rnorm", col = col_rnorm, row_km = 2) + 
  rowAnnotation(bar = anno_barplot(1:12, width = unit(4, "cm"))) +
  Heatmap(mat2, name = "runif", col = col_runif)
```

<img src="/images/blog/complexheatmap-guide/16-81.png" width="800" height="800" alt="3.7 Concatenate with annotations (Figure 16-81)" loading="lazy" decoding="async" />

### 3.8 Concatenate only the annotations

```r
# a heatmap is not required
rowAnnotation(foo = 1:12) +
  rowAnnotation(bar = anno_barplot(1:12, width = unit(4, "cm")))

# if there is only one annotation, you must add NULL
rowAnnotation(bar = anno_barplot(1:12, width = unit(4, "cm"))) + NULL

# the same draw() functionality can be used
anno_list = rowAnnotation(foo = 1:12) +
  rowAnnotation(bar = anno_barplot(1:12, width = unit(4, "cm")))
draw(anno_list, row_split = rep(c("A", "B"), each = 6))

```

<img src="/images/blog/complexheatmap-guide/16-82.png" width="1578" height="938" alt="3.8 Concatenate only the annotations (Figure 16-82)" loading="lazy" decoding="async" />

### 3.9 Vertical concatenation

**Vertical** concatenation uses `%v%`; all other parameters are similar to horizontal concatenation. The code below speaks for itself.

```r
mat1t = t(mat1)
mat2t = t(mat2)
ht1 = Heatmap(mat1t, name = "rnorm", col = col_rnorm, row_title = "rnorm")
ht2 = Heatmap(mat2t, name = "runif", col = col_runif, row_title = "runif")
ht3 = Heatmap(rbind(letters = le), name = "letters", col = col_letters)
ht_list = ht1 %v% ht2 %v% ht3
draw(ht_list)
draw(ht_list, column_km = 2)

ha = HeatmapAnnotation(foo = anno_barplot(1:12, height = unit(2, "cm")))
ht_list = ht1 %v% ha %v% ht2 %v% ht3
draw(ht_list, column_km = 2)

ht1 = Heatmap(mat1t, name = "rnorm", col = col_rnorm, row_km = 2)
ht2 = Heatmap(mat2t, name = "runif", col = col_runif, row_km = 2)
ht3 = Heatmap(rbind(letters = le), name = "letters", col = col_letters)
ha = HeatmapAnnotation(foo = anno_barplot(1:12, height = unit(2, "cm")))
ht_list = ht1 %v% ha %v% ht2 %v% ht3
draw(ht_list, column_km = 2)

ht1 = Heatmap(mat1t, name = "rnorm", col = col_rnorm, row_km = 2,
              left_annotation = rowAnnotation(foo1 = 1:10, bar1 = anno_barplot(1:10)))
ha = HeatmapAnnotation(foo = anno_barplot(1:12, height = unit(2, "cm"), 
                                          axis_param = list(side = "right")))
ht2 = Heatmap(mat2t, name = "runif", col = col_runif, row_km = 2,
              left_annotation = rowAnnotation(foo2 = 1:10))
ht3 = Heatmap(rbind(letters = le), name = "letters", col = col_letters)
ht_list = ht1 %v% ha %v% ht2 %v% ht3
draw(ht_list, column_km = 2)
```

### 3.10 Subset the heatmap list

This is similar to the earlier example of subsetting a single heatmap.

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm, 
              left_annotation = rowAnnotation(foo1 = 1:12, bar1 = anno_points(1:12)))
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ha = rowAnnotation(foo2 = anno_barplot(1:12), bar2 = 12:1)
ht_list = ht1 + ht2 + ha
names(ht_list)
draw(ht_list)
ht_list[1:6, c("rnorm", "bar2")]
```

<img src="/images/blog/complexheatmap-guide/16-83.png" width="1181" height="591" alt="This is similar to the earlier example of subsetting a single heatmap. (Figure 16-83)" loading="lazy" decoding="async" />

### 3.11 Get orders and dendrograms

Getting the orders and dendrograms works the same way as for a single heatmap.

```r
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm)
ht2 = Heatmap(mat2, name = "runif", col = col_runif)
ht_list = ht1 + ht2
ht_list = draw(ht_list)
row_order(ht_list)
column_order(ht_list)

# the order is split into as many parts as there are slices
ht1 = Heatmap(mat1, name = "rnorm", col = col_rnorm)
ht2 = Heatmap(mat2, name = "runif", col = col_runif, column_km = 2)
ht_list = ht1 + ht2
ht_list = draw(ht_list, row_km = 2)
row_order(ht_list)
column_order(ht_list)

# get the order for only part of the heatmap list
column_order(ht_list, name = "runif")
```

### 3.12 Change parameters globally

```r
ht_opt
```

There are following parameters to control all heatmaps:
- `heatmap_row_names_gp`: set `row_names_gp` in all `Heatmap().`
- `heatmap_column_names_gp`: set `column_names_gp` in all `Heatmap()`.
- `heatmap_row_title_gp`: set `row_title_gp` in all `Heatmap()`.
- `heatmap_column_title_gp`: set `column_title_gp` in all `Heatmap()`.
- `heatmap_border`: set `border` in all `Heatmap()`.

Following parameters control the legends:
- `legend_title_gp`: set `title_gp` in all heatmap legends and annotation legends.
- `legend_title_position`: set `title_position` in all heatmap legends and annotation legends.
- `legend_labels_gp`: set `labels_gp` in all heatmap legends and annotation legends.
- `legend_grid_width`: set `grid_width` in all heatmap legends and annotation legends.
- `legend_grid_height`: set `grid_height` in all heatmap legends and annotation legends.
- `legend_border`: set `border` in all heatmap legends and annotation legends.

Following parameters control heatmap annotations:
- `annotation_border`: set `border` in all `HeatmapAnnotation()`.
- `anno_simple_size`: set size for the simple annotation.

Following parameters control the space between heatmap components:
- `DENDROGRAM_PADDING`: space bewteen dendrograms and heatmap body.
- `DIMNAME_PADDING`: space between row/column names and heatmap body.
- `TITLE_PADDING`: space between row/column titles and heatmap body.
- `COLUMN_ANNO_PADDING`: space between column annotations and heatmap body.
- `ROW_ANNO_PADDING`: space between row annotations and heatmap body.

Other parameters:
- `fast_hclust`: whether use `fastcluster::hclust()` to speed up clustering?
- `show_parent_dend_line`: when heatmap is split, whether to add a dashed line to mark parent dendrogram and children dendrograms?

```r
ht_opt(heatmap_column_names_gp = gpar(fontface = "italic"), 
       heatmap_column_title_gp = gpar(fontsize = 10),
       legend_border = "black",
       heatmap_border = TRUE,
       annotation_border = TRUE
)
ht1 = Heatmap(mat1, name = "ht1", column_title = "Heatmap 1",
              top_annotation = HeatmapAnnotation(foo = 1:10))
ht2 = Heatmap(mat2, name = "ht2", column_title = "Heatmap 2",
              top_annotation = HeatmapAnnotation(bar = 1:10))
ht1 + ht2
ht_opt(RESET = TRUE) # reset to the default settings
```

<img src="/images/blog/complexheatmap-guide/16-84.png" width="900" height="600" alt="- show_parent_dend_line: when heatmap is split, whether to add a dashed line to mark parent dendrogram and children dendrograms? (Figure 16-84)" loading="lazy" decoding="async" />

### 3.13 Adjust blank space caused by annotations

```r
m = matrix(rnorm(100), 10)
ht = Heatmap(m, name = "mat",
             top_annotation = HeatmapAnnotation(foo = anno_points(1:10)),
             show_row_dend = FALSE)
draw(ht, row_title = "fooooooooooo", adjust_annotation_extension = TRUE,  # default
     column_title = "adjust_annotation_extension = TRUE")
draw(ht, row_title = "fooooooooooo", adjust_annotation_extension = FALSE,
     column_title = "adjust_annotation_extension = FALSE")
```

<img src="/images/blog/complexheatmap-guide/16-85.png" width="1181" height="591" alt="3.13 Adjust blank space caused by annotations (Figure 16-85)" loading="lazy" decoding="async" />

### 3.14 Manually increase space around the plot

```r
m2 = m
rownames(m2) = paste0("R", 1:10)
rownames(m2)[1] = "a long long long long long row name"
ht = Heatmap(m2, name = "mat", row_names_side = "left", show_row_dend = FALSE)
draw(ht, padding = unit(c(2, 20, 2, 2), "mm")) ## see right heatmap in following
```

<img src="/images/blog/complexheatmap-guide/16-86.png" width="900" height="600" alt="3.14 Manually increase space around the plot (Figure 16-86)" loading="lazy" decoding="async" />

## 4 Legends

### 4.1 Continuous legends

```r
rm(list = ls())
library(ComplexHeatmap)

col_fun = circlize::colorRamp2(c(0, 0.5, 1), c("blue", "white", "red"))
lgd = Legend(col_fun = col_fun, title = "foo")
draw(lgd)
```

<img src="/images/blog/complexheatmap-guide/16-87.png" width="112" height="258" alt="4.1 Continuous legends (Figure 16-87)" loading="lazy" decoding="async" />

When you need to draw a legend on its own, you can use draw() to adjust its position.

```r
pushViewport(viewport(width = 0.9, height = 0.9))
grid.rect()  # border
draw(lgd, x = unit(1, "cm"), y = unit(1, "cm"), just = c("left", "bottom"))
draw(lgd, x = unit(0.5, "npc"), y = unit(0.5, "npc"))
draw(lgd, x = unit(1, "npc"), y = unit(1, "npc"), just = c("right", "top"))
popViewport()
```

<img src="/images/blog/complexheatmap-guide/16-88.png" width="600" height="600" alt="When you need to draw a legend on its own, you can use draw() to adjust its position. (Figure 16-88)" loading="lazy" decoding="async" />

```r
Heatmap(matrix(rnorm(100), 10), 
        heatmap_legend_param = list(
          title = "rnorm", # title
          title_position = "topleft", # title position (topleft, topcenter, leftcenter-rot and lefttop-rot are only for vertical legend and leftcenter, lefttop are only for horizontal legend.)
          legend_height = unit(6, "cm"), # height of the legend body
          grid_width = unit(1, "cm"), # width
          # legend_width = unit(1, "cm"), # width; applies to continuous horizontal legends
          labels_gp = gpar(col = "red", font = 3), # color and font face of labels
          border = "black", # border color
          at = c(-2, 0, 2),  # Break values of the legend
          labels = c("neg_two", "zero", "pos_two"),# Labels corresponding to break values
          labels_rot = 180),
        top_annotation = HeatmapAnnotation(
          foo = 1:10,
          annotation_legend_param = list(foo = list(title = "foo_top_anno"))))
```

<img src="/images/blog/complexheatmap-guide/16-89.png" width="800" height="600" alt="When you need to draw a legend on its own, you can use draw() to adjust its position. (Figure 16-89)" loading="lazy" decoding="async" />

```r
# mathematical expressions are supported
lgd = Legend(col_fun = col_fun, title = expression(hat(beta) == (X^t * X)^{-1} * X^t * y), 
             at = c(0, 0.25, 0.5, 0.75, 1), labels = expression(alpha, beta, gamma, delta, epsilon))
draw(lgd)

# horizontal legend (most parameters are the same as above)
lgd = Legend(col_fun = col_fun, title = "foo", at = c(0, 0.25, 0.5, 0.75, 1), 
             title_gap = unit(3, "cm"), # gap between the title and the body
             title_position = "topcenter",
             direction = "horizontal", # set to horizontal ("vertical", "horizontal")
             labels_rot = 45)
draw(lgd)
```

<img src="/images/blog/complexheatmap-guide/16-90.png" width="1092" height="351" alt="When you need to draw a legend on its own, you can use draw() to adjust its position. (Figure 16-90)" loading="lazy" decoding="async" />

### 4.2 Discrete legends

The parameters are similar to those for continuous legends; just look at the code below.

```r
lgd = Legend(at = 1:6, 
             direction = "vertical",
             title = "foo", 
             title_position = "topleft",
             labels = month.name[1:6],
             grid_height = unit(1, "cm"), # differs from legend_height above
             grid_width = unit(10, "mm"),
             border = "red",
             legend_gp = gpar(fill = 1:6),
             labels_gp = gpar(col = "red", fontsize = 14),
             title_gp = gpar(col = "black", 
                             fontsize = 14))
draw(lgd)
```

<img src="/images/blog/complexheatmap-guide/16-91.png" width="200" height="300" alt="The parameters are similar to those for continuous legends; just look at the code below. (Figure 16-91)" loading="lazy" decoding="async" />

If there are too many legend entries, you can use `ncol/nrow` to arrange them in groups.

```r
lgd = Legend(labels = month.name[1:10], legend_gp = gpar(fill = 1:10), title = "foo",  title_position = "topcenter", 
             gap = unit(1, "cm"), # set the gap size
             ncol = 3)
draw(lgd)
```

<img src="/images/blog/complexheatmap-guide/16-92.png" width="400" height="300" alt="If there are too many legend entries, you can use ncol/nrow to arrange them in groups. (Figure 16-92)" loading="lazy" decoding="async" />

By default, `ncol`/`nrow` fill legend entries by column; set `by_row = TRUE` to fill them by row.

```r
lgd = Legend(labels = month.name[1:10], legend_gp = gpar(fill = 1:10), title = "foo",  title_position = "topcenter", 
             ncol = 3,
             by_row = TRUE)
draw(lgd)

lgd = Legend(labels = month.name[1:10], legend_gp = gpar(fill = 1:10), title = "foo",  title_position = "topcenter", 
             nrow = 3,
             by_row = TRUE)
draw(lgd)
```

<img src="/images/blog/complexheatmap-guide/16-93.png" width="1105" height="186" alt="By default, ncol/nrow fill legend entries by column; set by_row = TRUE to fill them by row. (Figure 16-93)" loading="lazy" decoding="async" />

```r
# use a points legend
lgd = Legend(labels = month.name[1:6], title = "foo1", 
             type = "points", 
             pch = 1:6, # numbers indicate different shapes
             border = "black", legend_gp = gpar(col = 1:6), background = "white")
draw(lgd)

lgd = Legend(labels = month.name[1:6], title = "foo1", 
             type = "points", 
             pch = letters[1:6],# pass letters
             border = "black", legend_gp = gpar(col = 1:6), background = "white")
draw(lgd)

# use a lines legend
lgd = Legend(labels = month.name[1:6], title = "foo3", 
             type = "lines", 
             legend_gp = gpar(col = 1:6, 
                              lty = 1:6), # numbers indicate different line types
             grid_width = unit(1, "cm"),
             border = "white", background = "white")
draw(lgd)

# use a boxplot legend
lgd = Legend(labels = month.name[1:6], title = "foo4", type = "boxplot",
             legend_gp = gpar(fill = 1:6))
draw(lgd)

```

<img src="/images/blog/complexheatmap-guide/16-94.png" width="788" height="267" alt="By default, ncol/nrow fill legend entries by column; set by_row = TRUE to fill them by row. (Figure 16-94)" loading="lazy" decoding="async" />

### 4.3 A list of legends

```r
lgd1 = Legend(at = 1:6, legend_gp = gpar(fill = 1:6), title = "legend1")
lgd2 = Legend(col_fun = col_fun, title = "legend2", at = c(0, 0.25, 0.5, 0.75, 1))
lgd3 = Legend(labels = month.name[1:3], legend_gp = gpar(fill = 7:9), title = "legend3")

# the following two forms have the same effect
pd = packLegend(lgd1, lgd2, lgd3)
pd = packLegend(list = list(lgd1, lgd2, lgd3))
draw(pd)

pd = packLegend(lgd1, lgd3, lgd2, lgd3, lgd2, lgd1, 
                direction = "vertical", # "vertical", "horizontal"
                max_height = unit(10, "cm"), # maximum height of the entire legend
                column_gap = unit(1, "cm")) # column gap
draw(pd)
```

<img src="/images/blog/complexheatmap-guide/16-95.png" width="845" height="531" alt="4.3 A list of legends (Figure 16-95)" loading="lazy" decoding="async" />

```r
lgd1 = Legend(at = 1:6, legend_gp = gpar(fill = 1:6), title = "legend1",
              nr = 1)
lgd2 = Legend(col_fun = col_fun, title = "legend2", at = c(0, 0.25, 0.5, 0.75, 1),
              direction = "horizontal")

pd = packLegend(lgd1, lgd2, lgd3, lgd1, lgd2, lgd3, 
                direction = "horizontal", column_gap = unit(5, "mm"), 
                max_width = unit(10, "cm"), # maximum width of the entire legend
                row_gap = unit(1, "cm")) # row gap
draw(pd)
```

<img src="/images/blog/complexheatmap-guide/16-96.png" width="500" height="400" alt="4.3 A list of legends (Figure 16-96)" loading="lazy" decoding="async" />

### 4.4 Heatmap and annotation legends

```r
# heatmap legend (heatmap_legend_param); the parameters are basically the same as above.
m = matrix(rnorm(100), 10)
Heatmap(m, name = "mat1", 
        heatmap_legend_param = list(
          at = c(-2, 0, 2),
          labels = c("low", "zero", "high"),
          title = "Some values",
          legend_height = unit(4, "cm"),
          title_position = "lefttop-rot"
        ))

# annotation legend (annotation_legend_param); the parameters are basically the same as above
ha = HeatmapAnnotation(foo = runif(10), 
                       bar = sample(c("f", "m"), 10, replace = TRUE),
                       annotation_legend_param = list(
                         foo = list(
                           title = "Fooooooh",
                           at = c(0, 0.5, 1),
                           labels = c("zero", "median", "one")
                         ),
                         bar = list(
                           title = "Baaaaaaar",
                           at = c("f", "m"),
                           labels = c("Female", "Male")
                         )
                       ))
Heatmap(m, name = "mat2", top_annotation = ha)
```

<img src="/images/blog/complexheatmap-guide/16-97.png" width="1209" height="492" alt="4.4 Heatmap and annotation legends (Figure 16-97)" loading="lazy" decoding="async" />

Below are plenty of examples to try.

```r
ha1 = HeatmapAnnotation(foo1 = runif(10), bar1 = sample(c("f", "m"), 10, replace = TRUE))
ha2 = HeatmapAnnotation(foo2 = runif(10), bar2 = sample(c("f", "m"), 10, replace = TRUE))
Heatmap(m, name = "mat1", top_annotation = ha1) +
  rowAnnotation(sth = runif(10)) +
  Heatmap(m, name = "mat2", top_annotation = ha2)
```

<img src="/images/blog/complexheatmap-guide/16-98.png" width="800" height="600" alt="Below are plenty of examples to try. (Figure 16-98)" loading="lazy" decoding="async" />

```r
ha1 = HeatmapAnnotation(foo1 = runif(10), bar1 = sample(c("f", "m"), 10, replace = TRUE), 
                        annotation_name_side = "left")
ha2 = HeatmapAnnotation(foo2 = runif(10), bar2 = sample(c("f", "m"), 10, replace = TRUE))
Heatmap(m, name = "mat1", top_annotation = ha1) %v%
  Heatmap(m, name = "mat2", top_annotation = ha2, 
          right_annotation = rowAnnotation(sth = 1:10))
```

<img src="/images/blog/complexheatmap-guide/16-99.png" width="800" height="600" alt="Below are plenty of examples to try. (Figure 16-99)" loading="lazy" decoding="async" />

```r
ha = HeatmapAnnotation(foo = runif(10), 
                       bar = sample(c("f", "m"), 10, replace = TRUE),
                       show_legend = c(TRUE, FALSE), # it can also be show_legend = c(bar = FALSE)
                       annotation_name_side = "left")
Heatmap(m, name = "mat1", top_annotation = ha) +
  Heatmap(m, name = "mat2", show_heatmap_legend = FALSE)
```

<img src="/images/blog/complexheatmap-guide/16-100.png" width="800" height="600" alt="Below are plenty of examples to try. (Figure 16-100)" loading="lazy" decoding="async" />

```r
ha1 = HeatmapAnnotation(foo1 = runif(10), 
                        bar1 = sample(c("f", "m"), 10, replace = TRUE))
ha2 = rowAnnotation(foo2 = runif(10), 
                    bar2 = sample(letters[1:3], 10, replace = TRUE))
ha3 = rowAnnotation(foo3 = runif(10), 
                    bar3 = sample(month.name[1:3], 10, replace = TRUE))
ht_list = Heatmap(m, name = "mat1", top_annotation = ha1) + 
  Heatmap(m, name = "mat2", left_annotation = ha2) + 
  ha3
draw(ht_list, merge_legend = TRUE)
```

<img src="/images/blog/complexheatmap-guide/16-101.png" width="800" height="600" alt="Below are plenty of examples to try. (Figure 16-101)" loading="lazy" decoding="async" />

```r
Heatmap(m, name = "mat", heatmap_legend_param = list(color_bar = "discrete"),
        top_annotation = HeatmapAnnotation(foo = 1:10,
                                           annotation_legend_param = list(
                                             foo = list(color_bar = "discrete"))))
```

<img src="/images/blog/complexheatmap-guide/16-102.png" width="800" height="600" alt="Below are plenty of examples to try. (Figure 16-102)" loading="lazy" decoding="async" />

### 4.5 Add customized legends

```r
ha1 = HeatmapAnnotation(pt = anno_points(1:10, gp = gpar(col = rep(2:3, each = 5)), 
                                         height = unit(2, "cm")), 
                        show_annotation_name = FALSE) # hide annotation names
ha2 = HeatmapAnnotation(ln = anno_lines(cbind(1:10, 10:1), gp = gpar(col = 4:5, lty = 1:2),
                                        height = unit(2, "cm")), 
                        show_annotation_name = FALSE)
m = matrix(rnorm(100), 10)
# annotations, heatmaps, and their legends
ht_list = 
  Heatmap(m, name = "mat1", top_annotation = ha1) + 
  Heatmap(m, name = "mat2", top_annotation = ha2) +
  Heatmap(m[, 1], name = "mat3", 
          top_annotation = HeatmapAnnotation(
            summary = anno_summary(gp = gpar(fill = 2:3))
          ), width = unit(1, "cm"))
# add legends for the annotations
lgd_list = list(
  Legend(labels = c("red", "green"), title = "pt", type = "points", pch = 16, 
         legend_gp = gpar(col = 2:3)),
  Legend(labels = c("darkblue", "lightblue"), title = "ln", type = "lines", 
         legend_gp = gpar(col = 4:5, lty = 1:2)),
  Legend(labels = c("group1", "group2"), title = "km", type = "boxplot",
         legend_gp = gpar(fill = 2:3))
)
draw(ht_list, ht_gap = unit(7, "mm"), row_km = 2, annotation_legend_list = lgd_list)
```

<img src="/images/blog/complexheatmap-guide/16-103.png" width="800" height="700" alt="4.5 Add customized legends (Figure 16-103)" loading="lazy" decoding="async" />

### 4.6 The side of legends

```r
ha1 = HeatmapAnnotation(foo1 = runif(10), bar1 = sample(c("f", "m"), 10, replace = TRUE),
                        annotation_legend_param = list(
                          foo1 = list(direction = "horizontal"),
                          bar1 = list(nrow = 1)))
ha2 = HeatmapAnnotation(foo2 = runif(10), bar2 = sample(c("f", "m"), 10, replace = TRUE),
                        annotation_legend_param = list(
                          foo2 = list(direction = "horizontal"),
                          bar2 = list(nrow = 1)))
ht_list = Heatmap(m, name = "mat1", top_annotation = ha1, 
                  heatmap_legend_param = list(direction = "horizontal")) +
  rowAnnotation(sth = runif(10), 
                annotation_legend_param = list(sth = list(direction = "horizontal"))) +
  Heatmap(m, name = "mat2", top_annotation = ha2,
          heatmap_legend_param = list(direction = "horizontal"))
draw(ht_list, 
     merge_legend = T, 
     heatmap_legend_side = "bottom", 
     annotation_legend_side = "bottom")
```

<img src="/images/blog/complexheatmap-guide/16-104.png" width="800" height="700" alt="4.6 The side of legends (Figure 16-104)" loading="lazy" decoding="async" />

## 5 Heatmap Decoration

As the name suggests, this section is about decorating and enhancing heatmaps. The red boxes in the figure below mark the areas you can work with.

<img src="/images/blog/complexheatmap-guide/16-105.png" width="960" height="672" alt="As the name suggests, this section is about decorating and enhancing heatmaps. The red boxes in the figure below mark the areas you can work with. (Figure 16-105)" loading="lazy" decoding="async" />

```r
set.seed(123)
mat = matrix(rnorm(80, 2), 8, 10)
mat = rbind(mat, matrix(rnorm(40, -2), 4, 10))
rownames(mat) = paste0("R", 1:12)
colnames(mat) = paste0("C", 1:10)

ha_column1 = HeatmapAnnotation(points = anno_points(rnorm(10)), 
                               annotation_name_side = "left")
ht1 = Heatmap(mat, name = "ht1", km = 2, column_title = "Heatmap 1", 
              top_annotation = ha_column1, row_names_side = "left")

ha_column2 = HeatmapAnnotation(type = c(rep("a", 5), rep("b", 5)),
                               col = list(type = c("a" = "red", "b" = "blue")))
ht2 = Heatmap(mat, name = "ht2", row_title = "Heatmap 2", column_title = "Heatmap 2",
              bottom_annotation = ha_column2, column_km = 2)

ht_list = ht1 + ht2 + 
  rowAnnotation(bar = anno_barplot(rowMeans(mat), width = unit(2, "cm")))
draw(ht_list, row_title = "Heatmap list", column_title = "Heatmap list")
```

<img src="/images/blog/complexheatmap-guide/16-106.png" width="800" height="700" alt="As the name suggests, this section is about decorating and enhancing heatmaps. The red boxes in the figure below mark the areas you can work with. (Figure 16-106)" loading="lazy" decoding="async" />

### 5.1 Decoration functions

There are following decoration functions.
- `decorate_heatmap_body()`
- `decorate_annotation()`
- `decorate_dend()`
- `decorate_title()`
- `decorate_dimnames()`
- `decorate_row_names()`, identical to decorate_dimnames(..., which = "row").
- `decorate_column_names()`, identical to decorate_dimnames(..., which = "column").
- `decorate_row_dend()`, identical to decorate_dend(..., which = "row").
- `decorate_column_dend()`, identical to decorate_dend(..., which = "column").
- `decorate_row_title()`, identical to decorate_title(..., which = "row").
- `decorate_column_title()`, identical to decorate_title(..., which = "column").

Run the following code in order to see what each function does.

```r
ht_list = draw(ht_list, row_title = "Heatmap list", column_title = "Heatmap list", 
               heatmap_legend_side = "right", annotation_legend_side = "left")

decorate_heatmap_body("ht1", {
  grid.text("outlier", 1.5/10, 2.5/4, default.units = "npc")
  grid.lines(c(0.5, 0.5), c(0, 1), gp = gpar(lty = 2, lwd = 2))
}, slice = 2)

decorate_column_dend("ht1", {
  tree = column_dend(ht_list)$ht1[[1]]
  ind = cutree(as.hclust(tree), k = 2)[order.dendrogram(tree)]
  
  first_index = function(l) which(l)[1]
  last_index = function(l) { x = which(l); x[length(x)] }
  x1 = c(first_index(ind == 1), first_index(ind == 2)) - 1
  x2 = c(last_index(ind == 1), last_index(ind == 2))
  grid.rect(x = x1/length(ind), width = (x2 - x1)/length(ind), just = "left",
            default.units = "npc", gp = gpar(fill = c("#FF000040", "#00FF0040"), col = NA))
})

decorate_row_names("ht1", {
  grid.rect(gp = gpar(fill = "#FF000040"))
}, slice = 2)

decorate_row_title("ht1", {
  grid.rect(gp = gpar(fill = "#00FF0040"))
}, slice = 1)

decorate_annotation("points", {
  grid.lines(c(0, 1), unit(c(0, 0), "native"), gp = gpar(col = "red"))
})
```

<img src="/images/blog/complexheatmap-guide/16-107.png" width="899" height="700" alt="Run the following code in order to see what each function does. (Figure 16-107)" loading="lazy" decoding="async" />

### 5.2 Examples

Barplot for single-column heatmap.

```r
# DMRs
bed = generateRandomBed(nr = 1000)
# fractions
frac = c(runif(400, min = 0.4, max = 1), runif(nrow(bed) - 400, min = 0.2, max = 0.6))
col_fun = circlize::colorRamp2(c(0, 1), c("white", "orange"))
# two groups
split = c(rep("group1", 400), rep("group2", nrow(bed) - 400))
# draw the fraction heatmap with an empty annotation
ht = Heatmap(frac, name = "fraction", col = col_fun, width = unit(2, "cm"),
             top_annotation = HeatmapAnnotation(barplot = anno_empty(height = unit(4, "cm"))))
ht = draw(ht, row_split = split)
# get the row indices in the two row-groups
ro = row_order(ht)
w = bed[, 3] - bed[, 2]
# the mean weighted fraction in the two groups
p = sapply(ro, function(index) {
  sum(w[index]*frac[index])/sum(w[index])
})
# add two bars of `p`
decorate_annotation("barplot", {
  pushViewport(viewport(xscale = c(0.5, 2.5), yscale = c(0, max(p)*1.1)))
  grid.rect(x = 1:2, y = 0, width = 0.8, height = p, just = "bottom",
            gp = gpar(fill = "orange"), default.units = "native")
  grid.yaxis()
  grid.text("mean fraction", x = unit(-1.5, "cm"),rot = 90, just = "bottom")
  popViewport()
})
```

<img src="/images/blog/complexheatmap-guide/16-108.png" width="400" height="600" alt="Barplot for single-column heatmap. (Figure 16-108)" loading="lazy" decoding="async" />

Add titles for row annotations.

```r
ht_list = Heatmap(matrix(rnorm(100), 10), name = "mat", show_column_dend = FALSE) +
  rowAnnotation(foo = anno_barplot(1:10, width = unit(4, "cm"))) +
  rowAnnotation(bar = anno_boxplot(matrix(rnorm(100), 10)), width = unit(4, "cm"))
draw(ht_list, padding = unit(c(2, 2, 10, 2), "mm")) # add space for titles
decorate_annotation("foo", { 
  grid.text("title for barplot", y = unit(1, "npc") + unit(2, "mm"), just = "bottom") 
})
decorate_annotation("bar", { 
  grid.text("title for boxplot", y = unit(1, "npc") + unit(2, "mm"), just = "bottom") 
})
decorate_heatmap_body("mat", {
  grid.text("title for the heatmap", y = unit(1, "npc") + unit(2, "mm"), just = "bottom")
})
```

<img src="/images/blog/complexheatmap-guide/16-109.png" width="800" height="600" alt="Add titles for row annotations. (Figure 16-109)" loading="lazy" decoding="async" />

## 6 UpSet plot

### 6.1 Input data

Prepare data in the format shown below.

```r
rm(list = ls())
lt = list(set1 = c("a", "b", "c"),
          set2 = c("b", "c", "d", "e"))
list_to_matrix(lt)
```

### 6.2 Mode

There are three modes; the differences among them are shown in the figure below.
- distinct mode
- intersect mode
- union mode

<img src="/images/blog/complexheatmap-guide/16-110.png" width="460" height="614" alt="- union mode (Figure 16-110)" loading="lazy" decoding="async" />

### 6.3 Make the combination matrix

Data preparation

```r
set.seed(123)
lt = list(a = sample(letters, 5),
          b = sample(letters, 10),
          c = sample(letters, 15))
```

`make_comb_mat` creates the combination matrix

```r
m1 = make_comb_mat(lt)
m2 = make_comb_mat(a = lt$a, b = lt$b, c = lt$c)
m3 = make_comb_mat(list_to_matrix(lt))
```

Choose different modes to see the differences among the three.

```r
m1 = make_comb_mat(lt) # the default mode is `distinct`
m2 = make_comb_mat(lt, mode = "intersect")
m3 = make_comb_mat(lt, mode = "union")
```

You can also filter the data using different criteria.

```r
m1 = make_comb_mat(lt, min_set_size = 7) # remove sets with fewer than 7 elements
m2 = make_comb_mat(lt, top_n_sets = 2) # keep the 2 largest sets
m3 = make_comb_mat(lt, universal_set = letters[1:10]) # keep only elements among the first 10 letters in all sets
m4 = make_comb_mat(lt, complement_size = 5) # size of the complement of all sets
```

### 6.4 Utility functions

Here's a quick tour of the utility functions: you only need to know that they exist; their uses will be illustrated later.

```r
m = make_comb_mat(lt)
set_name(m) # set names
comb_name(m) # combination names
set_size(m)
comb_size(m)
comb_degree(m) # number of sets in each combination
extract_comb(m, "101") # extract elements from a specified combination
```

Here is a genomic example to explain what `extract_comb` does. When the dataset is large, you can use these functions for the extraction, inspection, and other operations you need.

```r
library(circlize)
library(GenomicRanges)
lt2 = lapply(1:4, function(i) generateRandomBed())
lt2 = lapply(lt2, function(df) GRanges(seqnames = df[, 1], 
                                       ranges = IRanges(df[, 2], df[, 3])))
names(lt2) = letters[1:4]
m = make_comb_mat(lt2)
set_size(m)
comb_size(m)
extract_comb(m, "1010")
```

### 6.5 Make the plot

```r
m = make_comb_mat(lt)
UpSet(m) # default

# parameter settings
UpSet(m, 
      pt_size = unit(5, "mm"), # point size
      set_order = c("a", "b", "c"),  # set order
      comb_order = order(comb_size(m)), # combination order
      comb_col = c("red", "blue", "black")[comb_degree(m)], # combination color
      bg_pt_col = "green", # color of points not in the combination
      bg_col = c("#F0F0FF", "#FFF0F0")) # one or two background colors
```

<img src="/images/blog/complexheatmap-guide/16-111.png" width="1418" height="709" alt="6.5 Make the plot (Figure 16-111)" loading="lazy" decoding="async" />

The code below is all about processing the data from earlier; it will help you better understand what those utility functions do. Combine them as needed.

```r
UpSet(t(m)) # transposed plot
UpSet(m[comb_size(m) >= 4])
UpSet(m[comb_degree(m) == 2])
m1 = make_comb_mat(lt) # the default mode is `distinct`
m2 = make_comb_mat(lt, mode = "intersect")
m3 = make_comb_mat(lt, mode = "union")
UpSet(m1)
UpSet(m2)
UpSet(m3)
```

Use `upset_top_annotation` to modify the top annotation, and `upset_right_annotation` to modify the right annotation.

```r
UpSet(m, comb_order = order(comb_degree(m)), 
      top_annotation =  
        upset_top_annotation(m, # modify the top annotation
                             gp = gpar(col = comb_degree(m), # color borders by comb_degree
                                       fill = "gray"), # fill color
                             axis_param = list(side = "right", # axis position ('left', 'right', 'top' and 'bottom')
                                               at = c(0, 5, 10, 15), # ticks
                                               labels = c("zero", "five", "ten", "fifteen")), # tick labels
                             annotation_name_rot = 90, # annotation name angle (0, 90, 180, 270)
                             annotation_name_side = "right",
                             ylim = c(0, 15), # y-axis range
                             bar_width = 1), # bar width
      ) 
```

<img src="/images/blog/complexheatmap-guide/16-112.png" width="600" height="600" alt="Use upset_top_annotation to modify the top annotation, and upset_right_annotation to modify the right annotation. (Figure 16-112)" loading="lazy" decoding="async" />

Use `HeatmapAnnotation` to add extra annotations. The code below gets a bit wild, so take your time with it.

```r
UpSet(m, top_annotation = HeatmapAnnotation(
  degree = as.character(comb_degree(m)),
  "Intersection\nsize1" = anno_barplot(comb_size(m), 
                                      border = FALSE, 
                                      gp = gpar(fill = "black"), 
                                      height = unit(2, "cm")
  ), 
  annotation_name_side = "left", 
  annotation_name_rot = 0))

UpSet(m, right_annotation = rowAnnotation(
  "Set size2" = anno_barplot(set_size(m), 
                            border = FALSE, 
                            gp = gpar(fill = "black"), 
                            width = unit(2, "cm")
  ),
  group = c("group1", "group1", "group2")))

UpSet(m, left_annotation = rowAnnotation(
  "Set size3" = anno_barplot(set_size(m), 
                            border = FALSE, 
                            gp = gpar(fill = "black"), 
                            width = unit(2, "cm")
  )), right_annotation = NULL)

UpSet(m, left_annotation = rowAnnotation(
  "Set size4" = anno_barplot(set_size(m), 
                            axis_param = list(direction = "reverse"),
                            border = FALSE, 
                            gp = gpar(fill = "black"), 
                            width = unit(2, "cm")
  )), right_annotation = NULL,
  row_names_side = "right")
```

<img src="/images/blog/complexheatmap-guide/16-113.png" width="1181" height="1193" alt="Use HeatmapAnnotation to add extra annotations. The code below gets a bit wild, so take your time with it. (Figure 16-113)" loading="lazy" decoding="async" />

Of course, it can also be combined with heatmaps.

```r
ht = UpSet(m)
ht + Heatmap(1:3, name = "foo", width = unit(5, "mm")) + 
  rowAnnotation(bar = anno_points(1:3))

ht %v% Heatmap(rbind(1:7), name = "foo", row_names_side = "left", 
               height = unit(5, "mm")) %v% 
  HeatmapAnnotation(bar = anno_points(1:7),
                    annotation_name_side = "left")
```

<img src="/images/blog/complexheatmap-guide/16-114.png" width="500" height="600" alt="Of course, it can also be combined with heatmaps. (Figure 16-114)" loading="lazy" decoding="async" />

```r
m1 = make_comb_mat(lt, mode = "distinct")
m2 = make_comb_mat(lt, mode = "intersect")
m3 = make_comb_mat(lt, mode = "union")
UpSet(m1, row_title = "distinct mode") %v%
  UpSet(m2, row_title = "intersect mode") %v%
  UpSet(m3, row_title = "union mode")

# use anno_lines to show all three datasets as in the plot above
ht = UpSet(m1, top_annotation = HeatmapAnnotation(size = anno_lines(
  cbind(comb_size(m1), comb_size(m2), comb_size(m3)),
  gp = gpar(col = 2:4), height = unit(3, "cm")
)))
# you need to manually construct a legend
draw(ht, annotation_legend_list = list(Legend(
  title = "mode",
  type = "lines",
  labels = c("distinct", "intersect", "union"),
  legend_gp = gpar(col = 2:4)
))
)
```

<img src="/images/blog/complexheatmap-guide/16-115.png" width="1611" height="938" alt="Of course, it can also be combined with heatmaps. (Figure 16-115)" loading="lazy" decoding="async" />

## 7 Density heatmap

```r
set.seed(123)
m = cbind(matrix(rnorm(10*100), ncol = 10),
          matrix(runif(10*100, min = -2, max = 2) + 0.5, ncol = 10))
colnames(m) = paste0("C", 1:ncol(m))
# default appearance
densityHeatmap(m)

# configuration parameters
densityHeatmap(m, 
               col = topo.colors(10), # color
               # column_order = sample(20, 20), # column reordering
               cluster_columns = TRUE, # column clustering
               clustering_distance_columns = "ks", # column distance method
               title = "Distribution as heatmap", # title
               ylim = c(-2, 2), # y-axis range
               ylab = "some values") # y-axis title
```

<img src="/images/blog/complexheatmap-guide/16-116.png" width="1563" height="782" alt="7 Density heatmap (Figure 16-116)" loading="lazy" decoding="async" />

```r
# add annotations
ha1 = HeatmapAnnotation(dist = c(rep("rnorm", 10), rep("runif", 10)))
ha2 = HeatmapAnnotation(foo = anno_points(rnorm(20)))
densityHeatmap(m, top_annotation = ha1, bottom_annotation = ha2)

# combine with a heatmap
densityHeatmap(m) %v%
  HeatmapAnnotation(foo = anno_barplot(1:20)) %v%
  Heatmap(matrix(rnorm(20*20), ncol = 20), name = "mat", height = unit(4, "cm"))
```

<img src="/images/blog/complexheatmap-guide/16-117.png" width="1418" height="767" alt="7 Density heatmap (Figure 16-117)" loading="lazy" decoding="async" />

## 8 More Examples

### 8.1 Add more information for gene expression matrix

```r
rm(list = ls())
library(ComplexHeatmap)
library(circlize)

expr = readRDS(system.file(package = "ComplexHeatmap", "extdata", "gene_expression.rds"))
mat = as.matrix(expr[, grep("cell", colnames(expr))])
base_mean = rowMeans(mat)
mat_scaled = t(apply(mat, 1, scale))

type = gsub("s\\d+_", "", colnames(mat))
ha = HeatmapAnnotation(type = type, annotation_name_side = "left")

ht_list = Heatmap(mat_scaled, name = "expression", row_km = 5, 
                  col = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red")),
                  top_annotation = ha, 
                  show_column_names = FALSE, row_title = NULL, show_row_dend = FALSE) +
  Heatmap(base_mean, name = "base mean", 
          top_annotation = HeatmapAnnotation(summary = anno_summary(gp = gpar(fill = 2:6), 
                                                                    height = unit(2, "cm"))),
          width = unit(15, "mm")) +
  rowAnnotation(length = anno_points(expr$length, pch = 16, size = unit(1, "mm"), 
                                     axis_param = list(at = c(0, 2e5, 4e5, 6e5), 
                                                       labels = c("0kb", "200kb", "400kb", "600kb")),
                                     width = unit(2, "cm"))) +
  Heatmap(expr$type, name = "gene type", 
          top_annotation = HeatmapAnnotation(summary = anno_summary(height = unit(2, "cm"))),
          width = unit(15, "mm"))

ht_list = rowAnnotation(block = anno_block(gp = gpar(fill = 2:6, col = NA)), 
                        width = unit(2, "mm")) + ht_list

draw(ht_list, ht_gap = unit(5, "mm"))
```

<img src="/images/blog/complexheatmap-guide/16-118.png" width="1000" height="1000" alt="8.1 Add more information for gene expression matrix (Figure 16-118)" loading="lazy" decoding="async" />

### 8.2 The measles vaccine heatmap

```r
mat = readRDS(system.file("extdata", "measles.rds", package = "ComplexHeatmap"))
ha1 = HeatmapAnnotation(
  dist1 = anno_barplot(
    colSums(mat), 
    bar_width = 1, 
    gp = gpar(col = "white", fill = "#FFE200"), 
    border = FALSE,
    axis_param = list(at = c(0, 2e5, 4e5, 6e5, 8e5),
                      labels = c("0", "200k", "400k", "600k", "800k")),
    height = unit(2, "cm")
  ), show_annotation_name = FALSE)
ha2 = rowAnnotation(
  dist2 = anno_barplot(
    rowSums(mat), 
    bar_width = 1, 
    gp = gpar(col = "white", fill = "#FFE200"), 
    border = FALSE,
    axis_param = list(at = c(0, 5e5, 1e6, 1.5e6),
                      labels = c("0", "500k", "1m", "1.5m")),
    width = unit(2, "cm")
  ), show_annotation_name = FALSE)
year_text = as.numeric(colnames(mat))
year_text[year_text %% 10 != 0] = ""
ha_column = HeatmapAnnotation(
  year = anno_text(year_text, rot = 0, location = unit(1, "npc"), just = "top")
)
col_fun = circlize::colorRamp2(c(0, 800, 1000, 127000), c("white", "cornflowerblue", "yellow", "red"))
ht_list = Heatmap(mat, name = "cases", col = col_fun,
                  cluster_columns = FALSE, show_row_dend = FALSE, rect_gp = gpar(col= "white"), 
                  show_column_names = FALSE,
                  row_names_side = "left", row_names_gp = gpar(fontsize = 8),
                  column_title = 'Measles cases in US states 1930-2001\nVaccine introduced 1961',
                  top_annotation = ha1, bottom_annotation = ha_column,
                  heatmap_legend_param = list(at = c(0, 5e4, 1e5, 1.5e5), 
                                              labels = c("0", "50k", "100k", "150k"))) + ha2
draw(ht_list, ht_gap = unit(3, "mm"))
decorate_heatmap_body("cases", {
  i = which(colnames(mat) == "1961")
  x = i/ncol(mat)
  grid.lines(c(x, x), c(0, 1), gp = gpar(lwd = 2, lty = 2))
  grid.text("Vaccine introduced", x, unit(1, "npc") + unit(5, "mm"))
})
```

<img src="/images/blog/complexheatmap-guide/16-119.png" width="1100" height="1100" alt="8.2 The measles vaccine heatmap (Figure 16-119)" loading="lazy" decoding="async" />

### 8.3 Visualize Cell Heterogeneity from Single Cell RNASeq

```r
rm(list = ls())
library(ComplexHeatmap)

expr = read.table("mouse_scRNAseq_corrected.txt", sep = "\t", header = TRUE,row.names = 1)
expr = t(expr)

expr = expr[apply(expr, 1, function(x) sum(x > 0)/length(x) > 0.5), , drop = FALSE]

get_correlated_variable_genes = function(mat, n = nrow(mat), cor_cutoff = 0, n_cutoff = 0) {
  ind = order(apply(mat, 1, function(x) {
    q = quantile(x, c(0.1, 0.9))
    x = x[x < q[1] & x > q[2]]
    var(x)/mean(x)
  }), decreasing = TRUE)[1:n]
  mat2 = mat[ind, , drop = FALSE]
  dt = cor(t(mat2), method = "spearman")
  diag(dt) = 0
  dt[abs(dt) < cor_cutoff] = 0
  dt[dt < 0] = -1
  dt[dt > 0] = 1
  
  i = colSums(abs(dt)) > n_cutoff
  
  mat3 = mat2[i, ,drop = FALSE]
  return(mat3)
}

mat = get_correlated_variable_genes(expr, cor_cutoff = 0.5, n_cutoff = 20)
mat2 = t(apply(mat, 1, function(x) {
  q10 = quantile(x, 0.1)
  q90 = quantile(x, 0.9)
  x[x < q10] = q10
  x[x > q90] = q90
  scale(x)
}))
colnames(mat2) = colnames(mat)

cc = readRDS("mouse_cell_cycle_gene.rds")
ccl = rownames(mat) %in% cc
cc_gene = rownames(mat)[ccl]

rp = readRDS("mouse_ribonucleoprotein.rds")
rpl = rownames(mat) %in% rp

base_mean = rowMeans(mat)

library(GetoptLong)
ht_list = Heatmap(mat2, col = circlize::colorRamp2(c(-1.5, 0, 1.5), c("blue", "white", "red")), 
                  name = "scaled_expr", column_title = qq("relative expression for @{nrow(mat)} genes"),
                  show_column_names = FALSE, width = unit(8, "cm"),
                  heatmap_legend_param = list(title = "Scaled expr")) +
  Heatmap(base_mean, name = "base_expr", width = unit(5, "mm"),
          heatmap_legend_param = list(title = "Base expr")) +
  Heatmap(rpl + 0, name = "ribonucleoprotein", col = c("0" = "white", "1" = "purple"), 
          show_heatmap_legend = FALSE, width = unit(5, "mm")) +
  Heatmap(ccl + 0, name = "cell_cycle", col = c("0" = "white", "1" = "red"), 
          show_heatmap_legend = FALSE, width = unit(5, "mm")) +
  rowAnnotation(link = anno_mark(at = which(ccl & base_mean > quantile(base_mean, 0.25)), 
                                 labels = rownames(mat)[ccl & base_mean > quantile(base_mean, 0.25)], 
                                 labels_gp = gpar(fontsize = 10), padding = unit(1, "mm"))) +
  Heatmap(cor(t(mat2)), name = "cor", 
          col = circlize::colorRamp2(c(-1, 0, 1), c("green", "white", "red")), 
          show_row_names = FALSE, show_column_names = FALSE, row_dend_side = "right", 
          show_column_dend = FALSE, column_title = "pairwise correlation between genes",
          heatmap_legend_param = list(title = "Correlation"))
ht_list = draw(ht_list, main_heatmap = "cor")
decorate_column_dend("scaled_expr", {
  tree = column_dend(ht_list)$scaled_expr
  ind = cutree(as.hclust(tree), k = 2)[order.dendrogram(tree)]
  
  first_index = function(l) which(l)[1]
  last_index = function(l) { x = which(l); x[length(x)] }
  x1 = c(first_index(ind == 1), first_index(ind == 2)) - 1
  x2 = c(last_index(ind == 1), last_index(ind == 2))
  grid.rect(x = x1/length(ind), width = (x2 - x1)/length(ind), just = "left",
            default.units = "npc", gp = gpar(fill = c("#FF000040", "#00FF0040"), col = NA))
})
```

<img src="/images/blog/complexheatmap-guide/16-120.png" width="1400" height="1400" alt="8.3 Visualize Cell Heterogeneity from Single Cell RNASeq (Figure 16-120)" loading="lazy" decoding="async" />

### 8.4 Correlations between methylation, expression and other genomic features

```r
rm(list = ls())
library(ComplexHeatmap)

res_list = readRDS("meth.rds")
type = res_list$type
mat_meth = res_list$mat_meth
mat_expr = res_list$mat_expr
direction = res_list$direction
cor_pvalue = res_list$cor_pvalue
gene_type = res_list$gene_type
anno_gene = res_list$anno_gene
dist = res_list$dist
anno_enhancer = res_list$anno_enhancer

column_tree = hclust(dist(t(mat_meth)))
column_order = column_tree$order

library(RColorBrewer)
meth_col_fun = circlize::colorRamp2(c(0, 0.5, 1), c("blue", "white", "red"))
direction_col = c("hyper" = "red", "hypo" = "blue")
expr_col_fun = circlize::colorRamp2(c(-2, 0, 2), c("green", "white", "red"))
pvalue_col_fun = circlize::colorRamp2(c(0, 2, 4), c("white", "white", "red"))
gene_type_col = structure(brewer.pal(length(unique(gene_type)), "Set3"), 
                          names = unique(gene_type))
anno_gene_col = structure(brewer.pal(length(unique(anno_gene)), "Set1"), 
                          names = unique(anno_gene))
dist_col_fun = circlize::colorRamp2(c(0, 10000), c("black", "white"))
enhancer_col_fun = circlize::colorRamp2(c(0, 1), c("white", "orange"))

ht_opt(
  legend_title_gp = gpar(fontsize = 8, fontface = "bold"), 
  legend_labels_gp = gpar(fontsize = 8), 
  heatmap_column_names_gp = gpar(fontsize = 8),
  heatmap_column_title_gp = gpar(fontsize = 10),
  heatmap_row_title_gp = gpar(fontsize = 8)
)

ha = HeatmapAnnotation(type = type, 
                       col = list(type = c("Tumor" = "pink", "Control" = "royalblue")),
                       annotation_name_side = "left")
ha2 = HeatmapAnnotation(type = type, 
                        col = list(type = c("Tumor" = "pink", "Control" = "royalblue")), 
                        show_legend = FALSE)

ht_list = Heatmap(mat_meth, name = "methylation", col = meth_col_fun,
                  column_order= column_order,
                  top_annotation = ha, column_title = "Methylation") +
  Heatmap(direction, name = "direction", col = direction_col) +
  Heatmap(mat_expr[, column_tree$order], name = "expression", 
          col = expr_col_fun, 
          column_order = column_order, 
          top_annotation = ha2, column_title = "Expression") +
  Heatmap(cor_pvalue, name = "-log10(cor_p)", col = pvalue_col_fun) +
  Heatmap(gene_type, name = "gene type", col = gene_type_col) +
  Heatmap(anno_gene, name = "anno_gene", col = anno_gene_col) +
  Heatmap(dist, name = "dist_tss", col = dist_col_fun) +
  Heatmap(anno_enhancer, name = "anno_enhancer", col = enhancer_col_fun, 
          cluster_columns = FALSE, column_title = "Enhancer")

draw(ht_list, row_km = 2, row_split = direction,
     column_title = "Comprehensive correspondence between methylation, expression and other genomic features", 
     column_title_gp = gpar(fontsize = 12, fontface = "bold"), 
     merge_legends = TRUE, heatmap_legend_side = "bottom")

ht_opt(RESET = TRUE)
```

<img src="/images/blog/complexheatmap-guide/16-121.png" width="1000" height="1000" alt="8.4 Correlations between methylation, expression and other genomic features (Figure 16-121)" loading="lazy" decoding="async" />

### 8.5 Add multiple boxplots for single row

```r
m1 = matrix(sort(rnorm(100)), 10, byrow = TRUE)
m2 = matrix(sort(rnorm(100), decreasing = TRUE), 10, byrow = TRUE)
nr = nrow(m1)

ht_list = Heatmap(m1, name = "m1") + Heatmap(m2, name = "m2")

rg = range(c(m1, m2))
rg[1] = rg[1] - (rg[2] - rg[1])* 0.02
rg[2] = rg[2] + (rg[2] - rg[1])* 0.02
anno_multiple_boxplot = function(index) {
  pushViewport(viewport(xscale = rg, yscale = c(0.5, nr + 0.5)))
  for(i in seq_along(index)) {
    grid.rect(y = nr-i+1, height = 1, default.units = "native")
    grid.boxplot(m1[ index[i], ], pos = nr-i+1 + 0.2, box_width = 0.3, 
                 gp = gpar(fill = "red"), direction = "horizontal")
    grid.boxplot(m2[ index[i], ], pos = nr-i+1 - 0.2, box_width = 0.3, 
                 gp = gpar(fill = "green"), direction = "horizontal")
  }
  grid.xaxis()
  popViewport()
}

ht_list = ht_list + rowAnnotation(boxplot = anno_multiple_boxplot, width = unit(4, "cm"), 
                                  show_annotation_name = FALSE)
lgd = Legend(labels = c("m1", "m2"), title = "boxplots",
             legend_gp = gpar(fill = c("red", "green")))
draw(ht_list, padding = unit(c(20, 2, 2, 2), "mm"), heatmap_legend_list = list(lgd))
```

<img src="/images/blog/complexheatmap-guide/16-122.png" width="900" height="700" alt="8.5 Add multiple boxplots for single row (Figure 16-122)" loading="lazy" decoding="async" />

----

**References:**
[1.ComplexHeatmap Complete Reference](https://jokergoo.github.io/ComplexHeatmap-reference/book/)
[2. R Packages: ComplexHeatmap (1): Introduction](https://www.jianshu.com/p/df5cb1ecfe59)
[3. R Packages: ComplexHeatmap (2): Creating a Simple Heatmap](https://www.jianshu.com/p/aaf93597f484)
[4. R Packages: ComplexHeatmap (3): Creating a List of Heatmaps](https://www.jianshu.com/p/c9643a52d75c)
[5. R Packages: ComplexHeatmap (4): Heatmap Annotations](https://www.jianshu.com/p/8ed637722b0b)
[6. R Packages: ComplexHeatmap (5): Heatmaps and Annotation Legends](https://www.jianshu.com/p/42adf881e587) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[7. Drawing Heatmaps with the ComplexHeatmap Package](https://www.jianshu.com/p/d8b8f7acf47c)
[8. ComplexHeatmap Package Update Adds Support for pheatmap Conversion](https://mp.weixin.qq.com/s?__biz=MzUzMTEwODk0Ng==&mid=2247490619&idx=1&sn=97db7f08ff2d5af680645c377b2bfa67&chksm=fa46d906cd315010074c8b00c9f3d54d6e06a0ddd0dfa759bcc5a26a93e1335ecaf107da0891&scene=0&xtrack=1&key=0bede9ac882f25ace7dbcddc3b3709ef26853b4cf56e87b15f2b11c410aac6f1d7b8781bf113ac6f6638f9d5b525997140fbda25a7b9fa5699ac0696d18c0cb26d9a55810cdac103420bfe4a42617e56&ascene=14&uin=NjkwMTYwNDgw&devicetype=Windows+10+x64&version=62090070&lang=zh_CN&exportkey=AZx%2FonQmjPP13qFfGOXsmwI%3D&pass_ticket=w6EsrU%2BDz3gNH7uOufu8Jr6DcyxUmFecVk1JRMHleXwSr75IGlBVrRMIDEeEtS4l)
