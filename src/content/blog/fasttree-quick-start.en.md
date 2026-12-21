---
postSlug: fasttree-quick-start
order: 11
title: "Getting Started with FastTree (Windows)"
description: "A while ago I had a task that involved using FastTree on Windows. I did not understand much at the time, and there were very few explanations of FastTree online (probably because the official documentation is so detailed!). For people who are used to the command line, it may be fairly easy to follow, but for complete beginners it can be a little difficult (at least it was for me when I was a beginner). That is what motivated me to write this document."
date: 2020-04-17
category: "Bioinformatics tools"
lang: en
draft: false
---
A while ago I had a task that involved using FastTree on Windows. I did not understand much at the time, and there were very few explanations of FastTree online (probably because the official documentation is so detailed!). For people who are used to the command line, it may be fairly easy to follow, but for complete beginners it can be a little difficult (at least it was for me when I was a beginner). That is what motivated me to write this document.

## 1. Download

Go to the [official FastTree website](http://www.microbesonline.org/fasttree/#How) and find the section shown in the screenshot below. Download the appropriate version for your system. This article focuses on using FastTree on Windows, so we will download the Windows version of FastTree.

<img src="/images/blog/fasttree-quick-start/11-1.png" width="600" height="180" alt="Go to the official FastTree website and find the section shown in the screenshot below. Download the appropriate version for your system. This article focuses on using Fa… (Figure 11-1)" loading="lazy" decoding="async" />

After the download finishes, you will have a file called `FastTree.exe`. You can put it in any folder, but **you must know the path to this file**. You can view the path as shown below: right-click the file, click “Properties” at the bottom of the menu, and copy the content shown in the dialog box.

<img src="/images/blog/fasttree-quick-start/11-2.png" width="400" height="204" alt="After the download finishes, you will have a file called FastTree.exe. You can put it in any folder, but you must know the path to this file. You can view the path as sho… (Figure 11-2)" loading="lazy" decoding="async" />

## 2. Opening cmd

Right-click the **Windows key** at the bottom left of the screen. In the menu shown below, click `Run` (or press **Windows key + R** on your keyboard), type `cmd`, and press Enter to open the command prompt.

<img src="/images/blog/fasttree-quick-start/11-3.png" width="200" height="426" alt="Right-click the Windows key at the bottom left of the screen. In the menu shown below, click Run (or press Windows key + R on your keyboard), type cmd, and press Enter to… (Figure 11-3)" loading="lazy" decoding="async" />

Note: FastTree is a portable program—no installation is required!!!

## 3. Using FastTree

### 3.1 Switch to the directory containing `FastTree.exe` in cmd

```shell
# In this tutorial, the exe file is on the desktop, so the path is shown below; change it to match your setup
cd C:\Users\yangp\Desktop
# You can now run the following command to view the program's help documentation
FastTree.exe --help
```

Tip: I recommend using cmdhere to go directly to the folder where FastTree is located.

### 3.2 Building a tree

In this tutorial, the exe file is stored on the desktop; change the path as needed.

```shell
## Quick start—building a tree from nucleotide sequences
FastTree  -gtr -nt  nucleotides-seq.fas > tree.nwk
# -gtr builds the tree with the GTR model; the default for nucleotide sequences is the Jukes-Cantor model
# -nt specifies a nucleotide alignment; the default is a protein alignment

## Detailed examples
# 1. To build a tree from aligned protein sequences using JTT+CAT, use the following command
FastTree < alignment_file > tree_file 
FastTree alignment.file > tree_file 
# Add -wag to build the tree with the WAG+CAT model
# Add -lg to build the tree with the LG+CAT model

# 2. To build a tree from aligned nucleotide sequences using GTR+CAT, use the following command 
FastTree -gtr -nt < alignment.file > tree_file 
FastTree -gtr -nt alignment_file > tree_file 
# If you do not specify -gtr, then FastTree will use the Jukes-Cantor + CAT model instead
# If you omit the -gtr option, the tree is built with the Jukes-Cantor + CAT model
```

Note:
- **.fas** and **.nwk** are file names, and the names need to correspond
- nucleotides-seq.fas must contain **aligned and trimmed** sequences. It does not have to be a fas file—other fasta-like formats work too
- I recommend putting FastTree.exe and Alignment-seq.fas **in the same folder** to make them easier to manage
- tree.nwk is the output file. You can change its name; the format is usually nwk, and it is saved in the same directory as FastTree.exe by default
- For nwk files, the official documentation recommends **MEGA** for **relatively small** trees, **Archaeopteryx** for **relatively large** trees, and **Arb** for **very large** 16S trees
- GTR (general time reversible model) and Jukes-Cantor are both commonly used substitution models

### 3.3 Example

A screenshot of the whole process: building a tree from an aligned nucleotide sequence file called 1.fas and outputting a tree file called 1.nwk.

<img src="/images/blog/fasttree-quick-start/11-4.png" width="600" height="392" alt="A screenshot of the whole process: building a tree from an aligned nucleotide sequence file called 1.fas and outputting a tree file called 1.nwk. (Figure 11-4)" loading="lazy" decoding="async" />
