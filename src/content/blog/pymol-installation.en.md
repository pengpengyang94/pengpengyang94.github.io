---
postSlug: pymol-installation
order: 27
title: "PyMOL: Installation and Getting Started"
description: "*PyMOL is a three-dimensional structure visualization program developed in Python. Personally, I think that compared with VMD and SPDBV, it is simpler and more flexible to operate, has more attractive graphics, and supports batch processing from the command line. This post mainly covers mouse-based operations."
date: 2020-08-19
category: "Protein structures & modeling"
lang: en
draft: false
---
**PyMOL** is a three-dimensional structure visualization program developed in **Python**. Personally, I think that compared with **VMD** and **SPDBV**, it is simpler and more flexible to operate, has more attractive graphics, and supports batch processing from the command line. This post mainly covers mouse-based operations.

## 1. Installation

Because **PyMOL** is developed in **Python**, you first need to install **pmw** (**Python** itself can be installed directly through **Anaconda**). It also depends on **Pmw**, which you can install ahead of time with `pip install pmw`. If your network connection is poor, you can improve it by changing the **pip** mirror, for example using the Tsinghua mirror to install it: `pip install pmw -i https://pypi.tuna.tsinghua.edu.cn/simple`.
Next, download **pymol** from the link below. It has many versions, so when downloading you need to choose according to your **system** and **Python version**. My computer is a **64-bit Windows** system with **Python** version **3.7**, so I chose to download `pymol-2.5.0a0-cp37-cp37m-win_amd64.whl` and then ran `pip install pymol-2.5.0a0-cp37-cp37m-win_amd64.whl` in **cmd** to install it. The notes that follow therefore apply to this version; older versions are not covered.

Download link: https://www.lfd.uci.edu/~gohlke/pythonlibs/

The download page includes not only **pymol** but also **pmw**, so **pmw** can likewise be installed locally using the method above, avoiding failures caused by network issues.
After installation, the launch icon is at `C:\ProgramData\Anaconda3\Scripts\pymol.exe`. Double-click it to start; I recommend sending it to the desktop as a shortcut or pinning it to the Start screen. You can also set **bdb** files to open with **PyMOL** by default.

## 2. Getting Started

### 2.1 The Main Interface

The **PyMOL** main interface is shown below. The area outlined in red is the **External GUI**; you can click `Display` - `External GUI` - `Toggle Floating` or use the shortcut `Ctrl + E` to detach it from the initial interface or merge it back in. The **External GUI** mainly has three functional parts: ② the command history window, ③ the common commands window, and ④ the command input window. The remaining parts are listed below:

- ① Menu bar
- ⑤ Visualization window
- ⑥ Object window, which displays the files being edited, similar to the concept of layers.
- ⑦ Mode window, which mainly controls the mouse mode

<img src="/images/blog/pymol-installation/27-1.png" width="1338" height="1145" alt="- ⑦ Mode window, which mainly controls the mouse mode (Figure 27-1)" loading="lazy" decoding="async" />

### 2.2 Changing the Working Directory and Loading Files

You can switch directories by clicking `File` - `Working Directory` - `Change...` or by entering a command. **I recommend** using a different working directory for each project.
There are three ways to load a file:

- Click `File` - `Open...` to load a file
- Drag a file into the visualization window
- Use the `load` command

```
# Switch to C:\Users\DELL\Desktop\pymol\pdb 
cd C:\Users\DELL\Desktop\pymol\pdb
# Show the current working directory
pwd
# Load protein.pdb 
load protein.pdb
```

**PyMOL** can download **PDB** files via `File` - `Get PDB...`. As shown below, just enter a four-letter **PDB ID** (such as **4hbk**) in the red box and click **Download** below.

<img src="/images/blog/pymol-installation/27-2.png" width="492" height="629" alt="PyMOL can download PDB files via File - Get PDB.... As shown below, just enter a four-letter PDB ID (such as 4hbk) in the red box and click Download below. (Figure 27-2)" loading="lazy" decoding="async" />

### 2.3 Simple Panning and Zooming

- Pan: hold the middle mouse button down and move the mouse
- Rotate: hold the left mouse button down and move the mouse
- Zoom: hold the right mouse button down and move the mouse
- Clip: scroll the mouse wheel

If the mouse behavior does not match the above, click `File` - `Reinitialize` - `Original Settings` to restore the default settings.

### 2.4 Setting the Background Color and Showing the Structure Sequence

Set the background color: `Display` - `Background` - `white`
Show the structure sequence: `Display` - `Sequence`, or click **S** in the **mode window**, as shown in the red box below.

<img src="/images/blog/pymol-installation/27-3.png" width="259" height="166" alt="Show the structure sequence: Display - Sequence, or click S in the mode window, as shown in the red box below. (Figure 27-3)" loading="lazy" decoding="async" />

### 2.5 Object Window

