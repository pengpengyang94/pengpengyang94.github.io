---
postSlug: genie3-gene-regulatory-networks
order: 29
title: "Building Gene Regulatory Networks with GENIE3"
description: "This post mainly covers how to build a gene regulatory network (GRN) with GENIE3."
date: 2020-08-26
category: "Bioinformatics tools"
lang: en
draft: false
---
This post mainly covers how to build a gene regulatory network (GRN) with GENIE3.

## 1. Installation

**GENIE3** supports installation from **Bioconductor**. Run the following code to install it.

```r
BiocManager::install("GENIE3")
```

## 2. Usage

The process is mainly divided into three parts: preparing the data, calculating the weight matrix, and extracting the regulatory relationships. The core part is using the `GENIE3` function to calculate the weight matrix.

### 2.1 Preparing the Data

The expression data has the following requirements:
- Data type: **matrix**
- Rows are genes and columns are cells
- **No** normalization is required

```r
rm(list = ls())
library(GENIE3)
exprMatr <- matrix(sample(1:10, 100, replace=TRUE), nrow=20)
rownames(exprMatr) <- paste("Gene", 1:20, sep="")
colnames(exprMatr) <- paste("Sample", 1:5, sep="")
head(exprMatr)
```

### 2.2 Running GENIE3

#### 2.2.1 Using the Default Parameters

```r
set.seed(123) # set a random seed to ensure reproducibility
weightMat <- GENIE3(exprMatr)
weightMat[1:5,1:5]
```

**weightMat** is a matrix containing the weights of all regulatory relationships between genes; the larger the value, the more reliable the relationship. **weightMat[i,j]** represents the regulatory weight from gene **i** to gene **j**. Note that the order matters here: for example, the weight from gene A to gene B is usually different from the weight from gene B to gene A.

#### 2.2.2 Using a Subset

Humans have about 20,000 genes. Analyzing all of them would not only increase computation time, but also produce a matrix containing a lot of noise and obscuring the regulatory network you need. In that case, you can use the `regulators` parameter to choose a gene set of interest (selected according to your actual needs, such as a differentially expressed gene set or a pathway gene set) before running the calculation.

```r
# you can enter the positions of the genes in exprMatr
regulators <- c(2, 4, 7)
# you can also enter gene names directly
regulators <- c("Gene2", "Gene4", "Gene7")

weightMat <- GENIE3(exprMatr, regulators=regulators)
```

The result above is a gene regulatory weight matrix with 3 rows and 10 columns.

#### 2.2.3 Changing Parameters for the Tree-Based Method

**GENIE3** is built on **regression trees** and includes two methods: the Random Forest method (**RF**, default) and the Extra-Trees method (**ET**). You select the method with the `treeMethod` parameter; you can look up the relevant resources to learn which data characteristics each method suits. Both methods also take the following two parameters:

- `K`: Number of candidate regulators randomly selected at each tree node (for the determination of the best split)
- `ntrees`: Number of trees in an ensemble for each target gene. Default: 1000

```r
weightMat <- GENIE3(exprMatr, treeMethod="ET", K=7, nTrees=50)
```

#### 2.2.4 Parallel Computing

When there are many genes or samples, you can use the `nCores` parameter to increase the number of threads and reduce computation time. Note that when the number of threads is **greater than 1**, setting a random seed **cannot** guarantee reproducibility.

```r
weightMat <- GENIE3(exprMatr, nCores=4, verbose=TRUE)
```

### 2.3 Obtaining the Regulatory Relationships

In essence, this converts the matrix obtained above into relationship pairs. You can get the same result with the `melt` function and basic data frame operations, but the author has already wrapped it up, so getting the result in one line of code is fairly convenient.

```r
# get all regulatory relationships
linkList <- getLinkList(weightMat)

# get the top regulatory relationships
linkList <- getLinkList(weightMat, reportMax=5)

# get regulatory relationships above the weight threshold
linkList <- getLinkList(weightMat, threshold=0.1)
```

Finally, **GRNBoost** is another piece of software that can also build GRNs. It is **faster** than GENIE3, so you can use **GRNBoost** when your dataset is large. The link is below:

**GRNBoost:** https://github.com/aertslab/GRNBoost

----

**References:**
[1. aertslab/GENIE3](https://github.com/aertslab/GENIE3)
[2. GENIE3 vignette](https://bioconductor.org/packages/release/bioc/vignettes/GENIE3/inst/doc/GENIE3.html)
[3. GENIE3—an R package for predicting gene regulatory networks](https://www.jianshu.com/p/d71dcd4cff5a)
[4. Gene Regulatory Network 01](https://www.cnblogs.com/pear-linzhu/p/12313951.html)
