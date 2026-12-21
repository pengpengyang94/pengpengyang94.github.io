---
postSlug: canvasxpress
order: 24
title: "CanvasXpress"
description: "As the title suggests, this post records a few things I learned while using CanvasXpress. If you haven't downloaded the example data, just replace the . in ./data/ with https://www.canvasxpress.org, and the code below will run."
date: 2020-08-10
category: "R & data visualization"
lang: en
draft: false
---
As the title suggests, this post records a few things I learned while using CanvasXpress. If you haven't downloaded the example data, just replace the `.` in `./data/` with `https://www.canvasxpress.org`, and the code below will run.

## 1. Installation

```r
devtools::install_github('neuhausi/canvasXpress')
```

## 2. Usage

### 2.1 3D Scatter Plot

```r
y <- read.table("./data/cX-irist-dat.txt", header=TRUE, sep="\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
z <- read.table("./data/cX-irist-var.txt", header=TRUE, sep= "\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(data      = y,
             varAnnot  = z, # row annotation
             graphType ="Scatter3D", # graph type
             colorBy   = "Species", # color
             ellipseBy = "Species", # confidence ellipse
             xAxis     = list("Sepal.Length"),
             yAxis     = list("Petal.Width"),
             zAxis     = list("Petal.Length"),
             theme     = "CanvasXpress",
             title     = "Iris Data Set",
             axisTickScaleFontFactor  = 0.5, # axis tick font size
             axisTitleScaleFontFactor = 0.5) # axis title font size
```

<img src="/images/blog/canvasxpress/24-1.png" width="1000" height="800" alt="2.1 3D Scatter Plot (Figure 24-1)" loading="lazy" decoding="async" />

### 2.2 2D Scatter Plot

```r
rm(list = ls())
y <- read.table("./data/cX-irist-dat.txt", header=TRUE, sep="\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
z <- read.table("./data/cX-irist-var.txt", header=TRUE, sep= "\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(data              = y,
             varAnnot          = z,
             graphType         = "Scatter2D",
             colorBy           = "Species",
             layoutAdjust      = TRUE,
             scatterPlotMatrix = TRUE, # scatter plot matrix
             # scatterPlotMatrix = FALSE,
             width             = 1000,
             height            = 800,
             theme             = "CanvasXpress")
```

<img src="/images/blog/canvasxpress/24-2.png" width="1000" height="800" alt="2.2 2D Scatter Plot (Figure 24-2)" loading="lazy" decoding="async" />

The data set has **4** variables, so there are **9** possible pairwise 2D scatter plots. The `scatterPlotMatrix` argument controls this; if you change it to `FALSE`, the first two variables are used to draw a single 2D scatter plot.

### 2.3 Box Plot

```r
rm(list = ls())
y <- read.table("./data/cX-toothgrowth-dat.txt", header=TRUE, sep="\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
x <- read.table("./data/cX-toothgrowth-smp.txt", header=TRUE, sep="\t", 
                quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(data                  = y,
             smpAnnot              = x, # column annotation
             graphType             = "Boxplot",
             groupingFactors       = list("dose", "supp"), # grouping factors
             stringSampleFactors   = list("dose"), # sample factors as strings
             graphOrientation      = "vertical", # graph orientation
             colorBy               = "dose",
             title                 = "The Effect of Vitamin C on Tooth Growth in Guinea Pigs",
             smpTitle              = "dose", # sample title
             xAxisTitle            = "len", # x-axis title
             smpLabelRotate        = 90, # sample label angle
             xAxisMinorTicks       = FALSE, # hide x-axis minor ticks
             xAxis2Show            = FALSE, # hide the secondary x-axis
             width                 = 1000,
             height                = 600,
             legendScaleFontFactor = 1.8) # legend font size
```

<img src="/images/blog/canvasxpress/24-3.png" width="1000" height="600" alt="2.3 Box Plot (Figure 24-3)" loading="lazy" decoding="async" />

### 2.4 Heatmap

