---
postSlug: obtaining-protein-structures
order: 4
title: "Obtaining 3D Protein Structures"
description: "If the 3D protein structure you're interested in has already been solved by someone else, just open the PDB website, search for it, and download it, as shown in the red boxes below. Open the downloaded PDB-format file in VMD to view and modify the protein."
date: 2019-06-08
category: "Protein structures & modeling"
lang: en
draft: false
---
If the 3D protein structure you're interested in has already been solved by someone else, just open the [PDB website](http://www.rcsb.org/), search for it, and download it, as shown in the red boxes below. Open the downloaded **PDB-format file** in **VMD** to view and modify the protein.

<img src="/images/blog/obtaining-protein-structures/4-1.png" width="500" height="239" alt="If the 3D protein structure you&#x27;re interested in has already been solved by someone else, just open the PDB website, search for it, and download it, as shown in the red b… (Figure 4-1)" loading="lazy" decoding="async" />

If, unfortunately, it hasn't been solved yet, there are two routes you can take. If money is no object, you can extract the protein yourself and use NMR to solve the 3D structure; if you're on a budget, you can predict the 3D structure with a website or a computer. This post focuses on the budget route: predicting the 3D structure.

## Predicting 3D Protein Structures

The structure prediction workflow is shown below. Work through the four methods **from top to bottom**, in order, until you obtain an acceptable model.

<img src="/images/blog/obtaining-protein-structures/4-2.png" width="600" height="187" alt="The structure prediction workflow is shown below. Work through the four methods from top to bottom, in order, until you obtain an acceptable model. (Figure 4-2)" loading="lazy" decoding="async" />

The four approaches in the image above correspond to four classes of methods (try them in the order below, since the computational cost increases each time).
1. Homology modeling: SWISS-MODEL
1. Threading: I-TASSER
1. Ab initio modeling: QUARK
1. Hybrid modeling: Robetta

### SWISS-MODEL

