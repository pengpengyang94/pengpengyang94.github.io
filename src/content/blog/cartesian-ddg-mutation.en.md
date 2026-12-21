---
postSlug: cartesian-ddg-mutation
order: 34
title: "Calculating Single-Point Mutation Free Energies with Cartesian_ddG"
description: "This post documents the process of using Cartesian_ddG to calculate the single-point mutation free energy of a protein-ligand complex. The software version is rosetta_bin_linux_2020.28.61328_bundle."
date: 2020-12-16
category: "Protein structures & modeling"
lang: en
draft: false
---
This post documents the process of using **Cartesian_ddG** to calculate the single-point mutation free energy of a protein-ligand complex. The software version is **rosetta_bin_linux_2020.28.61328_bundle**.

## 1. Preprocessing the protein-ligand complex

### 1.1 Separating the protein and ligand molecules

Separate them according to your situation; the following commands are usually sufficient:

```shell
grep ^ATOM complex.pdb > pro.pdb
grep ^HETATM complex.pdb > lig.pdb
```

If the commands above do not achieve the desired result, modify them as needed. The commands I used to extract and separate the components are shown below; they isolate only chain A and the ligand corresponding to chain A.

```shell
$ROSETTA/main/tools/protein_tools/scripts/clean_pdb.py pro.pdb A
cat 3v4i.pdb | grep AZT | awk '($4=="A")' > lig.pdb
```

### 1.2 Adding hydrogens to the ligand

Use **babel** to add hydrogens to the ligand and convert it to the **mol2** format needed for the next step. Choose either of the commands below according to your situation.

```shell
babel -h lig.pdb lig.mol2
obabel lig.pdb -O lig.mol2 -h
```

### 1.3 Generating the small-molecule topology parameter file

Use **lig.mol2** to generate the small-molecule topology parameter file that **Rosetta** requires.

```shell
$ROSETTA/main/source/scripts/python/public/molfile_to_params.py -n LIG --extra_torsion_output lig.mol2
```

### 1.3 Generating the new complex

```shell
cat pro.pdb LIG_0001.pdb > complex.pdb
```

## 2. Relax preprocessing

Run two **relax** steps to optimize the initial structure. The time required depends on the number set by `nstruct`; the more structures, the longer it takes.

### 2.1 First **relax**

```shell
relax.static.linuxgccrelease \
  -s complex.pdb \
  -extra_res_fa LIG.params \
  -relax:constrain_relax_to_start_coords \
  -ramp_constraints false \
  -relax:coord_constrain_sidechains \
  -nstruct 10 \
  -ex1 \
  -ex2 \
  -use_input_sc \
  -flip_HNQ \
  -no_optH false
```

Use the **pdb** with the lowest **total_score** in the **score.sc** file as the input for the next **relax** step.

```shell
# Store the name of the lowest-energy pdb from the first run in relax.log
cat score.sc | tail -n +3 | awk 'BEGIN {min = 1000} {if ($2 < min) {min=$2 ;pdb=$23} } END {print "min_total_score_pdb: "pdb".pdb ("min")"}' > relax.log

# Store the name of the lowest-energy pdb from the first run in the lowest_energy variable for use in the next step
lowest_energy=`cat score.sc | tail -n +3 | awk 'BEGIN {min = 1000} {if ($2 < min) {min=$2 ;pdb=$23} } END {print pdb".pdb"}'`
```

### 2.1 Second **relax**

```shell
relax.static.linuxgccrelease \
  -s ${lowest_energy} \
  -extra_res_fa LIG.params \
  -score:extra_improper_file LIG.tors \
  -relax:constrain_relax_to_start_coords \
  -ramp_constraints true \
  -relax:coord_constrain_sidechains \
  -nstruct 10 \
  -ex1 \
  -ex2 \
  -use_input_sc \
  -flip_HNQ \
  -no_optH false \
  -relax:cartesian \
  -score:weights ref2015_cart \
  -crystal_refine
```