After loading the **4hbk** protein, select a few amino acids at random with the mouse. Three objects will appear in the object window: `all` represents all items included, `4hbk` is the protein just loaded, and `（sele）` is the set of amino acids you picked at random.

<img src="/images/blog/pymol-installation/27-4.png" width="412" height="167" alt="After loading the 4hbk protein, select a few amino acids at random with the mouse. Three objects will appear in the object window: all represents all items included, 4hbk… (Figure 27-4)" loading="lazy" decoding="async" />

Each entry is followed by five options, A, S, H, L, and C, which mean the following:
- A: Action, which includes a range of operations such as zooming, centering, copying, showing, and aligning.
- S: Show, for choosing different display styles.
- H: Hide, for hiding display styles; it largely corresponds to S.
- L: Label, for choosing different labeling styles.
- C: Color, for choosing different coloring styles.

#### 2.5.1 Show and Hide

Note that **Show** offers the following two ways to change the appearance. Taking **licorice** as an example:
- `S` - `licorice`: adds a **licorice** layer on top of the existing appearance
-  `S` - `as` - `licorice`: changes the appearance to **licorice**

Once you understand the difference between using **as** and not using it, change the style to what you need. **Hide** largely corresponds to **Show**, so I won't go through it item by item here.

#### 2.5.2 Action

**Action** contains a variety of functions, as shown below. Note that the items **highlighted in red** are **irreversible** operations and cannot be undone with `Ctrl + Z`.

<img src="/images/blog/pymol-installation/27-5.png" width="233" height="523" alt="Action contains a variety of functions, as shown below. Note that the items highlighted in red are irreversible operations and cannot be undone with Ctrl + Z. (Figure 27-5)" loading="lazy" decoding="async" />

##### 2.5.2.1 Display Operations in Action

**preset** in **Action** makes it easy to change the display style. The main styles are:

- simple: simple style
- ball and stick: ball-and-stick model
- b-factor putty: shows protein flexibility based on b-factor values
- pretty: an attractive cartoon style
- publication: high-quality publication standard

**preset** also includes the ability to **view hydrogen-bond interactions between a small molecule and a protein**. The steps are below; **ligand sites** offers many display options, so choose according to your needs. The figure below shows the result of the **cartoon** option, with the interaction between the small molecule and the protein displayed in red.

- `A` - `preset` - `ligand sites`

<img src="/images/blog/pymol-installation/27-6.png" width="392" height="593" alt="- A - preset - ligand sites (Figure 27-6)" loading="lazy" decoding="async" />

##### 2.5.2.2 Copying, Cutting, Deleting, and Renaming Objects in Action

- Copy: `A` - `Copy to object` - `new`
- Rename: `A` - `rename object`
- Delete: `A` - `delete object`
- Cut: **select** the part you want to cut, then click `A` - `Extract`

##### 2.5.2.3 Hydrogen and Water Operations in Action

For water molecules, the only operation is the delete option highlighted in red: `A` - `remove waters`

Hydrogen atoms are visible in **line** and **stick** mode. Taking 4hbk as an example, first change the display mode to `S` - `as` - `licorice`, then perform the following operations in order and observe the changes.

- `A` - `Hydrogens` - `add`: add all hydrogen atoms
- `A` - `Hydrogens` - `remove non polar`: remove all non-polar hydrogen atoms; you can see that all hydrogen atoms on C are removed
- `A` - `Hydrogens` - `remove`: remove all hydrogen atoms again
- `A` - `Hydrogens` - `add polar`: add polar hydrogen atoms

##### 2.5.2.4 Displaying the Protein Electrostatic Potential in Action

The operation and result are shown below:
`Action` - `generate` - `vacuum_electrostatics` - `protein contact potentia`

<img src="/images/blog/pymol-installation/27-7.png" width="737" height="646" alt="Action - generate - vacuum_electrostatics - protein contact potentia (Figure 27-7)" loading="lazy" decoding="async" />

#### 2.5.3 Color

- `C` - `by element`: color by atom type
- `C` - `by chain`: color by chain
- `C` - `by ss`: color by secondary structure
- `C` - `reds`: color everything red

#### 2.5.4 Label

After choosing the object you want to **label**, you can label it in several different ways.
- `L` - `residue`: label the amino acid residue's **three**-letter name and number on the alpha carbon
- `L` - `residue（oneletter）`: label the amino acid residue's **one**-letter name and number
- `L` - `one letter code`: label the amino acid residue's **one**-letter name
- `L` - `element symbol`: show the element name of every atom in the object
- `L` - `vdw radius`: show the van der Waals radius of atoms
- `L` - `clear`: remove all **labels** from the object

Because you will later adjust the view to different angles, the default **label** positions will very likely need adjusting. The steps are as follows:

1. Click the area outlined in red in the mode window below to change **Mouse Mode** from **Viewing** to **Editing**.

