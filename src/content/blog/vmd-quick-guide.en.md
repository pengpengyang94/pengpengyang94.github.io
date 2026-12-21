---
postSlug: vmd-quick-guide
order: 19
title: "A Quick Guide to VMD"
description: "*VMD is mainly used to visualize three-dimensional protein structures, but its capabilities go far beyond that. This article only covers some basic operations."
date: 2020-05-15
category: "Protein structures & modeling"
lang: en
draft: false
---
**VMD** is mainly used to visualize three-dimensional protein structures, but its capabilities go far beyond that. This article only covers some basic operations.

## 1. Downloading and Installing **VMD**

Go to the [**VMD website**](http://www.ks.uiuc.edu/Research/vmd/) and follow the arrow in the screenshot below to open the download page.

<img src="/images/blog/vmd-quick-guide/19-1.png" width="500" height="250" alt="Go to the VMD website and follow the arrow in the screenshot below to open the download page. (Figure 19-1)" loading="lazy" decoding="async" />

The download page is shown below. **VMD** supports all three major operating systems, which is a nice touch. Once the download is complete, double-click to install; no additional libraries or language runtime are needed, which makes it very convenient.

<img src="/images/blog/vmd-quick-guide/19-2.png" width="500" height="204" alt="The download page is shown below. VMD supports all three major operating systems, which is a nice touch. Once the download is complete, double-click to install; no additi… (Figure 19-2)" loading="lazy" decoding="async" />

## 2. Importing and Saving Files and Exporting Images

When you open **VMD**, the three windows shown below appear. The **left** window is the 3D image display, the **upper right** is the **VMD** main menu, and the **lower right** is the **Windows** **cmd** window (note: each platform has its own command-line window).

<img src="/images/blog/vmd-quick-guide/19-3.png" width="600" height="343" alt="When you open VMD, the three windows shown below appear. The left window is the 3D image display, the upper right is the VMD main menu, and the lower right is the Windows… (Figure 19-3)" loading="lazy" decoding="async" />

### 2.1 Importing **pdb** Files

There are two ways to import a **pdb** file: drag the **pdb** file directly onto the **VMD** main menu or the **display window**, or click the import option in the **VMD** main menu. The process is shown below.

<img src="/images/blog/vmd-quick-guide/19-4.png" width="350" height="193" alt="There are two ways to import a pdb file: drag the pdb file directly onto the VMD main menu or the display window, or click the import option in the VMD main menu. The pro… (Figure 19-4)" loading="lazy" decoding="async" />

After you make the selections shown above, the dialog below appears. In this example, I'll import one of the **pdb** files that comes with the software.

<img src="/images/blog/vmd-quick-guide/19-5.png" width="500" height="203" alt="After you make the selections shown above, the dialog below appears. In this example, I&#x27;ll import one of the pdb files that comes with the software. (Figure 19-5)" loading="lazy" decoding="async" />

After importing, the file is listed in the **VMD** main menu as shown below. You can import **multiple pdb** files and work with them.

<img src="/images/blog/vmd-quick-guide/19-6.png" width="500" height="244" alt="After importing, the file is listed in the VMD main menu as shown below. You can import multiple pdb files and work with them. (Figure 19-6)" loading="lazy" decoding="async" />

The red circles in the screenshot above have the following meanings:

- `T`  top puts the file on top, **similar** to a layer; this matters when multiple 3D structures are loaded
- `A`  active means active; clicking it makes the file **inactive**
- `D`  displayed means displayed; clicking it makes the file **not displayed**
- `F`  fixed means fixed; clicking it makes the file **not fixed**
- A **red** letter means **active**; black means inactive

### 2.2 Saving a **pdb** File

Save the modified **pdb** file as shown in the screenshot below.

<img src="/images/blog/vmd-quick-guide/19-7.png" width="350" height="165" alt="Save the modified pdb file as shown in the screenshot below. (Figure 19-7)" loading="lazy" decoding="async" />

### 2.3 Exporting Images

When you export the image, I recommend **not omitting** the file format from the filename, as shown below.

<img src="/images/blog/vmd-quick-guide/19-8.png" width="400" height="331" alt="When you export the image, I recommend not omitting the file format from the filename, as shown below. (Figure 19-8)" loading="lazy" decoding="async" />

The default background is black, but figures generally need a **white** background. Change the background to white as shown below.

<img src="/images/blog/vmd-quick-guide/19-9.png" width="400" height="386" alt="The default background is black, but figures generally need a white background. Change the background to white as shown below. (Figure 19-9)" loading="lazy" decoding="async" />

Usually you also need to **remove the axes**; the screenshot below shows how.

<img src="/images/blog/vmd-quick-guide/19-10.png" width="350" height="346" alt="Usually you also need to remove the axes; the screenshot below shows how. (Figure 19-10)" loading="lazy" decoding="async" />

## 3. A Basic Overview of the VMD Main Menu

The **VMD Main** window has seven menus across the top. Their main functions are as follows:

- `File`: import files, export files, save files, quit the program, and so on
- `Molecule`: set T, A, D, and F for loaded files, rename or delete them, and so on; see **Importing a pdb File** above for details
- `Graphics`: adjust the appearance of the 3D structure, such as its style and colors
- `Display`: change how the 3D structure is shown, such as the viewing angle, lighting, axes, and background
- `Mouse`: set the mouse mode for panning, zooming, and so on
- `Extensions`: additional features

The display area for an imported 3D structure was described in the previous section. The red box in the screenshot below highlights the playback controls used when a molecular dynamics simulation file is loaded, much like the controls on a video player for progress, speed, and playback mode.

<img src="/images/blog/vmd-quick-guide/19-11.png" width="400" height="188" alt="The display area for an imported 3D structure was described in the previous section. The red box in the screenshot below highlights the playback controls used when a mole… (Figure 19-11)" loading="lazy" decoding="async" />

### 3.1 **Representations** under **Graphics**

#### 3.1.1 Style, Color, and Selection

As shown below, we mainly use the **Representations** window to edit the 3D structure. By changing **Style**, **Color**, and **Selection**, we can style the structure to better convey the point of the figure (in short, make it look nicer).

<img src="/images/blog/vmd-quick-guide/19-12.png" width="500" height="583" alt="As shown below, we mainly use the Representations window to edit the 3D structure. By changing Style, Color, and Selection, we can style the structure to better convey th… (Figure 19-12)" loading="lazy" decoding="async" />

- `Style` corresponds to **Drawing Method** below; common choices include **Lines**, **Bonds**, **DynamicBonds**, **VDW**, and **CPK**
- `Color` corresponds to **Coloring Method** below; common choices are **Name** and **Element**
- `Selection` corresponds to **Selected Atoms** below. Here you can enter the names of the atoms you want to modify, and you can view the atoms in the file as shown below
- `Material` selects the transparency of the display: **opaque** means fully opaque, and the other options are different transparent styles.

<img src="/images/blog/vmd-quick-guide/19-13.png" width="300" height="356" alt="- Material selects the transparency of the display: opaque means fully opaque, and the other options are different transparent styles. (Figure 19-13)" loading="lazy" decoding="async" />

#### 3.1.2 Layers

To make more complex images, you need to introduce **layers** and stack them to create structural representations that highlight your point more clearly.
Click **Create Rep** in the screenshot below to create another 3D structure identical to the current one, that is, a new layer, and click **Delete Rep** to delete a layer. **Double-click** to choose whether a layer is displayed; **black** means **displayed** and **red** means **hidden**. Edit the different layers and then stack them to get the structural representation you want.

<img src="/images/blog/vmd-quick-guide/19-14.png" width="300" height="646" alt="Click Create Rep in the screenshot below to create another 3D structure identical to the current one, that is, a new layer, and click Delete Rep to delete a layer. Double… (Figure 19-14)" loading="lazy" decoding="async" />

### 3.2 **Display**

The main options in the **Display** menu are explained in the screenshot below.

<img src="/images/blog/vmd-quick-guide/19-15.png" width="400" height="429" alt="The main options in the Display menu are explained in the screenshot below. (Figure 19-15)" loading="lazy" decoding="async" />

### 3.3 **Mouse**

The main options in the **Mouse** menu are explained below. The single letter after each item is its keyboard shortcut.

<img src="/images/blog/vmd-quick-guide/19-16.png" width="500" height="252" alt="The main options in the Mouse menu are explained below. The single letter after each item is its keyboard shortcut. (Figure 19-16)" loading="lazy" decoding="async" />

## 4. Worked Example

The example structure is shown below; this section explains how to create this figure.

<img src="/images/blog/vmd-quick-guide/19-17.png" width="500" height="587" alt="The example structure is shown below; this section explains how to create this figure. (Figure 19-17)" loading="lazy" decoding="async" />

The screenshot above has the following features:

- A semitransparent protein surface
- A model of the protein's secondary structure, with different colors marking different secondary structures
- **ALA** shown in a red ball-and-stick model with a text label

This figure is made by overlapping three layers, each edited using one of three **Style** settings: **Surf**, **CPK**, and **NewCartoon**.
The exact steps are as follows (starting after the file has been imported):

### 4.1 Editing the **Surf** Layer

1. **Display** → **Render Mode** → **GLSL**
1. **Graphics** → **Representations**
1. Make the changes shown below to finish editing the layer

<img src="/images/blog/vmd-quick-guide/19-18.png" width="500" height="478" alt="1. Make the changes shown below to finish editing the layer (Figure 19-18)" loading="lazy" decoding="async" />

### 4.2 Editing the **NewCartoon** Layer

1. Click **Create Rep** to create a new layer
1. Make the changes shown below to finish editing the layer

<img src="/images/blog/vmd-quick-guide/19-19.png" width="500" height="481" alt="1. Make the changes shown below to finish editing the layer (Figure 19-19)" loading="lazy" decoding="async" />

### 4.3 Editing the **CPK** Layer

1. Click **Create Rep** to create a new layer
1. Make the changes shown below to finish editing the layer

<img src="/images/blog/vmd-quick-guide/19-20.png" width="500" height="475" alt="1. Make the changes shown below to finish editing the layer (Figure 19-20)" loading="lazy" decoding="async" />

3. **Mouse** → **Label** → **Atoms** sets the mouse to label mode. Then just click the atom you want to label in the structure window
4. Set the **color** of the **label** as shown below

<img src="/images/blog/vmd-quick-guide/19-21.png" width="500" height="518" alt="4. Set the color of the label as shown below (Figure 19-21)" loading="lazy" decoding="async" />

5. Set the **size** and **thickness** of the **label** as shown below

<img src="/images/blog/vmd-quick-guide/19-22.png" width="500" height="442" alt="5. Set the size and thickness of the label as shown below (Figure 19-22)" loading="lazy" decoding="async" />

At this point, you can handle most editing needs. This article has only covered the common ones; explore the rest on your own if you're interested, such as the extensions.

----

**References**:
[1. Visualizing protein tertiary structure with VMD](https://www.jianshu.com/p/c875b1254959)
[2. VMD basics video tutorial](https://www.bilibili.com/video/av45744144?from=search&seid=7907549838235692870)