Again, use the **pdb** with the lowest **total_score** in the **score.sc** file as the input for the next **∆∆G** calculation.

```shell
# Append the name of the lowest-energy pdb from the second run to relax.log
cat score.sc | tail -n +3 | awk 'BEGIN {min = 1000} {if ($2 < min) {min=$2 ;pdb=$24} } END {print "min_total_score_pdb: "pdb".pdb ("min")"}' >> relax.log

# Store the name of the lowest-energy pdb from the second run in the lowest_energy variable for use in the next step
lowest_energy=`cat score.sc | tail -n +3 | awk 'BEGIN {min = 1000} {if ($2 < min) {min=$2 ;pdb=$24} } END {print pdb".pdb"}'`
```

Note: The scores produced by both **relax** steps are stored in **score.sc**, but the column containing the structure name is **different**.

## 3. Calculating the **∆∆G** of the protein-ligand complex

### 3.1 Preparing the **mutfile**

The official **mutfile** example and explanation below are fairly detailed. Here is a short explanation of the `2` on the second line: it indicates that this round has 2 mutations, so the calculated **∆∆G** is the result of combining those 2 mutations. The same logic applies to the rest.

```
total 3 #this is the total number of mutations being made.
2 # the number of mutations made
G 1 A # the wild-type aa, the residue number, and the mutant aa
W 6 Y # the wild-type aa, the residue number, and the mutant aa
1 # the number of mutations
F 10 Y # the wild-type aa, the residue number, and the mutant aa
```

This time I prepared four **mutfile** files; the contents of one of them, **S163T.mutfile**, are shown below.

```shell
total 1
1
S 163 T
```

Put the paths to all **mutfile** files in the **mutfile.list** file.

```shell
ls mutfiles/*.mutfile > mutfile.list
```

### 3.2 Running **cartesian_ddg**

Use the `run_mutations_ddg.py` script from Reference 2 to generate a **cartesian_ddg** command for each mutation and save these commands in **job.list**.

```shell
run_mutations_ddg.py \
  ${lowest_energy} mutfile.list \
  [cartesian_ddg.static.linuxgccrelease] \
  [-extra_res_fa LIG.params] \
  [-score:extra_improper_file LIG.tors] > job.list
```

Run the commands in **job.list** in parallel.

```shell
mut_number=`cat job.list | wc -l`
cat job.list | parallel -j ${mut_number}
```

### 3.3 Processing the results

Use `parse_data_ddg.py` from **Reference 2** to process the **cartesian_ddg** results and save them in **results.txt**.

```shell
# Store the paths of the ddg files for all mutations in a list
ls *ddg > list

# Summarize the results for each mutation and format the output
parse_data_ddg.py | awk 'BEGIN {print "Mutation\tΔG_fold\tΔG_bound\tΔΔG\tG_bound\tG_unbound"}{print $1,$2,$3,$4,$5,$6}' OFS='\t' > results.txt
```

The final results are shown below. The **ΔΔG** values in the fourth column are the information we need: the change in binding energy between the protein and the small molecule.

| Mutation | ΔG_fold | ΔG_bound |  ΔΔG  |  G_bound  | G_unbound |
| :------: | :-----: | :------: | :---: | :-------: | :-------: |
|  I136L   |  0.62   |   0.63   | 0.00  | -2631.221 | -2630.595 |
|  I179V   |  0.50   |   0.49   | -0.02 | -2637.268 | -2636.78  |
|  K174A   |  0.11   |   0.10   | -0.01 | -2632.656 | -2632.557 |
|  S163T   |  -2.68  |  -2.76   | -0.08 | -2634.173 | -2636.934 |

## 4. Notes on modifying the scripts

This mainly uses the two scripts `run_mutations_ddg.py` and `parse_data_ddg.py` from Reference 2. Unfortunately, both produced errors during my tests. My **Python** version is **3.7**; the required changes are recorded below.

