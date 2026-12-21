---
postSlug: tbtools-circos
order: 6
title: "Drawing Circos Plots with TBtools"
description: "It's best to install circos under Linux to draw Circos plots. The official Circos website also offers an online plotting site, but it takes some time to understand its plotting approach and then prepare a large set of configuration files. Once all that is ready, you can make CNS-level figures. The official examples look like this; if you need more details, look up the relevant material yourself (mainly because I haven't used it either!!!)."
date: 2019-09-09
category: "Bioinformatics tools"
lang: en
draft: false
---
It's best to install `circos` under Linux to draw Circos plots. The official Circos website also offers an online plotting [site](http://mkweb.bcgsc.ca/tableviewer/), but it takes some time to understand its plotting approach and then prepare a large set of configuration files. Once all that is ready, you can make CNS-level figures. The official examples look like this; if you need more details, look up the relevant material yourself (mainly because I haven't used it either!!!).

<img src="/images/blog/tbtools-circos/6-1.png" width="400" height="396" alt="It&#x27;s best to install circos under Linux to draw Circos plots. The official Circos website also offers an online plotting site, but it takes some time to understand its pl… (Figure 6-1)" loading="lazy" decoding="async" />

This article is aimed mainly at people who want to draw Circos plots but have no Linux background, so if anything is wrong, please leave a comment and point it out.

## 1. Downloading and Installing TBtools

There is no official download URL; you mainly get it through the developer's QQ group. You can follow **Bioinformatics Notes** to join the group and download it. Installation is the same as installing any other Windows program.

## 2. The Goal

This article aims to mark all SNP sites in a given gene and display the exons at the same time. This is a little different from the usual purpose of a Circos plot, but **different routes lead to the same destination**.

## 3. Preparing the TBtools Configuration Files

TBtools requires three types of configuration files to draw a Circos plot: a **skeleton file**, a **marker file**, and a **Track file**.

### 3.1 The Skeleton File

The skeleton file is **required** and is the foundation of the Circos plot. This article draws a plot for a single gene. The file format is shown below:

<img src="/images/blog/tbtools-circos/6-2.png" width="400" height="44" alt="The skeleton file is required and is the foundation of the Circos plot. This article draws a plot for a single gene. The file format is shown below: (Figure 6-2)" loading="lazy" decoding="async" />

- Two columns: gene name in the first, gene length in the second
- The fields are separated by `\t` (that is, the `Tab` key)
- To show multiple genes, add another row in the same format
- Circos was originally used to display information across the whole genome; here it is used to display information about a gene

### 3.2 The Marker File

I named it the marker file because this article uses it to mark SNP sites. The format is shown below:

<img src="/images/blog/tbtools-circos/6-3.png" width="400" height="350" alt="I named it the marker file because this article uses it to mark SNP sites. The format is shown below: (Figure 6-3)" loading="lazy" decoding="async" />

- Four columns: gene name, marker information, start position, and end position
- Separate each column with `\t` (that is, the `Tab` key)

### 3.3 The Track File

You can have one or more Track files, modifying them according to the Track type. There are several Track types; choose whichever you need.
- Line: line plot
- Bar: bar chart
- Heatmap: heat map
- Tile: draws rectangles; mainly used for annotation; in a polar coordinate system, the rectangles become rings

This article uses the Tile type to mark exon regions with different colors. The file format is shown below:

<img src="/images/blog/tbtools-circos/6-4.png" width="400" height="348" alt="This article uses the Tile type to mark exon regions with different colors. The file format is shown below: (Figure 6-4)" loading="lazy" decoding="async" />

- Four columns: gene name, start position, end position, and marker color (RGB)
- The color format uses three RGB numbers
- Separate each column with `\t` (that is, the `Tab` key)

## 4. Drawing the Plot

### 4.1 Opening the Circos Plotting Interface

As indicated by the red box below, open the Circos plotting interface.

<img src="/images/blog/tbtools-circos/6-5.png" width="600" height="260" alt="As indicated by the red box below, open the Circos plotting interface. (Figure 6-5)" loading="lazy" decoding="async" />

The interface looks like this:

<img src="/images/blog/tbtools-circos/6-6.png" width="600" height="442" alt="The interface looks like this: (Figure 6-6)" loading="lazy" decoding="async" />

Each item means the following:

1: **Skeleton file (required)**
2: **Marker file**
3: **Link file**: shows **link** relationships between regions, such as collinear genes or large segment regions. Color is optional; lines starting with `#` are ignored.
4: **Track file**

