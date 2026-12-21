---
postSlug: autodock-vina-docking
order: 32
title: "Molecular Docking with AutoDock Vina"
description: "This post mainly documents the process of molecular docking with Vina on Ubuntu. It can be roughly divided into two parts: preprocessing the receptor and ligand molecules (MGLTools) and molecular docking (Vina)."
date: 2020-12-14
category: "Protein structures & modeling"
lang: en
draft: false
---
This post mainly documents the process of molecular docking with **Vina** on **Ubuntu**. It can be roughly divided into two parts: preprocessing the receptor and ligand molecules (**MGLTools**) and molecular docking (**Vina**).

## 1 Downloading and Installing MGLTools and Vina

### 2.1 Downloading and Installing **MGLTools**

```
wget http://mgltools.scripps.edu/downloads/downloads/tars/releases/REL1.5.6/mgltools_x86_64Linux2_1.5.6.tar.gz
tar -zxvf mgltools_x86_64Linux2_1.5.6.tar.gz
cd mgltools_x86_64Linux2_1.5.6
./install.sh
```

Notes:
① The link above may become invalid when the software is updated; use the link on the official website (see References) instead.
② When `install.sh` finishes running, the following prompt asks you to add the software to your environment variables and create aliases for four commands. You can skip these settings, but then you must use the **full path** when calling it.

```
-- add the /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin to the path environment variable in .cshrc or .bashrc:
.cshrc:
set path = (/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin $path)

.bashrc
export PATH=/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin:$PATH

-- create aliases in your .cshrc or .bashrc
.cshrc:
alias pmv /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/pmv
alias adt /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/adt
alias vision /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/vision
alias pythonsh /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/pythonsh

.bashrc
alias pmv='/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/pmv'
alias adt='/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/adt'
alias vision='/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/vision'
alias pythonsh='/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/pythonsh'

-- source ./initMGLtools.sh (bash) or ./initMGLtools.csh (c-shell)
```

### 2.2 Downloading and Installing **Vina**

```
wget http://vina.scripps.edu/download/autodock_vina_1_1_2_linux_x86.tgz
tar -zxvf autodock_vina_1_1_2_linux_x86.tgz
./autodock_vina_1_1_2_linux_x86/bin/vina --help
```

If you want to add it to your environment variables, add the following to `~/.bashrc` and then run `source ~/.bashrc`.

```
export PATH="/data/yangpp/soft/autodock_vina_1_1_2_linux_x86/bin:$PATH"
```

## 2 Preprocessing the Receptor and Ligand Molecules

### 2.1 Receptor Preparation

The receptor molecule requires **removal of water molecules**. You can find and delete the lines for water molecules directly in the **pdb** file, or use `remove waters` in **PyMOL** to remove the water molecules. After that, use a script in **MGLTools** to convert the **pdb** file to a **pdbqt** file. An example of using the script is shown below.

```
/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/python /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/MGLToolsPckgs/AutoDockTools/Utilities24/prepare_receptor4.py -r receptor_protein.pdb
```

Notes:
① The script above looks very long because **MGLTools** was not added to the environment variables and the script is called by its full path.
② The provided **python** script **must** be called with the **python** bundled with **MGLTools**, because probably no one still has **python2.5** installed these days!

### 2.2 Ligand Preparation

The process is roughly the same: convert the **pdb** file to a **pdbqt** file with the script below.

```
/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/python /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/MGLToolsPckgs/AutoDockTools/Utilities24/prepare_ligand4.py -l ligand_molecular.pdb
```

Note that the **parameters** passed to the two scripts are **different**!!!

## 3 Molecular Docking

### 3.1 Molecular Docking

Because **Vina** requires quite a few parameters to be set, I recommend using a **config** file to shorten the command. The **config** file used here is as follows.

```
ligand = ligand_molecular.pdbqt
receptor = receptor_protein.pdbqt
out = ligand_receptor_out.pdbqt
center_x = 66.172
center_y = 66.844
center_z = 79.808
size_x = 30
size_y = 30
size_z = 30
seed = 1234
```

Run `vina --config config.txt` directly to perform docking; docking usually takes only a few minutes. After docking finishes, a prompt like the one shown in the figure below is printed, and all docking results are stored in the **pdbqt** file specified after the `out` parameter.

<img src="/images/blog/autodock-vina-docking/32-1.png" width="798" height="844" alt="Run vina --config config.txt directly to perform docking; docking usually takes only a few minutes. After docking finishes, a prompt like the one shown in the figure belo… (Figure 32-1)" loading="lazy" decoding="async" />

