---
postSlug: pymol-command-line
order: 28
title: "PyMOL: Command-Line Notes"
description: "This post mainly records some command-line operations in PyMOL. Although the main PyMOL interface has two windows for entering commands, I find the command input box in the External GUI more convenient: not only can you view a record of the commands you enter, but you can also detach it from the main interface, enlarge it, and place it at a suitable position for command-line work. PyMOL also comes with Tab key completion, so PyMOL is fairly friendly when it comes to command-line operations."
date: 2020-08-24
category: "Protein structures & modeling"
lang: en
draft: false
---
This post mainly records some command-line operations in **PyMOL**. Although the main **PyMOL** interface has two windows for entering commands, I find the command input box in the **External GUI** more convenient: not only can you view a record of the commands you enter, but you can also detach it from the main interface, enlarge it, and place it at a suitable position for command-line work. **PyMOL** also comes with `Tab` key completion, so **PyMOL** is fairly friendly when it comes to command-line operations.

## 1. Viewing Command Help (`help` and `?`)

Both methods below can show a command's help documentation; the difference is that the former provides more comprehensive information than the latter.

```
help command
command ?
```

All **PyMOL** commands can be displayed at the address below by clicking `Help` - `PyMOL Command Reference`.
PyMOL Command Reference: http://pymol.org/pymol-command-ref.html

## 2. Viewing and Changing the Working Directory (`pwd`, `cd`, and `ls`)

`pwd`: show the current directory
`cd C:/Users/DELL/Desktop/pymol/test`: change to the **test** folder
`ls`: list the files in the current directory

Note: In **Windows**, the backslashes in the default path can be replaced with `/`.

## 3. Downloading and Loading Protein Structures (`fetch` and `load`)

Use `fetch ID` to download a protein structure. By default it downloads from the **PDB** website, and it loads automatically when the download is complete.

```python
fetch 6MVD # download the 6MVD structure in cif format
fetch 6MVD, type=pdb # download the 6MVD structure, but specify pdb as the format
fetch 6MVD, type=pdb, name=”6MVD-test” # download the 6MVD structure in pdb format, but name it 6MVD-test
```

Use `load filename` to load a protein structure. You can also use the structure's **URL** to download and load it, so the difference from `fetch` is that it cannot search by ID.

```python
load http://files.rcsb.org/download/6MVD.pdb # download 6MVD from the URL and load it
load 6MVD.pdb # load the 6MVD.pd file in the current directory
```

Note: Although both commands can download structure files, I do not recommend using **PyMOL** to download them.

## 4. Sorting, Hiding, Saving, and Deleting Objects (`order`, `disable`, `enable`, `delete`, `save`, and `remove`)

Load **6mvd** and **4hbk** in turn, then perform the following operations while watching how the objects change in the object window and the display window:

```python
order *,yes # sort by object name
order 6mvd 4hbk # sort in the specified order
disable 6mvd # hide 6mvd
enable 6mvd # show 6mvd
delete 6mvd # delete 6mvd
remove resn hoh # remove water molecules; since there is no option to delete water molecules, this removes them by matching the water residue
save 4hbk.cif # save 4hbk
disable all # delete all objects
load 4hbk.cif # load 4hbk to view water molecules
```

Note: When multiple structures are loaded, only the last one loaded is shown in the display window because of zooming. In that case, use `reset` or `orient` to display all the loaded structures.

## 5. Image-Saving Settings (`png`, `ray`, and `bg_color`)

Use `png` to output an image in **png** format. It has the following controllable parameters.
`png filename [, width [, height [, dpi [, ray]]]]`
`filename`: the name of the output image
`width` and `height`: accept three units: pixels (default), inches (in), and centimeters (cm)
`dpi`: dots-per-inch
`ray`: 0 or 1, default 0 (disabled). When set to 1, you need to run `ray` beforehand to render with ray tracing.

Use `ray` to create a ray-tracing effect, which makes the picture more attractive and realistic. Whether to use it depends on your needs.
`ray [width [,height [,antialias [,angle [,shift [,renderer [,quiet[,async ]]]]]]]]]`
`width` and `height`: same meaning as above
`antialias`: antialiasing, to make curved areas smoother
`renderer`: the renderer; it provides four modes, -1, 0, 1, or 2, corresponding to `default`, `built-in`, `pov-ray`, or `dry-run`; 0 is the default mode.

Output images have a white background by default; you can easily change it by running `bg_color white`. Note that **only** English spellings of color names are supported, while hexadecimal and RGB color formats are **not** supported. However, appending a number to a color name to adjust its transparency (as in grey30) is **partially supported**.

Here are a few examples; pay attention to the differences between the output images.

```python
png image1.png, width=1000, height=1000,dpi=300
png image2.png, 1000, 1000,dpi=300
ray 
png image3.png, 1000, 1000, dpi=300, ray=1
```

Of the three output images, image1 and image2 are exactly the same. The figure below shows how image3 differs from them. You can clearly see that the image output after running `ray` has a **shadow** effect and **smoother** curves, and it has **no background**. Overall, the image on the right looks more attractive than the image on the left, so I recommend using it.