```r
rm(list = ls())
y  <- read.table("./data/cX-multidimensionalheatmap-dat.txt", header=TRUE, sep="\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
y2 <- read.table("./data/cX-multidimensionalheatmap-dat2.txt", header=TRUE, sep="\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
y3 <- read.table("./data/cX-multidimensionalheatmap-dat3.txt", header=TRUE, sep="\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
y4 <- read.table("./data/cX-multidimensionalheatmap-dat4.txt", header=TRUE, sep="\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
x  <- read.table("./data/cX-multidimensionalheatmap-smp.txt", header=TRUE, sep= "\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
z  <- read.table("./data/cX-multidimensionalheatmap-var.txt", header=TRUE, sep= "\t", 
                 quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(data                 = list(y = y, data2 = y2, data3 = y3, data4 = y4),
             smpAnnot             = x,
             varAnnot             = z,
             graphType            = "Heatmap",
             guides               = TRUE, # background grid lines
             outlineBy            = "Outline", # outline
             outlineByData        = "data2", # outline data
             shapeBy              = "Shape", # shape
             shapeByData          = "data3", # shape data
             sizeBy               = "Size", # size
             sizeByData           = "data4", # size data
             showHeatmapIndicator = TRUE, # heatmap legend
             width                = 800,
             height               = 800,
             varLabelRotate        = 0, # variable label angle
             afterRender          = list(list("clusterSamples")))
```

<img src="/images/blog/canvasxpress/24-4.png" width="800" height="800" alt="2.4 Heatmap (Figure 24-4)" loading="lazy" decoding="async" />

The figure above uses three additional dimensions—`outline`, `shape`, and `size`—so it looks a little different from a typical heatmap. Comment out those three arguments and it becomes a regular heatmap.

### 2.5 Venn Diagram

```r
rm(list = ls())
data <- data.frame(AC=456, A=340, ABC=552, ABCD=148, BC=915, ACD=298, BCD=613, 
                   B=562, CD=143, ABD=578, C=620, D=592, AB=639, BD=354, AD=257)
canvasXpress(vennData   = data,
             graphType  = "Venn",
             vennLegend = list(A="List 1", D="List 4", C="List 3", B="List 2"),
             vennGroups = 4, # number of Venn groups
             width      = 800,
             height     = 800)
```

<img src="/images/blog/canvasxpress/24-5.png" width="800" height="800" alt="2.5 Venn Diagram (Figure 24-5)" loading="lazy" decoding="async" />

### 2.6 Network Graph

```r
rm(list = ls())
nodes=read.table("./data/cX-lesmiserable-nodes.txt", header=TRUE, sep="\t", quote="", fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
edges=read.table("./data/cX-lesmiserable-edges.txt", header=TRUE, sep="\t", quote="", fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
nodes$group1 <- paste('group',nodes$group,sep = '_')

canvasXpress(
  nodeData=nodes,
  edgeData=edges,
  colorNodeBy="group1", # node color
  shapeNodeBy="group1", # node shape
  colorSpectrum=list('#a6cee3','#1f78b4','#b2df8a','#33a02c','#fb9a99',
                     '#e31a1c','#fdbf6f','#ff7f00','#cab2d6','#6a3d9a'),
  graphType="Network",
  networkLayoutType="forceDirected",
  showAnimation=TRUE, # show the construction animation
  title="Les Miserable", # title
  width = 800,
  height = 800)
```

<img src="/images/blog/canvasxpress/24-6.png" width="800" height="800" alt="2.6 Network Graph (Figure 24-6)" loading="lazy" decoding="async" />

**CanvasXpress** network graphs let you adjust **node** positions more flexibly than other R packages, but the package's parameter documentation is a bit maddening. For example, I couldn't find documentation for setting the **node** colors and shapes or the **edge** options, though that may just be because I'm inexperienced. In any case, at my current level, I'd still recommend **Cytoscape** if you want a more flexible network graph.

### 2.7 Box Plot + Violin Plot

