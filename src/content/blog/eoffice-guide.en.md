---
postSlug: eoffice-guide
order: 17
title: "eoffice: No AI or Photoshop? No Problem."
description: "The code above installed smoothly on Windows, but installing on the server gave an error, detailed below."
date: 2020-05-14
category: "Productivity & writing"
lang: en
draft: false
---
## 1. Installation

```r
devtools::install_github("guokai8/eoffice")
## eoffice is available on CRAN
install.packages("eoffice")
```

The code above installed smoothly on **Windows**, but installing on the server gave an error, detailed below.

```r
ERROR: dependency ‘magick’ is not available for package ‘eoffice’
```

Obviously, the `magick` package was missing. "Install whatever is missing" is the basic guiding principle, so I ran `install.packages("eoffice")`. As expected, things weren't that simple: it failed again, but this time the error had some useful information.

```r
--------------------------- [ANTICONF] --------------------------------
Configuration failed to find the Magick++ library. Try installing:
 - deb: libmagick++-dev (Debian, Ubuntu)
 - rpm: ImageMagick-c++-devel (Fedora, CentOS, RHEL)
 - csw: imagemagick_dev (Solaris)
 - brew imagemagick@6 (MacOS)
For Ubuntu versions Trusty (14.04) and Xenial (16.04) use our PPA:
   sudo add-apt-repository -y ppa:cran/imagemagick
   sudo apt-get update
   sudo apt-get install -y libmagick++-dev
If Magick++ is already installed, check that 'pkg-config' is in your
PATH and PKG_CONFIG_PATH contains a Magick++.pc file. If pkg-config
is unavailable you can set INCLUDE_DIR and LIB_DIR manually via:
R CMD INSTALL --configure-vars='INCLUDE_DIR=... LIB_DIR=...'
-------------------------- [ERROR MESSAGE] ---------------------------
<stdin>:1:10: fatal error: Magick++.h: No such file or directory
compilation terminated.
--------------------------------------------------------------------
```

The message was clear: the server was missing a library, and it kindly listed the libraries to install for each system. Since the server runs **Ubuntu**, I first tried installing `libmagick++-dev`. But I didn't know how to install that either, so I quickly Googled **libmagic-dev install ubuntu**, which gave this solution:

```shell
sudo apt-get update
sudo apt-get install libmagic-dev
```

Then install `magick` and `eoffice` in that order, and you're all set.

## 2. Usage

The original purpose of this package is to save figures as **editable PPT**, but it also bundles some quite useful features, so I'll mention those here too.

### 2.1 Saving Figures to **Office**

Use the two functions `topptx/todocx` to save to **PPT** and **DOC**, respectively. A figure saved to **PPT** can be edited freely after you **ungroup** it.
The parameters of the two functions `topptx/todocx` are simple and identical; here's a quick explanation.

```r
topptx(
  figure = p,
  filename = "mtcars.pptx",
  title = "test1",
  width = 6,
  height = 6,
  units = "in",
  append = T, # Whether additional images can be appended to the file
  devsize = F # Whether to use the size at which the figure is displayed in RStudio
)
```

#### 2.1.1 Saving Non-ggplot Objects

```r
# Base plotting functions
plot(mtcars$mpg, mtcars$disp)
topptx(filename = "mtcars.pptx",append = T)

# Other plotting packages
library(ComplexHeatmap)
column_ha = HeatmapAnnotation(foo1 = runif(10), bar1 = anno_barplot(runif(10)))
row_ha = rowAnnotation(foo2 = runif(10), bar2 = anno_barplot(runif(10)))
Heatmap(matrix(rnorm(100), 10), name = "mat", top_annotation = column_ha, right_annotation = row_ha)
topptx(filename = "ComplexHeatmap.pptx")

## Plots made with ggplot2
ggplot(mtcars, aes(mpg, disp, color = factor(cyl))) + geom_point()
topptx(filename = "mtcars.pptx",append = T,title = "ggplot2")
```

#### 2.1.2 Saving ggplot Objects

If you want to use this in a loop, you can do it with the following code.

```r
p <- ggplot(mtcars, aes(mpg, disp, color = factor(cyl))) + geom_point()
topptx(p, filename = "mtcars.pptx", width = 6, height = 4,append = T,title = "loop code")
```

#### 2.1.3 Converting to a ggplot Object

If saving a figure fails, you can use `convertplot` to convert the figure into a ggplot object and then save it.

```r
p <- convertplot(plot(1:10))
tofigure(p, filename = "test.pdf")
topptx(p, filename = "test.pptx")
```

### 2.2 Saving Tables to **Office**

Use `totable` to save a table to Office. If you omit the `format` argument, it is detected automatically from the filename extension; both pptx and docx are supported.

```r
totable(head(mtcars), filename = "mtcars.table.docx")
totable(head(mtcars), filename = "mtcars.table.pptx")
```

### 2.3 Reading Data from **Office**

```r
tabs <- eoffice::inoffice(filename = "mtcars.table.pptx", header = TRUE)
tabs <- eoffice::inoffice(filename = "mtcars.table.docx", header = TRUE)
```

### 2.4 Saving as an **HTML** File

This feature is especially neat: `tohtml` uses **plotly** to export interactive **HTML** figures.

```r
tohtml(p, filename = "mtcars.html", save = TRUE)
```

### 2.5 Saving Figures in Other Formats

```r
tofigure(ggplot(mtcars, aes(mpg, disp, color = factor(cyl))) + geom_point(),filename = "mtcars.pdf")
tofigure(ggplot(mtcars, aes(mpg, disp, color = factor(cyl))) + geom_point(),filename = "mtcars.eps")
```

----

**References**:
[1. eoffice on GitHub](https://github.com/guokai8/eoffice)
[2. Let R Handle Data Presentation; When It Comes to Editing Images, I Only Know PowerPoint!](https://mp.weixin.qq.com/s?__biz=MzI5NjUyNzkxMg==&mid=2247489120&idx=1&sn=2b9bc4670b2b7c7782117b192ab71f28&chksm=ec43a727db342e31354dc3aac1d79fea402d6b9386ba822fa99d1220a2e4840778ae177f72e5&mpshare=1&scene=24&srcid=0510ld8n8ipiYo3tfGz59zBX&sharer_sharetime=1589105117568&sharer_shareid=f8b2e24dd2908ee609c68f7c987e97fe&key=f7d311462f93f24d464af37ba3d7b6d3a4f267cd77c6bcc0d06a85b9a4343d4982a386e5c5428301caeab4a0627fe3fc09da67d6cf752bbb852c7af72cc5e26e011369a41402b1dfed84abe1570e1c35&ascene=14&uin=NjkwMTYwNDgw&devicetype=Windows+10&version=62080085&lang=zh_CN&exportkey=AZyIeVxOfcZVq61rEqS6E10%3D&pass_ticket=1Uiz2MA5VXSiPfQF0c2HU6Pgl5uC9vM6v0B4AF8zXgag2m8i0CUiajgpbbU73T3v)