The author has thoughtfully displayed the required input format and general meaning for each item right in the file input field, as with item 3 in the screenshot above.
`Drag Input Links Info.` =  `Drag in the link file.`
`(ChrID\tStartPos\tEndPos\tChrID\tStartPos\tEndPos[\tR,G,B])` =
`(Chromosome ID + delimiter + start + delimiter + end + delimiter + Chromosome ID + delimiter + start + delimiter + end + delimiter + RGB color)`
The brackets here indicate optional fields; omitting them won't affect the plot.

### 4.2 Importing the Configuration Files

Importing files is easy: just **drag** the configuration files into the corresponding items. Before a file is imported, the software displays the information it has read from the file, **making it easy to check** whether the files contain any formatting errors.

Import the configuration files for this plot as shown below:

<img src="/images/blog/tbtools-circos/6-7.png" width="600" height="439" alt="Import the configuration files for this plot as shown below: (Figure 6-7)" loading="lazy" decoding="async" />

Click `Show My Circos Plot!`. Depending on the complexity of the plot, after a wait you'll see the screen below.

<img src="/images/blog/tbtools-circos/6-8.png" width="600" height="600" alt="Click Show My Circos Plot!. Depending on the complexity of the plot, after a wait you&#x27;ll see the screen below. (Figure 6-8)" loading="lazy" decoding="async" />

This doesn't look much like what I imagined!!! Don't panic—just adjust a few plot parameters.

## 4.3 Adjusting the Plot Parameters

Click `Show Control Dialog` in the plot window, and the settings panel shown below will appear.

<img src="/images/blog/tbtools-circos/6-9.png" width="600" height="248" alt="Click Show Control Dialog in the plot window, and the settings panel shown below will appear. (Figure 6-9)" loading="lazy" decoding="async" />

The parameter changes are shown below:

<img src="/images/blog/tbtools-circos/6-10.png" width="600" height="274" alt="The parameter changes are shown below: (Figure 6-10)" loading="lazy" decoding="async" />

The screenshot above mainly shows changes to the plot size; the start angle (**a horizontal line pointing left is 0 degrees**) and end angle; the chromosome label position (**0 is the center of the circle, and all other numbers are relative to the circle's radius**); the start and end positions of the chromosome bar; the start and end positions of the gene markers; and the size and position of the links.

After you finish changing the parameters, click `Refresh Graph` and wait a moment for the updated plot to appear. **Trying out the other parameters will give you a rough idea of what they do**.

At this point, TBtools produces the plot below:

<img src="/images/blog/tbtools-circos/6-11.png" width="600" height="600" alt="At this point, TBtools produces the plot below: (Figure 6-11)" loading="lazy" decoding="async" />

## 5. Exporting and Further Editing the Plot

Click `Save Cur Setting` to save the current settings for later editing. If you're happy with the result, you can click `Save Graph` in the adjustment panel to save the image. Several file formats are available.

<img src="/images/blog/tbtools-circos/6-12.png" width="300" height="221" alt="Click Save Cur Setting to save the current settings for later editing. If you&#x27;re happy with the result, you can click Save Graph in the adjustment panel to save the image… (Figure 6-12)" loading="lazy" decoding="async" />

Choose the format you need. I strongly recommend also saving an **SVG** copy; you can edit it later in AI, which is very handy for changing a label, font size, font color, line thickness, and so on.

## 6. A Few Tips from Experience

- It doesn't matter if the plot looks ugly; just **adjust the parameters**. If you really can't produce the plot you want, the configuration files may be the problem.
- Errors are usually caused by the wrong **format** in a configuration file. **I don't recommend using Excel** to prepare configuration files, because it may contain invisible formatting information. **I recommend Notepad++** for preparing configuration files; and if that still doesn't work, write a script to generate them. (I've fallen into all these traps, and this is how I finally solved them!)
- The author recently released a TBtools version that **handles high-resolution screens** well. When I used the old version, I had to get right up close to the screen to read those options. The installer is in **TBtools Installation and Instructions**.
- The configuration files for this plot are in the **sample files** folder for reference.
- As mentioned earlier, the Circos plot made here is slightly different from the usual uses of Circos. A Circos plot is just a way of presenting data; how you use it depends mainly on your intent. **If it conveys what the data means, it's a good plot**.

----

References:
[1. Anyone! Master Circos Plotting in Ten Minutes](https://www.jianshu.com/p/13c25157219b)