```r
rm(list = ls())
y=read.table("./data/cX-toothgrowth-dat.txt", header=TRUE, sep="\t", quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
x=read.table("./data/cX-toothgrowth-smp.txt", header=TRUE, sep="\t", quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(
  data=y,
  smpAnnot=x,
  axisAlgorithm="rPretty", # how axis breaks are calculated
  axisTickScaleFontFactor=1.8, # axis tick size
  axisTitleFontStyle="bold", # axis title style
  axisTitleScaleFontFactor=1.8, # axis title size
  background="white", # background color
  backgroundType="window",  # background type
  backgroundWindow="#E5E5E5", # window background color
  graphOrientation="vertical", # graph orientation
  graphType="Boxplot", # graph type
  groupingFactors=list("dose"), # grouping
  guides="solid", # guide line type
  guidesColor="white", # guide line color
  showBoxplotIfViolin=T, # show legend
  showLegend=T, # show legend
  legendScaleFontFactor=1.8, # legend size
  showViolinBoxplot=TRUE, # show violin and box plots
  smpLabelRotate=90, # sample label angle
  smpLabelScaleFontFactor=1.8, # sample label size
  smpTitle="dose", # sample title
  smpTitleFontStyle="bold", # sample title style
  smpTitleScaleFontFactor=1.8, # sample title size
  theme="CanvasXpress", # theme
  title="The Effect of Vitamin C on Tooth Growth in Guinea Pigs", # title
  violinScale="area",
  xAxis2Show=FALSE,
  xAxisMinorTicks=FALSE,
  xAxisTickColor="white",
  xAxisTitle="len",
  width=1000,
  height=600)
```

<img src="/images/blog/canvasxpress/24-7.png" width="1000" height="600" alt="2.7 Box Plot + Violin Plot (Figure 24-7)" loading="lazy" decoding="async" />

### 2.8 Faceted Plots

```r
rm(list = ls())
y=read.table("./data/cX-generic-dat.txt", header=TRUE, sep="\t", quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
x=read.table("./data/cX-generic-smp.txt", header=TRUE, sep="\t", quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)
z=read.table("./data/cX-generic-var.txt", header=TRUE, sep="\t", quote="", row.names=1, fill=TRUE, check.names=FALSE, stringsAsFactors=FALSE)

canvasXpress(
  data=y,
  smpAnnot=x,
  varAnnot=z,
  graphOrientation="vertical",
  graphType="Bar",
  layoutCollapse=FALSE,
  layoutType="rows",
  showTransition=FALSE,
  theme="CanvasXpress",
  afterRender=list(list("segregateVariables", list("Annt2")), list("segregateSamples", list("Factor1"))),
  width=1000,
  height=600)
```

<img src="/images/blog/canvasxpress/24-8.png" width="1000" height="600" alt="2.8 Faceted Plots (Figure 24-8)" loading="lazy" decoding="async" />

The key is to look at the **data structure** and the relationship settings in the **afterRender** argument.

There is also an R package called **recharts** for making interactive charts. Its documentation is already very detailed, so I won't repeat it here; the link is in **reference 4**.

----

**References:**

[1.neuhausi/canvasXpress](https://github.com/neuhausi/canvasXpress)
[2. CanvasXpress: an R package for interactive visualization](https://mp.weixin.qq.com/s?__biz=MzUzMjA4Njc1MA==&mid=2247490164&idx=4&sn=d5e8e77029d7fda7da38bc6d02973591&chksm=fab9f0c5cdce79d30a99ddea4a29e6af70a1d71cbf9d53d380bbf4012f16df0d4931bfd0a405&mpshare=1&scene=24&srcid=&sharer_sharetime=1589930848330&sharer_shareid=f8b2e24dd2908ee609c68f7c987e97fe&key=4bc1bbadb5ce2652a9c6d8968a9f6f221f5f4ed96b8fdc5e7ba9c5513a5b897f238f81005f095be17a92b9b219f99b6147cf30efe93feb0687283b2d02ea4152a4feb3b852813d0253309dad430abd69&ascene=14&uin=NjkwMTYwNDgw&devicetype=Windows+10&version=62080085&lang=zh_CN&exportkey=AdNlJxQE%2F3NtrfWsL5M5xb8%3D&pass_ticket=DY8SqMjRv2%2B5oBMbhFgLMNaJis2phZ7VSsuGpDy4A7yuW0imdMm%2BJu9xeQOdlb7U)
[3.CanvasXpress](https://www.canvasxpress.org)
[4. recharts: an R interface to Baidu ECharts 2](http://madlogos.github.io/recharts/index_cn.html#-en)
