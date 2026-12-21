---
postSlug: mafft-quick-start
order: 10
title: "Getting Started with MAFFT (Windows)"
description: "When it comes to multiple sequence alignment, many people immediately think of ClustalW (ClustalX is the GUI version of ClustalW). There is another multiple sequence alignment program, MAFFT, that is at least as good as ClustalW (or ClustalX), if not better, in both speed (Muscle>MAFFT>ClustalW>T-Coffee) and accuracy (MAFFT>Muscle>T-Coffee>ClustalW). I therefore strongly recommend MAFFT for multiple sequence alignment."
date: 2020-04-17
category: "Bioinformatics tools"
lang: en
draft: false
---
When it comes to multiple sequence alignment, many people immediately think of ClustalW (ClustalX is the GUI version of ClustalW). There is another multiple sequence alignment program, MAFFT, that is at least as good as ClustalW (or ClustalX), if not better, in both speed (Muscle>MAFFT>ClustalW>T-Coffee) and accuracy (MAFFT>Muscle>T-Coffee>ClustalW). I therefore strongly recommend MAFFT for multiple sequence alignment.

## 1. Download

Download the version you need from the [MAFFT website](https://mafft.cbrc.jp/alignment/software/windows_without_cygwin.html). The image below shows the Windows version of MAFFT used in this tutorial.

<img src="/images/blog/mafft-quick-start/10-1.png" width="600" height="144" alt="Download the version you need from the MAFFT website. The image below shows the Windows version of MAFFT used in this tutorial. (Figure 10-1)" loading="lazy" decoding="async" />

Note:
- MAFFT requires no installation—just extract it and run it!!!
- The folder path after extraction must use **only English characters**; otherwise, MAFFT will not open properly!!!

## 2. Using MAFFT

1.In cmd, switch to the folder where you extracted MAFFT. I recommend using cmdhere to get there.
2.Open MAFFT. There are two official ways to open the MAFFT interface:
- **Double-click** `mafft.bat` in the mafft-win folder
- **Right-click** `mafft-signed.ps1`, then click `Run with PowerShell`

The MAFFT main window is shown below:

<img src="/images/blog/mafft-quick-start/10-2.png" width="600" height="369" alt="The MAFFT main window is shown below: (Figure 10-2)" loading="lazy" decoding="async" />

3.When prompted, enter the path to the input file.
In this tutorial, MAFFT was extracted directly to the desktop, and the sequence file to align is 1.fa. Enter the following command:

```cmd
# Using an absolute path is recommended; the exact path is up to you
C:\Users\yangp\Desktop\mafft-win\1.fas
```

<img src="/images/blog/mafft-quick-start/10-3.png" width="500" height="62" alt="In this tutorial, MAFFT was extracted directly to the desktop, and the sequence file to align is 1.fa. Enter the following command: (Figure 10-3)" loading="lazy" decoding="async" />

4.Enter the output file information as prompted.
You need to enter the output file name and the location where the output file will be saved.
In this tutorial, the output file is named 1.fa and placed in the mafft-win folder, so enter the following command:

```cmd
# Using an absolute path is recommended; the exact path is up to you
C:\Users\yangp\Desktop\mafft-win\1.fas
```

<img src="/images/blog/mafft-quick-start/10-4.png" width="500" height="78" alt="In this tutorial, the output file is named 1.fa and placed in the mafft-win folder, so enter the following command: (Figure 10-4)" loading="lazy" decoding="async" />

5.Choose the output format.
There are six formats to choose from. Pick the one that fits your needs; 3 or 4 is usually a good choice. (Note: if you plan to build a tree with FastTree in the next step, you must choose 3 or 4—FastTree does not support the other formats.)

<img src="/images/blog/mafft-quick-start/10-5.png" width="400" height="195" alt="There are six formats to choose from. Pick the one that fits your needs; 3 or 4 is usually a good choice. (Note: if you plan to build a tree with FastTree in the next ste… (Figure 10-5)" loading="lazy" decoding="async" />

6.Choose an alignment strategy.
Choose according to your needs. If you are not sure which one you need, just select `1. --auto`.

<img src="/images/blog/mafft-quick-start/10-6.png" width="400" height="217" alt="Choose according to your needs. If you are not sure which one you need, just select 1. --auto. (Figure 10-6)" loading="lazy" decoding="async" />

7.Do you need to add any other options?
If you don't need any, just press **Enter**. See Part 3 for details on the other options and MAFFT's commands.

<img src="/images/blog/mafft-quick-start/10-7.png" width="500" height="60" alt="If you don&#x27;t need any, just press Enter. See Part 3 for details on the other options and MAFFT&#x27;s commands. (Figure 10-7)" loading="lazy" decoding="async" />

8.Confirm the information above.
Enter **Y** to confirm.

<img src="/images/blog/mafft-quick-start/10-8.png" width="600" height="39" alt="Enter Y to confirm. (Figure 10-8)" loading="lazy" decoding="async" />

9.Run the alignment.
Wait for the alignment to finish. When it is done, the alignment results will be displayed. Press the spacebar to page down and Enter to move to the next line; once you reach the bottom, you will be prompted to press Enter to exit.

<img src="/images/blog/mafft-quick-start/10-9.png" width="500" height="218" alt="Wait for the alignment to finish. When it is done, the alignment results will be displayed. Press the spacebar to page down and Enter to move to the next line; once you r… (Figure 10-9)" loading="lazy" decoding="async" />

## 3. Detailed description of MAFFT commands

```cmd
# Enter the following command
mafft.bat -help
# The MAFFT help documentation will appear
High speed:
  % mafft in > out
  % mafft --retree 1 in > out (fast)

High accuracy (for <~200 sequences x <~2,000 aa/nt):
  % mafft --maxiterate 1000 --localpair  in > out (% linsi in > out is also ok)
  % mafft --maxiterate 1000 --genafpair  in > out (% einsi in > out)
  % mafft --maxiterate 1000 --globalpair in > out (% ginsi in > out)

If unsure which option to use:
  % mafft --auto in > out

--op # Gap opening penalty, default: 1.53
--ep # Offset (works like gap extension penalty), default: 0.0
--maxiterate # Maximum number of iterative refinement, default: 0
--clustalout :Output: clustal format, default: fasta
--reorder :Outorder: aligned, default: input order
--quiet :Do not report progress
--thread # Number of threads (if unsure, --thread -1)
--dash :Add structural information (Rozewicki et al, submitted)
```

## 4. Guide to the MAFFT web version

[MAFFT version 7 Online version](https://mafft.cbrc.jp/alignment/server/)

1.Open the web version at the address above and make the selections shown in the screenshot.

<img src="/images/blog/mafft-quick-start/10-10.png" width="600" height="301" alt="1.Open the web version at the address above and make the selections shown in the screenshot. (Figure 10-10)" loading="lazy" decoding="async" />

2.Be sure to enter a valid email address, because the results will be sent to that address.

3.The result email looks like the one below. Click the link to open the results page.

<img src="/images/blog/mafft-quick-start/10-11.png" width="600" height="146" alt="3.The result email looks like the one below. Click the link to open the results page. (Figure 10-11)" loading="lazy" decoding="async" />

4.Results page
Click **Fasta format**, copy all of its contents into a new txt file, save it, and change the file type from txt to fas (or a similar fasta-style format). The modified file can then be used directly with FastTree to build a tree.

<img src="/images/blog/mafft-quick-start/10-12.png" width="600" height="326" alt="Click Fasta format, copy all of its contents into a new txt file, save it, and change the file type from txt to fas (or a similar fasta-style format). The modified file c… (Figure 10-12)" loading="lazy" decoding="async" />

Note: The alignment result link is valid for **96 hours**!!!