① For the `run_mutations_ddg.py` script, you only need to change line **19** to `print(cmd)`—that is, add parentheses after `print`. You can also modify the parameters in `cartesian_ddg` on line **18** as needed.
② In the `parse_data_ddg.py` script, in addition to adding parentheses after `print` on line 39, you also need to change `BEFORE_JUMP` on line **22** and `AFTER_JUMP` on line **27** to `COMPLEX` and `OPT_APART`, respectively.

The above changes to `parse_data_ddg.py` were determined based on **Reference 4** and the comments in the script.
The script gives the following correspondences:
**WT** -- **mono** WT -- **AFTER_JUMP**
MUT -- mono MUT -- AFTER_JUMP
**B_WT** -- **bind** WT --**BEFORE_JUMP**
B_MUT -- bind MUT -- BEFORE_JUMP

**Reference 4** gives the following information:
**ddG_bind** = avrg(**COMPLEX** MUT totalscore) - avrg(**COMPLEX** WT totalscore)
**ddG_mono** = avrg(**OPT_APART** MUT totalscore) - avrg(**OPT_APAR**T WT totalscore)

From this we can see that **BEFORE_JUMP** corresponds to **COMPLEX**, and **AFTER_JUMP** corresponds to OPT_APART.

## 5. Handling related errors

The following error appears in step 3, **cartesian_ddg**. It is caused by a mismatch between the wild-type residue recorded in the **mutfile** and the residue at the corresponding position in the input protein structure.

```
ERROR: Assertion `pose.residue(resnum).name1() == wt` failed.
```

The official link (https://www.rosettacommons.org/node/3443) gives the following explanation and solution.

> Your test.pdb has zero occupancies for chain A residue 1 atoms. By default, Rosetta discards atoms with zero occupancies. The loaded pose will therefore not have a chain A residue 1 atom. This will cause the resfile reader to throw an error when you try to specify that residue, and other portions of the code will have issues if there are sequence mismatches.
> There's two ways of fixing it. The first is to edit the PDB file to place a value of 1.00 in the occupacy column. The second is to pass the flag "-ignore_zero_occupancy false" to the commandline, telling Rosetta that it shouldn't ignore atoms with zero occupancy.

## 6. Overall workflow summary

The overall workflow can be divided into two parts. The first part is file preparation, including preprocessing the protein-ligand complex and preparing the **mutfile** files. The second part is **Relax** preprocessing and running **cartesian_ddg**. The first part is more flexible and may need to be modified, while the second part only requires changing the relevant parameters according to your needs.

----

**References:**
[1.Cartesian_ddG: A faster, more accurate method for predicting single-point mutation free energy](https://zhuanlan.zhihu.com/p/65451836)
[2.Computer Aided and Genetically Encoded PROXimal decaging (CAGE-Prox)](https://github.com/wendao/CAGE-Prox)
[3.Calculate Protein Protein ΔΔG](https://www.rosettacommons.org/demos/latest/public/calculate_protein_protein_ddg/README)
[4.cartesian_ddg application](https://www.rosettacommons.org/docs/latest/cartesian-ddG)
[5.Rosetta Study Group](https://zhuanlan.zhihu.com/rosettastudy)
[6.Rosetta Tutorials, Demos, and Protocol Captures](https://www.rosettacommons.org/demos/latest/Home#tutorials)
[7.Getting started](https://www.rosettacommons.org/docs/latest/getting_started/Getting-Started)
[8.Preparing Ligands](https://www.rosettacommons.org/demos/latest/tutorials/prepare_ligand/prepare_ligand_tutorial)
[9.Ligand Docking](https://www.rosettacommons.org/demos/latest/tutorials/ligand_docking/ligand_docking_tutorial)
[10.How to prepare structures for use in Rosetta](https://www.rosettacommons.org/docs/latest/rosetta_basics/preparation/preparing-structures)
[11.ddg_monomer application](https://www.rosettacommons.org/docs/latest/application_documentation/analysis/ddg-monomer)