The meanings of the relevant **Vina** parameters are as follows:
`ligand`, `receptor` and `out`: the ligand, receptor, and output **pdbqt** files.
`center_x`, `center_y`, `center_z`: the center coordinates of the search space.
`size_x`, `size_y`, `size_z`: the size of the search space in each dimension, centered on these coordinates, in angstroms.
`seed`: the random seed, which ensures that the results are reproducible.
`log`: write a log file.
`cpu`: set the number of threads to use.
`num_modes`: the maximum number of models to calculate; by default, 9 models are calculated.
`energy_range`: the maximum energy difference from the best binding model (default 3). For example, if the best energy value is -7.2 kcal/mol, the calculation stops at models down to -4.2 kcal/mol.
`exhaustiveness`: controls how thorough the docking is (default 8); it is proportional to time.

After reading the parameter descriptions above, you can clearly see that the parameters on the **first three lines** are **required**. The center coordinates of the search space cannot be determined directly and are relatively important, so they can be determined in the following ways.
① For this run, I used the approximate center of the binding site on the receptor for a molecule structurally similar to the ligand.
② Use the **[ Protein-ligand binding site prediction](https://zhanglab.ccmb.med.umich.edu/COACH/)** web tool to predict the position.
③ Use **Discovery Studio** software for prediction (not personally tested).

### 3.2 Converting and Viewing the Docking Results

All docking results are stored in the **pdbqt** file you specified, and the file contains only the coordinates of the ligand molecule. To view the complete 3D structure, you first need to convert the **pdbqt** file back to **pdb**, then merge the ligand **pdb** file and the receptor **pdb** file into a new **pdb** file, and finally view it in **PyMOL**.

**MGLTools** provides the `pdbqt_to_pdb.py` script for format conversion. An example of its use is shown below.

```
# pdbqt to pdb
/data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/bin/python /data/yangpp/soft/mgltools_x86_64Linux2_1.5.6/MGLToolsPckgs/AutoDockTools/Utilities24/pdbqt_to_pdb.py -f ligand_receptor_out.pdbqt

# merge ligand receptor
cat receptor_protein.pdb ligand_receptor_out.pdbqt > complex.pdb
```

Notes:
① **complex.pdb** contains the ligand's **MODEL 1** and the receptor structure; just view it in **PyMOL**.
② Why is only the **MODEL 1** structure present? Because `pdbqt_to_pdb.py` converts only the first **MODEL**. If you need to view the 3D structure of other **MODEL** entries, simply extract the information for each additional **MODEL** separately and convert it.

----

**References:**
[1. MGLTools](http://mgltools.scripps.edu/)
[2. MGLTools Downloads](http://mgltools.scripps.edu/downloads)
[3. AutoDock Vina](http://vina.scripps.edu/index.html) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[4. AutoDock Vina Downloads](http://vina.scripps.edu/download.html) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[5. Tutorial: Molecular Docking with AutoDock Vina](https://www.novopro.cn/articles/201905071181.html)
[6. Official AutoDock Vina Video Tutorial](https://www.bilibili.com/video/av44948050/)
[7. Molecular Docking Part 1 - AutoDock Installation](https://www.bilibili.com/video/BV1rJ411M7ga)
[8. Molecular Docking Part 2 - 3D Structure Preprocessing for Proteins and Small Molecules](https://www.bilibili.com/video/BV1kJ411M7vw)
[9. Molecular Docking Part 3 - Protein and Small Molecule Docking](https://www.bilibili.com/video/BV1kJ411M7tw)
[10. Molecular Docking Part 4 - Docking Result Image Processing (PyMOL)](https://www.bilibili.com/video/BV1zJ411M7Cs)
[11. Molecular Docking - Q&A (1) / AutoGrid Box Selection](https://www.bilibili.com/video/BV18K41157MG)
[12. Molecular Docking - Q&A (2) / PyMOL Visual Analysis](https://www.bilibili.com/video/BV1gZ4y147uB)
[13. Molecular Docking - Q&A (3) / PDB Format Conversion / Docking Errors](https://www.bilibili.com/video/BV1L64y1M7EK)
[14. AutoDock Vina Molecular Docking](https://blog.csdn.net/shuai_xiansen/article/details/103036976)
[15. AutoDock Vina: From Installation to Molecular Docking](http://blog.sciencenet.cn/blog-3341717-1257553.html)
