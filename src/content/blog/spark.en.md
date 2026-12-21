---
postSlug: spark
order: 26
title: "SparK"
description: "*SparK is a Python-based script for showing gene coverage, and it outputs vector graphics in svg format. It is quite handy for showing ChIP-seq results."
date: 2020-08-18
category: "Bioinformatics tools"
lang: en
draft: false
---
**SparK** is a **Python**-based script for showing gene coverage, and it outputs vector graphics in **svg** format. It is quite handy for showing **ChIP-seq** results.

## 1. Installation

**SparK** is a **download-and-run** Python script. I recommend running it with **Python 3**, and you also need to install the **numpy** library.

## 2. Examples

<img src="/images/blog/spark/26-1.png" width="925" height="671" alt="2. Examples (Figure 26-1)" loading="lazy" decoding="async" />

The code for the figure above is:

```shell
python SparK.py \
-pr chr12:6520512-6640512 \ # plotting region
-cf ./data/Sample8.sorted_dupm.bdg ./data/Sample4.sorted_dupm.bdg \ # control group bdg files; separate multiple files with spaces
-gtf /home/devdata/Genome/fasta_gtf/Homo_sapiens.GRCh38.93.gtf \ # gtf file
-gl Sample8 Sample4 \ # group labels, matching the order of -cf; separate multiple values with spaces
-dg GAPDH IFFO1 NOP2 CHD4 LPAR5 \ # genes to display; if omitted, all genes in the region are shown
-o TEST1 # output file name
```

<img src="/images/blog/spark/26-2.png" width="943" height="471" alt="The code for the figure above is: (Figure 26-2)" loading="lazy" decoding="async" />

The code for the figure above is:

```shell
python SparK.py \
-pr chr12:6533612-6539012 \
-tf ./data/Sample8.sorted_dupm.bdg ./data/Sample2.sorted_dupm.bdg \  # treatment group bdg files; separate multiple files with spaces
-cf ./data/Sample4.sorted_dupm.bdg ./data/Sample6.sorted_dupm.bdg \
-tg 1 2 \ # treatment group labels; separate multiple group labels with spaces
-cg 1 2 \ # control group labels; separate multiple group labels with spaces
-gl Sample48 Sample26 \
-gtf /home/devdata/Genome/fasta_gtf/Homo_sapiens.GRCh38.93.gtf \
-dg GAPDH \
-o TEST2
```

<img src="/images/blog/spark/26-3.png" width="925" height="471" alt="The code for the figure above is: (Figure 26-3)" loading="lazy" decoding="async" />

The code for the figure above is:

```shell
python SparK.py \
-pr chr12:6533612-6539012 \
-cf ./data/Sample8.sorted_dupm.bdg ./data/Sample4.sorted_dupm.bdg \
-gtf /home/devdata/Genome/fasta_gtf/Homo_sapiens.GRCh38.93.gtf \
-gl Sample8 Sample4 \
-dg GAPDH \
-sm 10 \ # smooth the tracks; the number is the window size
-o TEST3
```

<img src="/images/blog/spark/26-4.png" width="979" height="870" alt="The code for the figure above is: (Figure 26-4)" loading="lazy" decoding="async" />

The code for the figure above is:

```shell
python SparK.py \
-pr chr12:6527512-6550512 \
-tf ./data/Sample8.sorted_dupm.bdg ./data/Sample2.sorted_dupm.bdg \
-cf ./data/Sample4.sorted_dupm.bdg ./data/Sample6.sorted_dupm.bdg \
-tg 1 2 \
-cg 1 2 \
-gl Sample48 Sample26 \
-l HepG2_cells K562_cells \
-gtf /home/devdata/Genome/fasta_gtf/Homo_sapiens.GRCh38.93.gtf \
-ps averages \ # Set to "averages" if replicates of control and treatment tracks should be averaged for all groups.
-f CE358B 005CFF \ # fill color
-gs yes \ # y-axis
-dc no \ # chromosome position: top_left (default), top_right, bottom_left, bottom_right, or no
-o TEST4
```

The four examples above show only some of the available parameters. See the software's **help** documentation for the rest. If there is no parameter for what you want to change, you can modify the relevant part of the code, or open the **svg** output file directly in **AI** for more customized editing.

## 3. Creating **bdg** Files

The inputs for all four examples above are bdg files, not the more common **bam**, **bed**, or **bw** files, so the author provides two ways to convert files to **bdg**.

### 3.1 bamCoverage

You can convert a **bam** file to a **bdg** file. Note that you **must** add the `-bs 1` parameter. This sets the **bin** size to **1**, so it is easy to see that the **bdg** file stores the sequencing depth for each base.

```shell
bamCoverage -b bamfile.bam -o outputfilename.bdg -bs 1 -of bedgraph
```

### 3.2 bigWigToBedGraph

Note that **ChIP-seq** data **cannot** be converted to **bdg** files with the method above**!!!** You need to use **bigWigToBedGraph** to convert the **bw** files produced by the **ChIP-seq** pipeline into **bdg** files.

**bigWigToBedGraph** is also a download-and-run tool, and the download link is below. Since it does only one thing, it is simple to use. Before using it, make it executable (command: `chmod +x bedGraphToBigWig`).

Download link: http://hgdownload.soe.ucsc.edu/admin/exe/linux.x86_64/

```shell
### kent source version 402 ###
bigWigToBedGraph - Convert from bigWig to bedGraph format.
usage:
   bigWigToBedGraph in.bigWig out.bedGraph
options:
   -chrom=chr1 - if set restrict output to given chromosome
   -start=N - if set, restrict output to only that over start
   -end=N - if set, restict output to only that under end
   -udcDir=/dir/to/cache - place to put cache for remote bigBed/bigWigs
```

----

References:
[1.SparK - Publication quality NGS data plotting (Version 2.6.2)](https://github.com/harbourlab/SparK)
