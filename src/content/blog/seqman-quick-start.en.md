---
postSlug: seqman-quick-start
order: 1
title: "SeqMan Quick Start Guide"
description: "SeqMan is a component of DNASTAR whose main purpose is sequence alignment and assembly. It is practical and easy to use."
date: 2019-03-05
category: "Bioinformatics tools"
lang: en
draft: false
---
SeqMan is a component of **DNASTAR** whose main purpose is sequence alignment and assembly. It is practical and easy to use.

## Installing the Software

Once **DNASTAR** is installed, you can use **SeqMan**. Its location after installation is shown below.

<img src="/images/blog/seqman-quick-start/1-1.png" width="200" height="312" alt="The Lasergene program menu with SeqMan highlighted in a red box" loading="lazy" decoding="async" />

## Importing Sequences

SeqMan supports common sequence files in the `.fast` format as well as sequences saved in `.txt` files. However, importing a `.txt` file creates an extra file; it does not affect sequence assembly.
The default SeqMan start screen is shown below. You can click `Add Sequence` to add sequences, or drag sequences directly into the sequence box shown below (recommended).

<img src="/images/blog/seqman-quick-start/1-2.png" width="300" height="224" alt="The SeqMan start screen showing the controls for adding sequences and starting assembly" loading="lazy" decoding="async" />

## Assembling Sequences

After importing the sequences, click `Assemble` to assemble them. (Note: if there are too many sequences, the following prompt appears; just click `Use Pro`.)

<img src="/images/blog/seqman-quick-start/1-3.png" width="400" height="193" alt="SeqMan prompt asking whether to use the Classic or Pro assembler" loading="lazy" decoding="async" />

When assembly is complete, you will see results like those below. `Contig` is an assembled sequence; choose the one that suits your needs (for example, `Contig4` below is 10,000 bp, matching the roughly 9,000 bp full length of 3b, so `Contig4` can be considered the assembly you need). Double-click `Contig` to view the assembly result.

<img src="/images/blog/seqman-quick-start/1-4.png" width="250" height="419" alt="The SeqMan assembly results list with the roughly 10,000 bp Contig 4 outlined in red" loading="lazy" decoding="async" />

## Viewing the Results

### Overview of the Results Screen

Double-clicking `Contig` opens the screen shown below. A brief explanation follows:
**Red 1** - adjusts the spacing between bases in the sequence
**Red 2** - the base position where the cursor is (note that the same base is at a different position before and after assembly)
**Red 3** - sequence name
**Red 4** - sequence direction; a green arrow indicates `5'` to `3'`, while red indicates the opposite
**Red 5** - position in the assembled sequence

<img src="/images/blog/seqman-quick-start/1-5.png" width="600" height="240" alt="The SeqMan results screen with five interface areas marked by numbered red labels" loading="lazy" decoding="async" />

### Finding Variant Sites

As shown in the figure, click the red-circled area at the bottom left of the interface and select `SNP` in the dialog that appears. Click `Find Previous` or `Find Next` to go to the variant site before or after the current position.

<img src="/images/blog/seqman-quick-start/1-6.png" width="500" height="396" alt="The Search dialog in SeqMan with the SNP option and the Find Previous and Find Next buttons outlined" loading="lazy" decoding="async" />

Tips: The `《` and `》` to the left of `‘SNP’` in the figure can also be used to view the previous and next variant sites.

The figure below shows the mutation-site view, where the color of the bases changes to highlight variant sites.

<img src="/images/blog/seqman-quick-start/1-7.png" width="600" height="270" alt="A variant-site view in SeqMan with bases colored to highlight differences" loading="lazy" decoding="async" />