<img src="/images/blog/pymol-command-line/28-1.png" width="1803" height="901" alt="Of the three output images, image1 and image2 are exactly the same. The figure below shows how image3 differs from them. You can clearly see that the image output after r… (Figure 28-1)" loading="lazy" decoding="async" />

## 6. Protein Representation Commands (`show` and `as`)

Both `show` and `as` can change a protein's appearance, and they are used in the same way. Strictly speaking, `as` **changes** the appearance, while `show` **displays** an appearance, which implies that multiple forms can be **layered**.

`as/show representation [, selection ]`

If you do not know what forms you can enter for `as/show`, press the `Tab` key and it will show all valid forms. `selection` specifies the part you want to change; there are many ways to write it, so after completing the preceding command, press the `Tab` key again to see what options are available. It defaults to `all`. Using the two structures from earlier as an example, run the following commands in order and observe the changes.

```python
load 6mvd.pdb
as sticks
show cartoon
load 4hbk.cif
reset
show cartoon, 4hbk
```

## 7. Setting Double-Bond Display and Sphere Size (`valence` and `sphere_scale`)

```python
load 4hbk.cif
as sticks
set valence, 0  # turn off double-bond display
set valence, 1  # turn on double-bond display

as sphere
set sphere_scale, 0.5
```

## 8. Cartoon Mode Settings (`cartoon`)

You can set this with `cartoon type, selection`. There are 10 built-in options for `type`, and the `selection` parameter works as described above.

```python
as cartoon
cartoon loop
cartoon tube
cartoon putty
cartoon automatic 
```

The `automatic` mode also includes three built-in modes (`default`, `Fancy Helices`, and `Cylindrical Helices`). Run the commands below and observe the changes.

```python
# enable Fancy mode
set cartoon_fancy_helices, 1

# enable cylindrical mode
set cartoon_cylindrical_helices, 1
# set the thickness of the cylinder
set cartoon_helix_radius,0.9
set cartoon_helix_radius,2.5
```

Turn off `Fancy` and `Cylindrical` (set the corresponding parameters to 0) to return to `default` mode.

In `default` mode, you can also set the length and width of the **α-helix**.

```python
set cartoon_oval_length, 0.8 # default is 1.20
set cartoon_oval_width, 0.2  # default is 0.25
```

## 9. Setting Colors and Transparency (`color` and `transparency`)

Use `color color [, selection ]` to set colors. Transparency is generally used when **surface** and **cartoon** are both present. Follow the commands below and observe the changes; finally, rotate the view with the mouse to get the image shown below.

```python
load 6mvd.pdb
color cyan # change the overall color to cyan
color yellow, chain A # change chain A to yellow
show cartoon # show cartoon
show surface # show surface
hide lines # hide lines
set surface_color,green # change the surface color to green
set transparency,0.6 # set the surface transparency to 0.6
set surface_quality,1 # set the surface quality
```

<img src="/images/blog/pymol-command-line/28-2.png" width="1168" height="740" alt="Use color color [, selection ] to set colors. Transparency is generally used when surface and cartoon are both present. Follow the commands below and observe the changes… (Figure 28-2)" loading="lazy" decoding="async" />

## 10. The Selection Command (`select`)

The syntax is: `select name, selection [, enable [, quiet [, merge [, state [, domain ]]]]]`

```
select chA, chain A # select chain A and name it chA
select ( resn HIS ) # select HIS
select near142, resi 142 around 5 # select the 5 residues around position 142 and name the selection near142
select catoms, elem C # select all carbon atoms and name the selection catoms
select protein, (byres polymer & name CA) # select the protein and name the selection protein
select nucleic, (byres polymer & name P) # select nucleic acids and name the selection nucleic
select rna, (byres polymer & name O2) # select RNA and name the selection rna
select dna, (nucleic & !rna) # select DNA and name the selection dna
```

## 11. Viewing Disulfide Bonds and Removing Water Molecules More Than 5 Å from the Ligand

```python
load 6mvd.pdb
show sticks, (cys/ca+cb+sg) and byres (cys/sg and bound_to cys/sg)

load 4hbk.cif
remove resn hoh and (resi 307 gap 5)
```

## 12. Superimposing Two Objects (`super` and `align`)

You can use `super` and `align` for structural superposition. Their usage is basically the same, but they suit different superposition scenarios: `super` superimposes mainly by structure and works better when sequence similarity is `low`; `align` superimposes mainly by sequence and works better when sequence similarity is greater than 30%.

```python
# automatically superpose 4hbk and 6mvd with super
super 4hbk, 6mvd

# superpose residues 2-191 of chain A in 4hbk with residues 2-191 of chain B in 6mvd
super 4hbk & resi 2-191 & chain A, 6mvd & resi 2-191 & chain B, object=supeAB

# automatically superpose 4hbk and 6mvd with align
align 4hbk, 6mvd
```

----

**References:**
[1. PyMOL Chinese tutorial](http://pymol.chenzhaoqiang.com/)
[2. PyMOL Command Reference](http://pymol.org/pymol-command-ref.html)
[3. PyMOL (1.8.6) plotting tips: cartoon and surface composite models](https://blog.csdn.net/u012325865/article/details/77489112)