<img src="/images/blog/pymol-installation/27-8.png" width="245" height="184" alt="1. Click the area outlined in red in the mode window below to change Mouse Mode from Viewing to Editing. (Figure 27-8)" loading="lazy" decoding="async" />

2. Hold down `Ctrl` and use the **left mouse button** to drag the **label** to a suitable position. Keep the left mouse button **held down** while dragging. When you are done, do not forget to change **Mouse Mode** back to **Viewing**.

## 2.6 Measuring Distances

1. Click `Wizard` - `Measurement`. As shown below, the **Measurement** interface appears in the lower right corner.
2. Select the two atoms whose distance you want to measure. If you need to measure several distances, select the atoms in pairs.
3. When you are finished measuring, click **done** to end the measurement.

<img src="/images/blog/pymol-installation/27-9.png" width="1316" height="1125" alt="3. When you are finished measuring, click done to end the measurement. (Figure 27-9)" loading="lazy" decoding="async" />

Note: By default, measured distances keep 1 decimal place. If you want 2 decimal places, click `Setting` - `Edit All` in the menu bar, search for `label_digits`, and set the value after it to 2.

## 2.7 Mutating Amino Acid Residues

1. In the menu, click `wizard` - `mutagenesis` - `protein`. The amino acid mutation panel opens as shown below.
2. Select the amino acid you want to mutate.
3. Click `No Mutation`, then select the amino acid you want to mutate it into.
4. Click `Apply` to replace the amino acid with the target amino acid.
5. Click `Done` to finish the mutation.

<img src="/images/blog/pymol-installation/27-10.png" width="1336" height="1125" alt="5. Click Done to finish the mutation. (Figure 27-10)" loading="lazy" decoding="async" />

## 2.8 Setting Transparency and Lighting Mode

Transparency settings are under `Transparency` in `Setting`. There you can set **transparency for different modes** (such as cartoon, surface, and stick) and choose from 4 different preset **transparency methods**; you can adjust them as needed and observe the effect.

Lighting modes are under `lighting Settings` in `Plugin`. It has 5 preset types (default, metal, plastic, rubber, and X-ray); modify them as needed.

<img src="/images/blog/pymol-installation/27-11.png" width="856" height="745" alt="Lighting modes are under lighting Settings in Plugin. It has 5 preset types (default, metal, plastic, rubber, and X-ray); modify them as needed. (Figure 27-11)" loading="lazy" decoding="async" />

## 2.9 Mouse Selection Modes

As shown below, here is a brief introduction to the **Selecting** modes when **Mouse Mode** is **Viewing**:
- Residues: residue selection mode
- Chain: chain selection mode
- Segments: segment mode
- Objects: object mode
- Molecules: molecule selection mode
- C-alphas: alpha-carbon mode
- Atoms: atom selection mode

<img src="/images/blog/pymol-installation/27-12.png" width="258" height="190" alt="- Atoms: atom selection mode (Figure 27-12)" loading="lazy" decoding="async" />

## 2.10 Saving the Project and Exporting Results

- `File` - `Save Session`: save as a pse file, which makes it easy to return to and adjust.
- `File` - `export image as` - `png`: save an image. You can use the `Draw/Ray` button shown below to save the image after setting its size and resolution.
- `File` - `export molecule`: then select the object to export from the `selection` dropdown; all represents all objects.

<img src="/images/blog/pymol-installation/27-13.png" width="234" height="93" alt="- File - export molecule: then select the object to export from the selection dropdown; all represents all objects. (Figure 27-13)" loading="lazy" decoding="async" />

----

**References:**
[1. PyMOL Chinese tutorial](http://pymol.chenzhaoqiang.com/)
[2. Free open-source (non-Edu) PyMOL installation tutorial](https://www.novopro.cn/articles/201906121184.html)
[3. How to install PyMOL on Windows 10?](https://jingyan.baidu.com/article/6f2f55a16dacf9b5b93e6cc0.html)
[4. PyMOL | PyMOL plotting tutorial (Part 1)](https://blog.csdn.net/u012325865/article/details/105267132?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522159779951819724843357047%2522%252C%2522scm%2522%253A%252220140713.130102334.pc%255Fblog.%2522%257D&request_id=159779951819724843357047&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~blog~first_rank_v2~rank_blog_v1-1-105267132.pc_v2_rank_blog_v1&utm_term=pymol&spm=1018.2118.3001.4187)
[5. High-quality PyMOL plotting tutorial](https://blog.csdn.net/weixin_44887662/article/details/89156912) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[6. PyMOL (1.8.6) plotting tips: cartoon and surface composite models](https://blog.csdn.net/u012325865/article/details/77489112)
[7. Tutorial: Predicting mutant protein structures with PyMOL and Chimera](https://novopro.cn/articles/201908091185.html)
