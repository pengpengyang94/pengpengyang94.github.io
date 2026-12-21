---
postSlug: swiss-pdbviewer-guide
order: 18
title: "A Brief Guide to Swiss-PdbViewer"
description: "Go to the Swiss PDB Viewer website and download the appropriate version as shown below. The program is portable and needs no installation; just double-click spdbv.exe."
date: 2020-05-14
category: "Protein structures & modeling"
lang: en
draft: false
---
## 1. Downloading Swiss-PdbViewer

Go to the [Swiss PDB Viewer](https://spdbv.vital-it.ch/) website and download the appropriate version as shown below. The program is portable and needs no installation; just double-click `spdbv.exe`.

<img src="/images/blog/swiss-pdbviewer-guide/18-1.png" width="700" height="343" alt="Go to the Swiss PDB Viewer website and download the appropriate version as shown below. The program is portable and needs no installation; just double-click spdbv.exe. (Figure 18-1)" loading="lazy" decoding="async" />

## 2. Importing and saving files

### 2.1 Importing a file

As with VMD, there are two ways to import a file:

- **Drag and drop** to import: drag the pdb file directly into the main program window
- **Click** to import: click `File` → `Open PDB File`, then select the pdb file you want to edit in the dialog box. The shortcut is `Control + O`

### 2.2 Saving a file

You can save files in several formats, most commonly **pdb** and **png**. Under `Save` in the `File` menu, `Current Layer` and `Image` save files in **pdb** and **png** format, respectively.

## 3. Overview of the main window buttons

<img src="/images/blog/swiss-pdbviewer-guide/18-2.png" width="700" height="283" alt="3. Overview of the main window buttons (Figure 18-2)" loading="lazy" decoding="async" />

## 4. Common windows in the Wind menu

### 4.1 Control Panel

<img src="/images/blog/swiss-pdbviewer-guide/18-3.png" width="700" height="430" alt="4.1 Control Panel (Figure 18-3)" loading="lazy" decoding="async" />

The **V** below each option can be selected or cleared by **left-clicking** or **left-click dragging** with the mouse. Use combinations of display effects and color markings to achieve the result you want.

### 4.2 Layers Info

<img src="/images/blog/swiss-pdbviewer-guide/18-4.png" width="700" height="136" alt="4.2 Layers Info (Figure 18-4)" loading="lazy" decoding="async" />

The other common options are explained below:

- sel: selected
- grp: group
- vis: visible
- mov: movable
- axis: show coordinate axes
- CA: show α-carbon atoms
- O: show backbone oxygen atoms
- H: show hydrogen atoms
- Hbnd: show hydrogen bonds
- Hdst: show hydrogen bond distances
- side: show side chains
- AlnW: whether it appears in the alignment window
- mdl: whether it is used as a template in homology modeling; an asterisk means it is used as a template
- SelGrp: the number of currently selected groups in each molecule

### 4.3 Alignment

Click the button indicated by the arrow in the screenshot below to display detailed sequence alignment information.

<img src="/images/blog/swiss-pdbviewer-guide/18-5.png" width="700" height="354" alt="Click the button indicated by the arrow in the screenshot below to display detailed sequence alignment information. (Figure 18-5)" loading="lazy" decoding="async" />

## 5. Color options

As with the Control Panel, you must **select the positions to color before applying color**. The Color options include some common presets that let you color in one click, which is much more convenient than coloring from the Control Panel. I recommend applying color from the Color menu first, then fine-tuning it in the Control Panel.
Select the positions to color as shown in the screenshot below, then continue with the coloring.

<img src="/images/blog/swiss-pdbviewer-guide/18-6.png" width="500" height="463" alt="Select the positions to color as shown in the screenshot below, then continue with the coloring. (Figure 18-6)" loading="lazy" decoding="async" />

### 5.1 CPK

Restore the colors of all residue groups to their standard state.

- C atoms: white
- O atoms: red
- N atoms: blue
- S atoms: yellow

<img src="/images/blog/swiss-pdbviewer-guide/18-7.png" width="400" height="317" alt="- S atoms: yellow (Figure 18-7)" loading="lazy" decoding="async" />

### 5.2 Type

Colors amino acid residues according to their chemical type.

- Nonpolar amino acids: gray
- Polar, uncharged amino acids: yellow
- Negatively charged amino acids: red
- Positively charged amino acids: blue

<img src="/images/blog/swiss-pdbviewer-guide/18-8.png" width="400" height="342" alt="- Positively charged amino acids: blue (Figure 18-8)" loading="lazy" decoding="async" />

### 5.3 B-factor

Colors by **B-factor (temperature factor)**. For an atom, the B-factor is the average distance between that atom's position in the average model and its position in other models; it reflects the fluctuation or mobility of parts of the molecule.
You can use B-factors to **judge how consistent the other models are with the average model**. If an atom's position in the measured model **does not change much**, it is shown in **dark blue**; otherwise, it is shown in **red**.

<img src="/images/blog/swiss-pdbviewer-guide/18-9.png" width="400" height="338" alt="You can use B-factors to judge how consistent the other models are with the average model. If an atom&#x27;s position in the measured model does not change much, it is shown i… (Figure 18-9)" loading="lazy" decoding="async" />

###  5.4 Secondary Structure

Colors by secondary structure; the same type of secondary structure uses the same color.

- Helix: red
- Strand: yellow
- Random coil: gray

<img src="/images/blog/swiss-pdbviewer-guide/18-10.png" width="400" height="425" alt="- Random coil: gray (Figure 18-10)" loading="lazy" decoding="async" />

### 5.5 Secondary Structure Succession

Colors by secondary structure, with a different color for each secondary structure even when it is the same type.

<img src="/images/blog/swiss-pdbviewer-guide/18-11.png" width="400" height="416" alt="Colors by secondary structure, with a different color for each secondary structure even when it is the same type. (Figure 18-11)" loading="lazy" decoding="async" />

### 5.6 Other

- **Layer**: colors by layer. One protein structure is one layer; use this when **comparing several protein structures**
- **Chain**: colors by chain
- **Accessibility**: colors according to how much each amino acid is exposed to the surrounding solvent. Low exposure is blue; full exposure to the solvent is red

## 6. Comparing protein structures

There are two ways to fit different protein 3D structures together for comparison:

1. Use the **superimpose button** in the main window. This lets you choose three atoms that correspond one-to-one for the fit
2. In the **Fit** menu, use the **Magic Fit** option. This option fits structures mainly through **sequence information**, which reveals differences

----

**References**:
swiss_pdb_viewer software introduction.pdf
Using the Swiss-PdbViewer software.pdf