[SWISS-MODEL website](https://www.swissmodel.expasy.org/)

Structure prediction is based on the principle that proteins with similar amino acid sequences generally have similar 3D structures.
The specific steps are as follows:
1. On the website, click **Start Modeling** to enter the prediction interface.

<img src="/images/blog/obtaining-protein-structures/4-3.png" width="500" height="114" alt="1. On the website, click Start Modeling to enter the prediction interface. (Figure 4-3)" loading="lazy" decoding="async" />

2. Copy the **amino acid sequence** into the sequence box, or upload a prepared amino acid sequence. After you place the sequence and click **Build Model**, you will be taken to the ***running*** page. Wait a few minutes, then check the results.

<img src="/images/blog/obtaining-protein-structures/4-4.png" width="500" height="200" alt="2. Copy the amino acid sequence into the sequence box, or upload a prepared amino acid sequence. After you place the sequence and click Build Model, you will be taken to… (Figure 4-4)" loading="lazy" decoding="async" />

**3. Understanding the results page**

<img src="/images/blog/obtaining-protein-structures/4-5.png" width="600" height="327" alt="3. Understanding the results page (Figure 4-5)" loading="lazy" decoding="async" />

First, check the **template similarity (Seq Identity)**. If you want to publish the results in a paper, it needs to be **at least 30%**; for a thesis, at least 20% is enough.
Once the similarity meets the requirement, download the built model file. In the **Structure Assessment** section in the image above, you can choose to download a file in **pdb** format. Clicking the download icon at the very top also gives you a **pdb** file, but what is downloaded there is a complete report: after extracting it, click the **file ending in html** to open the report, then click the red-circled area in the image below to display the contents of the **pdb** file. You can use the path shown in the **browser address bar** to locate the file.

<img src="/images/blog/obtaining-protein-structures/4-6.png" width="500" height="83" alt="Once the similarity meets the requirement, download the built model file. In the Structure Assessment section in the image above, you can choose to download a file in pdb… (Figure 4-6)" loading="lazy" decoding="async" />

SWISS-MODEL provides two scores:
- GMQE: confidence range 0–1; the larger the value, the higher the quality
- QMEAN: confidence range -4 to 0; the closer the value is to 0, the higher the quality

### I-TASSER

[I-TASSER website](https://zhanglab.ccmb.med.umich.edu/I-TASSER/)

According to statistics from the PDB website, about 100,000 protein structures are known, but only 1,393 distinct structural topologies exist among them, and no new structural topologies have appeared since 2008. I-TASSER is based on this: it predicts 3D structures by choosing the structural topology with the lowest matching energy.

The specific procedure is as follows:
1. Go to the website, submit your sequence, enter your email address and password, and click **Run I-TASSER**.

There are a few points to keep in mind:

- The email address must be an academic email address, i.e. one ending in edu
- You must register a new email address before use. Registration details are sent to that address; the key is to obtain the registration password, which contains spaces.
- You will need to wait a while—about 2–3 days—for the results

<img src="/images/blog/obtaining-protein-structures/4-7.png" width="500" height="399" alt="- You will need to wait a while—about 2–3 days—for the results (Figure 4-7)" loading="lazy" decoding="async" />

2. After a successful submission, you will see the message below, which gives you an ID and a URL.
There are a few points to keep in mind:

- The URL is needed to view the results, so you can make a note of it; you will also receive an email saying that the run has finished

<img src="/images/blog/obtaining-protein-structures/4-8.png" width="500" height="58" alt="- The URL is needed to view the results, so you can make a note of it; you will also receive an email saying that the run has finished (Figure 4-8)" loading="lazy" decoding="async" />

- Use the ID to view information about the submitted task. Click **Queue** on the main page and look it up by ID, as shown below

<img src="/images/blog/obtaining-protein-structures/4-9.png" width="500" height="197" alt="- Use the ID to view information about the submitted task. Click Queue on the main page and look it up by ID, as shown below (Figure 4-9)" loading="lazy" decoding="async" />

- A user can submit only one task, and an IP address can submit only one task

3. Results page overview
Analysis results: [link](https://zhanglab.ccmb.med.umich.edu/I-TASSER/output/S467066/)

From top to bottom:
3.1 The submitted sequence
3.2 Predicted secondary structure
3.3 Predicted residue solvent accessibility (9 means fully exposed, 0 means fully buried)
3.4 Predicted normalized B-factor
The B-factor can be thought of as the relative vibration of different parts of the structure. Atoms with low B-factors belong to well-ordered regions of the structure, while atoms with high B-factors generally belong to very flexible, mobile regions.

3.5 The top 10 template sequences used for modeling
**3.6 The 5 predicted models.** The image below shows how to download the pdb files for the predicted models.

<img src="/images/blog/obtaining-protein-structures/4-10.png" width="300" height="346" alt="3.6 The 5 predicted models. The image below shows how to download the pdb files for the predicted models. (Figure 4-10)" loading="lazy" decoding="async" />

The image above contains three parameters, whose meanings are as follows:
- **C-score**: model quality score, ranging from -5 to 2; the **larger** the value, the **higher** the model quality
- **Estimated TM-score**: pairwise structural similarity score; **> 0.5** means a **reliable** model, while **< 0.17** means a random model that is **unreliable**
- **Estimated RMSD**: distance deviation between the two structures

3.7 Structures in the PDB database that are similar to the top-ranked model
As shown below, you can download the corresponding structures and alignment files comparing the 3D structures of the proteins.

<img src="/images/blog/obtaining-protein-structures/4-11.png" width="450" height="240" alt="As shown below, you can download the corresponding structures and alignment files comparing the 3D structures of the proteins. (Figure 4-11)" loading="lazy" decoding="async" />

3.8 Function prediction
It includes the following three items:

- Predicted ligands that can bind to the protein, along with their ligand-binding sites
- Enzymes and enzyme active sites
- GO analysis results for proteins whose structures in the PDB database are similar to the top-ranked model

### QUARK

[QUARK ONLINE](https://zhanglab.ccmb.med.umich.edu/QUARK/)

Ab initio prediction of tertiary structure is suitable when there is no homologous template and the amino acid sequence is no more than 200 residues long. It simulates all possible conformations of the peptide in three-dimensional space and calculates the one with the lowest free energy.

Both websites were built by the same lab, so their operation and style are fairly similar. The steps are as follows:
1. Go to the website, submit your sequence, enter your email address and password, and click **Run QUARK**.

A few points to note:

- The email address must be an academic email address, i.e. one ending in edu
- The password is not shared with I-TASSER; you need to register again

<img src="/images/blog/obtaining-protein-structures/4-12.png" width="500" height="579" alt="- The password is not shared with I-TASSER; you need to register again (Figure 4-12)" loading="lazy" decoding="async" />

2. The results will also be sent to your email.

3. The results are similar to those for I-TASSER. From top to bottom, they are as follows:
3.1 The submitted sequence
3.2 Predicted secondary structure
3.3 Predicted residue solvent accessibility (9 means fully exposed, 0 means fully buried)
3.4 The top 5 predicted models: click `Download Model 1` as shown below to download the pdb file.

<img src="/images/blog/obtaining-protein-structures/4-13.png" width="300" height="352" alt="3.4 The top 5 predicted models: click Download Model 1 as shown below to download the pdb file. (Figure 4-13)" loading="lazy" decoding="async" />

### Robetta

[Robetta website](http://robetta.bakerlab.org/)

It combines homology modeling, threading, and ab initio modeling. The amino acid sequence is divided into segments, and different segments are built with different methods.

The specifics are shown in the images below:

<img src="/images/blog/obtaining-protein-structures/4-14.png" width="500" height="374" alt="The specifics are shown in the images below: (Figure 4-14)" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-15.png" width="500" height="281" alt="The specifics are shown in the images below: (Figure 4-15)" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-16.png" width="500" height="266" alt="The specifics are shown in the images below: (Figure 4-16)" loading="lazy" decoding="async" />

### Model Quality Assessment

After a model is predicted, three evaluation programs must judge it acceptable before it can be used. Download the PDB file and submit it to the evaluation programs.

[**SAVES**](http://servicesn.mbi.ucla.edu/SAVES/) (⚠️ Broken link: HTTP 404, checked on 2026-12-20) provides six programs for evaluation at once; if **three pass**, the model is usable. Submit the pdb file as shown below, and the evaluation will run.

<img src="/images/blog/obtaining-protein-structures/4-17.png" width="300" height="340" alt="After a model is predicted, three evaluation programs must judge it acceptable before it can be used. Download the PDB file and submit it to the evaluation programs. (Figure 4-17)" loading="lazy" decoding="async" />

By default, CRYST is not checked on the website. The other five programs are described below:

- **Verify 3D**
If more than **80%** of the residues have a **3D-1D score >= 0.2**, the model quality is **acceptable**; regions below 0.2 need further refinement.

<img src="/images/blog/obtaining-protein-structures/4-18.png" width="550" height="207" alt="If more than 80% of the residues have a 3D-1D score &gt;= 0.2, the model quality is acceptable; regions below 0.2 need further refinement. (Figure 4-18)" loading="lazy" decoding="async" />

- **ERRAT**
Calculates the number of non-bonded interactions between pairs of different atom types (side chains) within a 0.35 nm range; a score **>85 is good**, **crystal structures can reach 95**, and **generally** results are **within 91**.
- **PROVE**
Measures the difference from a precomputed series of standard volumes, expressed as a z-score, indicating how well the template protein matches the test protein; **the higher the better**.
- **PROCHECK**
The Ramachandran plot checks whether the Cα dihedral angles are reasonable. In an acceptable model, more than **90%** of the residues should fall in the **red** (allowed) and **bright yellow** (additionally allowed) regions; residues that fall in other regions should be inspected and corrected. View the Ramachandran plot as shown below.

<img src="/images/blog/obtaining-protein-structures/4-19.png" width="250" height="297" alt="The Ramachandran plot checks whether the Cα dihedral angles are reasonable. In an acceptable model, more than 90% of the residues should fall in the red (allowed) and bri… (Figure 4-19)" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-20.png" width="300" height="374" alt="The Ramachandran plot checks whether the Cα dihedral angles are reasonable. In an acceptable model, more than 90% of the residues should fall in the red (allowed) and bri… (Figure 4-20)" loading="lazy" decoding="async" />

- **WHATCHECK**
Shows the differences between the submitted protein structure and normal structures. There are many metrics, so the results take a while; lots of green means it passed.

The overall result is shown below:

<img src="/images/blog/obtaining-protein-structures/4-21.png" width="600" height="115" alt="The overall result is shown below: (Figure 4-21)" loading="lazy" decoding="async" />

## Evaluating the Effects of Nucleic Acid Mutations on Proteins (Focus on Online Tools)

### PolyPhen-2

[PolyPhen-2 website](http://genetics.bwh.harvard.edu/pph2/)

PolyPhen-2 studies the relationship between **nucleotide polymorphisms** and **phenotypes**. Here, nucleotide polymorphism refers to sites of nonsynonymous mutations—**nonsynonymous SNP** sites, abbreviated nsSNPs. Phenotype means protein structure and function. Note that PolyPhen-2 **only works for humans**.

When PolyPhen-2 predicts the effect of an amino acid change on a protein, it provides two sets of modeling data, HumDiv and HumVar. Both give three values: the probability that protein structure and function are altered, the false positive rate (FPR), and the true positive rate (TPR).
- HumVar is used to evaluate mutation sites associated with **Mendelian genetic diseases**
- HumDiv is used to evaluate mutation sites associated with **complex diseases** or phenotypes

**Interface overview**

<img src="/images/blog/obtaining-protein-structures/4-22.png" width="400" height="194" alt="Interface overview (Figure 4-22)" loading="lazy" decoding="async" />

- Protein or SNP identifier: Enter the protein or nucleotide ID. By default, protein sequences support UniProtKB, RefSeq, and Ensembl IDs, and nucleotide sequences support dbSNP IDs (i.e., rs11689281)
- Protein sequence in FASTA format: If you do not enter an ID, you can enter a protein sequence in FASTA format directly in this field
- Position: Enter the position of the mutated amino acid
- Substitution: Use AA1 to select the original amino acid and AA2 to select the mutated amino acid
- Query description: Enter a name for this prediction (anything you like is fine)

After filling in the fields above and clicking **Submit Query**, the page shown below will appear. Click **Refresh**; once **View** appears under **Results**, click **View** to enter the results page.

<img src="/images/blog/obtaining-protein-structures/4-23.png" width="400" height="309" alt="After filling in the fields above and clicking Submit Query, the page shown below will appear. Click Refresh; once View appears under Results, click View to enter the res… (Figure 4-23)" loading="lazy" decoding="async" />

**Understanding the results**
The results page is divided into two parts, Query and Results. Query describes the protein in the input file, while Results is further divided into three parts: Prediction/Confidence, Multiple sequence alignment, and 3D Visualization.

<img src="/images/blog/obtaining-protein-structures/4-24.png" width="400" height="204" alt="The results page is divided into two parts, Query and Results. Query describes the protein in the input file, while Results is further divided into three parts: Predictio… (Figure 4-24)" loading="lazy" decoding="async" />

1.Prediction/Confidence
Based on HumDiv and HumVar, a score between 0 and 1 is given. The closer it is to 1, the more likely the amino acid substitution is to affect protein structure and function.

<img src="/images/blog/obtaining-protein-structures/4-25.png" width="500" height="271" alt="Based on HumDiv and HumVar, a score between 0 and 1 is given. The closer it is to 1, the more likely the amino acid substitution is to affect protein structure and functi… (Figure 4-25)" loading="lazy" decoding="async" />

2.Multiple sequence alignment
The multiple sequence alignment results

<img src="/images/blog/obtaining-protein-structures/4-26.png" width="400" height="222" alt="The multiple sequence alignment results (Figure 4-26)" loading="lazy" decoding="async" />

3.3D Visualization
The protein's 3D structure

<img src="/images/blog/obtaining-protein-structures/4-27.png" width="400" height="249" alt="The protein&#x27;s 3D structure (Figure 4-27)" loading="lazy" decoding="async" />

You can export the 3D structure as shown below, then import it into VMD to modify it

<img src="/images/blog/obtaining-protein-structures/4-28.png" width="400" height="259" alt="You can export the 3D structure as shown below, then import it into VMD to modify it (Figure 4-28)" loading="lazy" decoding="async" />

**Predicting multiple sites at once**

URL: http://genetics.bwh.harvard.edu/pph2/bgi.shtml

<img src="/images/blog/obtaining-protein-structures/4-29.png" width="500" height="418" alt="URL: http://genetics.bwh.harvard.edu/pph2/bgi.shtml (Figure 4-29)" loading="lazy" decoding="async" />

Prepare your data according to the format instructions in the red-circled area in the image above, fill in the corresponding fields, and submit it.

### SIFT

[SIFT website](https://sift.bii.a-star.edu.sg/)
[SIFT online prediction page](https://sift.bii.a-star.edu.sg/www/SIFT4G_vcf_submit.html)

It uses amino acid sequence homology and physical properties to predict whether an amino acid substitution affects protein function, and assesses how deleterious a gene variant is.
It can be run locally; you need to download the corresponding installation package and database, which you can find and download from the link on the official website. It can also be evaluated online, but online evaluation only provides predictions for **common species**; see the link above.

The evaluation interface is shown below:

<img src="/images/blog/obtaining-protein-structures/4-30.png" width="450" height="556" alt="The evaluation interface is shown below: (Figure 4-30)" loading="lazy" decoding="async" />

Input:
- Select the corresponding genome
- Upload a vcf file; the vcf file must contain the `INFO` column, as shown below

<img src="/images/blog/obtaining-protein-structures/4-31.png" width="600" height="197" alt="- Upload a vcf file; the vcf file must contain the INFO column, as shown below (Figure 4-31)" loading="lazy" decoding="async" />

Output:
- VCF File: the vcf file with INFO added; it does not include the needed information
- XLS File: scores and prediction results. There are many columns; pay attention to SIFT_SCORE and SIFT_PREDICTION

<img src="/images/blog/obtaining-protein-structures/4-32.png" width="500" height="113" alt="- XLS File: scores and prediction results. There are many columns; pay attention to SIFT_SCORE and SIFT_PREDICTION (Figure 4-32)" loading="lazy" decoding="async" />

SIFT_SCORE ranges from 0 to 1
- Score between 0 and 0.05: the variant site is deleterious and will change protein function; the smaller the value, the more likely it is to change protein function
- Score between 0.05 and 1: the variant site is benign; the closer the value is to 1, the smaller the effect on protein function.

SIFT_PREDICTION describes how deleterious the variant site is.
- TOLERATED: benign, with little effect on protein function
- DELETERIOUS: harmful, affecting protein function

### CADD

It combines multiple factors, such as allele polymorphism and variant pathogenicity, into a model that evaluates each variant site and assigns it a specific score, abbreviated **C-Scores**. The score given directly by the statistical model is called **RawScore**; the **higher** this value, the **higher the probability that the variant site is a deleterious mutation**.

For different sets of variant sites (such as the 1000G and ESP variant sets), the models differ because of differences in these factors, and **RawScore values cannot be compared directly between models**. That is why the concept of **scaled C-scores** was introduced. **RawScores** are sorted from largest to smallest, and **scaled C-scores** are calculated with `-10*log10(rank/total)`. Because this formula is similar to the definition of Phred, scaled C-scores are also called **PHRED**.

When analyzing potentially pathogenic variant sites, you usually **filter** on PHRED. The official recommendation is that **thresholds of 10, 15, and 20** are all acceptable; it is better to combine C-Scores with other experimental evidence to assess the pathogenicity of a variant site rather than simply apply a numerical filter.

CADD offers three ways to score:
1. Download locally

Download link: http://cadd.gs.washington.edu/download

2. Online annotation

Online annotation link: http://cadd.gs.washington.edu/score
Upload a vcf file and click **Upload variants**. You can submit up to 100,000 variant sites at a time.

<img src="/images/blog/obtaining-protein-structures/4-33.png" width="500" height="308" alt="Upload a vcf file and click Upload variants. You can submit up to 100,000 variant sites at a time. (Figure 4-33)" loading="lazy" decoding="async" />

3. Online lookup

Online lookup link: http://cadd.gs.washington.edu/snv
Fill in the corresponding information and click **Lookup variant** to return the query result.

<img src="/images/blog/obtaining-protein-structures/4-34.png" width="500" height="255" alt="Fill in the corresponding information and click Lookup variant to return the query result. (Figure 4-34)" loading="lazy" decoding="async" />

----

Notes:
1. First evaluate protein damage, then simulate damage to the 3D structure
2. SPDBV includes functions such as protein structure alignment and site-directed mutagenesis
3. VMD has similar functions as well. In my opinion, VMD is friendlier than SPDBV for beautifying protein 3D structures

----

References:
[1. Protein structure - Shandong University - Bioinformatics](https://www.jianshu.com/p/bd6dca2873f0)
[2. 3D Protein Structure Prediction, Result Interpretation, and Scoring](https://www.jianshu.com/p/f4e37c62399b)
[3. PolyPhen: Analyzing the Effects of Human Nonsynonymous Mutations on Proteins](https://www.jianshu.com/p/020314102f63) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[4. SIFT Score: Predicting the Effect of Gene Mutations on Protein Function](https://www.jianshu.com/p/48a147d7458f) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[5. Introduction to the CADD Database](https://www.jianshu.com/p/9b73eddd171f) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
