---
postSlug: pheatmap-clustered-genes
order: 23
title: "A pheatmap Trick: Extracting Clustered Gene Sets"
description: "As the title suggests, this post records how to extract the clustered gene list from a heatmap made with the pheatmap package."
date: 2020-07-29
category: "R & data visualization"
lang: en
draft: false
---
As the title suggests, this post records how to extract the clustered gene list from a heatmap made with the **pheatmap** package.

## 1. Building a Gene-Clustering Heatmap

### 1.1 Building the Test Data

The test data is copied directly from the code in the reference, with the names slightly changed and gene group information added.

```r
edata <- matrix(rnorm(200), 20, 10)
edata[1:10, seq(1, 10, 2)] <- edata[1:10, seq(1, 10, 2)] + 3
edata[11:20, seq(2, 10, 2)] <- edata[11:20, seq(2, 10, 2)] + 2
edata[15:20, seq(2, 10, 2)] <- edata[15:20, seq(2, 10, 2)] + 4
colnames(edata) = paste("Test", 1:10, sep = "")
rownames(edata) = paste("Gene", 1:20, sep = "")

pdata <- data.frame(row.names = rownames(edata),
                    gene = rownames(edata),
                    group = paste('group',c(rep(1,5),rep(2,5),rep(3,5),rep(4,5)),sep = '_'))
```

### 1.2 Drawing the Heatmap

```r
annotation_row <- data.frame(row.names = rownames(edata),
                             Group = pdata$group)

ancols.Group <- c('#e41a1c','#377eb8','#4daf4a','#984ea3')
names(ancols.Group) <- unique(pdata$group)

ann_colors <- list(Group = ancols.Group)

pheatmap(edata,border_color=NA,color = colorRampPalette(c("blue", "white", "red"))(100),
         scale = "row",cutree_rows = 2,
         cluster_row = T,cluster_col = T,show_rownames=T,show_colnames=T,
         clustering_distance_rows = "euclidean",clustering_method='complete',
         annotation_row=annotation_row,annotation_colors=ann_colors,
         fontsize=7,width = 6, height = 6,
         filename = "heatmap.scale.row.pdf"
)
```

This gives the heatmap shown below.

<img src="/images/blog/pheatmap-clustered-genes/23-1.png" width="1200" height="1200" alt="This gives the heatmap shown below. (Figure 23-1)" loading="lazy" decoding="async" />

To reproduce it exactly, pay attention to the following parameters:
- **scale**: standardizes the **rows**
- **cluster_row**: clusters the **rows**
- **cluster_row**: clusters the **rows**
- **clustering_distance_rows**: the distance method used to cluster the **rows** is **euclidean**
- **clustering_method**: the clustering method for the **rows** is **complete**
- **cutree_rows**: after clustering, divide the **rows** into **2** groups based on the clustering result

## 2. Extracting the Clustered Gene Group Information from the Heatmap

Work through the parameters described above in order, and you'll get the information you need.

### 2.1 scale data by row

```r
scale_rows <- function (x) {
  m = apply(x, 1, mean, na.rm = T)
  s = apply(x, 1, sd, na.rm = T)
  return((x - m)/s)
}
mat = switch('row', none = edata, row = scale_rows(edata), column = t(scale_rows(t(edata))))
```

### 2.2 cluster row

```r
d = dist(mat, method = 'euclidean')
tree = hclust(d, method = 'complete')
```

### 2.3 cut tree

```r
v = cutree(tree, 2)[tree$order]
gaps = which((v[-1] - v[-length(v)]) != 0)
```

### 2.4 get cluster gene data

```r
gene.cluster <- as.data.frame(v)
gene.cluster$gene <- str_split(rownames(gene.cluster),'[.]',simplify = T)[,1]
```

After the four steps above, **gene.cluster** is the clustered classification result you need; in other words, the order in this table matches the order in the original clustered heatmap.

## 3. Reproducing the Earlier Heatmap from the Extracted Information

To verify that the extracted information is correct, all you need to do is reproduce the same heatmap. For convenience, I'll use the method from the reference to get the column order.

### 3.1 Storing the Heatmap in a Variable

```r
p <- pheatmap(edata,border_color=NA,color = colorRampPalette(c("blue", "white", "red"))(100),
              scale = "row",cutree_rows = 2,
              cluster_row = T,cluster_col = T,show_rownames=T,show_colnames=T,
              clustering_distance_rows = "euclidean",clustering_method='complete',
              annotation_row=annotation_row,annotation_colors=ann_colors)
p # Run this to check whether it matches the earlier heatmap
```

### 3.2 Building and Sorting the Scaled Data

```r
gn <- rownames(gene.cluster)
# gn <- rownames(edata)[p$tree_row[["order"]]]
sn <- colnames(edata)[p$tree_col[["order"]]]
test <- mat[gn,sn]
```

### 3.2 Building Row Annotation Information

```r
annotation_row <- data.frame(Cut = gene.cluster$v,
                             gene = rownames(gene.cluster))

annotation_row <- merge(annotation_row,pdata,by='gene')
rownames(annotation_row) <- annotation_row$gene
annotation_row <- annotation_row[rownames(test),c('group','Cut')]
annotation_row$Cut <- factor(annotation_row$Cut,levels = unique(gene.cluster$v))

ancols.Group <- c('#e41a1c','#377eb8','#4daf4a','#984ea3')
names(ancols.Group) <- unique(pdata$group)

ancols.Cut <- c('#e41a1c','#377eb8')
names(ancols.Cut) <- unique(gene.cluster$v)

ann_colors <- list(group = ancols.Group,
                   Cut = ancols.Cut)
```

### 3.2 Drawing the Reproduced Heatmap

```r
pheatmap(test,border_color=NA,color = colorRampPalette(c("blue", "white", "red"))(100),
         scale = "none",
         gaps_row = gaps,
         cluster_row = F,cluster_col = F,show_rownames=T,show_colnames=T,
         clustering_distance_rows = "euclidean",clustering_method='complete',
         annotation_row=annotation_row,annotation_colors=ann_colors,
         fontsize=7,width = 6, height = 6,
         filename = "heatmap.scale.row.rmTree.pdf")
```

<img src="/images/blog/pheatmap-clustered-genes/23-2.png" width="1200" height="1200" alt="3.2 Drawing the Reproduced Heatmap (Figure 23-2)" loading="lazy" decoding="async" />

The key part of this article is Section 2. Actually, I didn't write this either—I just read the **pheatmap** **source code**, understood it, and copied it straight from there. So reading the source code can solve all related problems!!!

----

References:
[1. How can I remove the clustering tree from a heatmap while keeping the clustering order?](https://www.jianshu.com/p/ed54e7cc3cc7)
