---
postSlug: snakemake-workflows
order: 2
title: "Building Data Analysis Pipelines with Snakemake"
description: "Snakemake is a tool for building data analysis pipelines based on Python 3. It is well suited to handling large amounts of data that need to be processed in a certain pattern, without having to enter commands step by step to carry out the analysis."
date: 2019-03-12
category: "Bioinformatics tools"
lang: en
draft: false
---
Snakemake is a tool for building data analysis pipelines based on **Python 3**. It is well suited to handling large amounts of data that need to be processed in a certain pattern, without having to enter commands step by step to carry out the analysis.

## Installing Snakemake

Because Snakemake requires a Python 3 environment, you generally need to create a py3 environment before using it. For details on creating a sub-environment, see the relevant instructions in `Linux上的神器Anaconda.md`.

```shell
conda create -n py3 python==3.5 
source activate py3
# Either pip or conda can install it
pip install snakemake
conda install snakemake
```

## Writing Snakemake Workflows

Because Snakemake is based on Python 3, the pipeline can be written directly in a `.py` file. This article explains two parts: `rule all` and `rule function`.

### Editing `rule all`

`rule all` is at the start of the workflow. Its job is to collect the names of all data files to be analyzed as the `input` for the next step, `rule function`, and to specify which files should be kept. Two ways to write it are described below.

#### Using `expand` (recommended)

```python
# Store the names of the data to analyze in a list
SAMPLES = ['Sample1', 'Sample2']
# Store the names of the data to analyze in a list
rule all:
    input:
        expand('{sample}.txt', sample=SAMPLES)
# Print genome.fa, input.r1, and input.r2 separately and store them in {sample}.txt
rule quantify_genes:
    input:
        genome = 'genome.fa',
        r1 = 'fastq/{sample}.R1.fastq.gz',
        r2 = 'fastq/{sample}.R2.fastq.gz'
    output:
        '{sample}.txt'
    shell:
        'echo {input.genome} {input.r1} {input.r2} > {output}'
```

`expand` can also take multiple parameter lists

```python
SAMPLES = ['A', 'B']
expand("sorted_reads/{sample}.{replicate}.bam", sample=SAMPLES, replicate=[0, 1])
# ["sorted_reads/A.0.bam", "sorted_reads/A.1.bam", "sorted_reads/B.0.bam", "sorted_reads/B.1.bam"]
```

#### Using `glob_wildcards`

Suppose the fastq directory structure is as follows:

```shell
fastq
├── Sample1.R1.fastq.gz
├── Sample1.R2.fastq.gz
├── Sample2.R1.fastq.gz
└── Sample2.R2.fastq.gz
```

```python
from os.path import join
# A Snakemake regular expression matching the forward mate FASTQ files.
SAMPLES, = glob_wildcards(join('fastq', '{sample,Samp[^/]+}.R1.fastq.gz'))

# Patterns for the 1st mate and the 2nd mate using the 'sample' wildcard.
PATTERN_R1 = '{sample}.R1.fastq.gz'
PATTERN_R2 = '{sample}.R2.fastq.gz'
```

`glob_wildcards` can also take multiple expressions. Suppose the directory contains only `.bam` files.

```python
samples = ['A', 'B']
genome_builds = ['grch37', 'grch38']
(genome_builds, samples, ...) = glob_wildcards("{pattern1}/{pattern2}.whatever")
# The results are as follows
#grch37/A.bam
#grch37/B.bam
#grch38/A.bam
#grch38/B.bam
```

### Editing `rule function`

```python
# Use bwa to map the sequences to the reference genome
rule bwa_map:
    input:
        "data/genome.fa",
        lambda wildcards: config["samples"][wildcards.sample]
    output:
        temp("mapped_reads/{sample}.bam")
    params:
        rg = "@RG\tID:{sample}\tSM:{sample}"
    log:
        "logs/bwa_mem/{sample}.log"
    threads: 8
    shell:
        "(bwa mem -R '{params.rg}' -t {threads} {input} | "
        "samtools view -Sb - > {output}) 2> {log}"
```

The code above is an example of one such module. `input`, `output`, and `shell` are required parts, specifying the input files, output files, and shell command, respectively.

- Use `{dif_part}` to represent the part whose name differs
- The content must be enclosed in quotes
- Separate multiple entries with commas

#### `log`

Set the output log. When a workflow is large, it is advisable to save a log for each step so you can troubleshoot errors more easily. When an error occurs, only the files defined in `log` are not deleted.

#### `threads`

Specifies the number of **threads** used by the current analysis. Together with `--cores` in Snakemake, it determines whether multiple tasks can run in parallel.
For example, `snakemake --cores 10` allocates 10 cores in total, so only one `bwa_map` that uses 8 cores can run at a time. In this way, you can control the number of tasks by setting `threads` and `--cores`.

#### `params`

Sometimes a shell command also needs some static parameter settings. Putting these parameters in `input` would cause an error because the files cannot be found, so the dedicated `params` section is used to set them.

#### `temp`

Marks a file as a **temporary file**, which is deleted automatically after execution finishes.

#### `protected`

Marks a file as a **protected file** by changing its permissions to `-r--r--r--`.

#### `wildcards`

In the code above, the value is `lambda wildcards: config["samples"][wildcards.sample]` rather than `config["samples"][wildcards.sample]`. This requires an understanding of how Snakemake works, which can be divided into three phases:

- During the initialization phase, the workflow is parsed and all rules are instantiated
- In the DAG phase, that is, when the directed acyclic graph is generated and dependencies are determined, all wildcard parts are replaced with actual file names.
- In the scheduling phase, tasks in the DAG are executed in order

In other words, during the initialization phase, we cannot know the specific file names the wildcards refer to; we have to wait until the second phase for the wildcards variable to appear. That is also why the earlier errors occurred: the first phase failed. At this point, an input function is needed to delay the determination of the file names, which can be either a Python anonymous function or an ordinary function.

#### `run`

Snakemake also allows you to write Python scripts inside rules; just change `shell` to `run`, and no quotes are needed.

## Running Snakemake

### Checking Before Running

```shell
snakemake -n pipline.py
snakemake -np pipline.py
snakemake -nr pipline.py
# --dryrun/-n: do not actually execute
# --printshellcmds/-p: print the shell commands to be executed
# --reason/-r: print the reason each rule is executed
```

### Running Directly

```shell
snakemake -s pipline.py
# Run pipline; -s can also be omitted
snakemake -f pipline.py
# --force/-f: force execution of the selected target or the first rule, whether or not it has already been completed
snakemake -F pipline.py
# --forceall/-F: also forces execution, and all rules that this rule depends on are rerun as well
snakemake -R some_rule
# --forcerun/-R TARGET: rerun the given rule or generated files. Use this command when you change a rule
```

### Generating a Network Topology Diagram

```shell
snakemake --dag pipline.py | dot -Tpdf > dag.pdf
# --dag: generate the directed graph of dependencies
snakemake --gui 0.0.0.0:2468
# --gui: view the run status in a web browser
```

<img src="/images/blog/snakemake-workflows/2-1.png" width="300" height="261" alt="A Snakemake workflow DAG showing two samples passing through bwa_map, samtools_sort and samtools_index" loading="lazy" decoding="async" />

### Running on a Cluster

```shell
snakemake --cluster "qsub -V -cwd -q 投递队列" -j 10
# --cluster /-c CMD: cluster execution command
## qsub -V -cwd -q: export the current environment variables to the job (-V), run in the current directory (-cwd), and submit to the specified queue (-q); if no queue is specified, any available queue is used
# --local-cores N: run at most N cores in parallel in each cluster
# --cluster-config/-u FILE: cluster configuration file
# -j: set the number of threads
```

----

Main references:
[1. 20190309 - Building a Bioinformatics Pipeline with Snakemake](https://www.bilibili.com/video/av45832590)
[2. Snakemake: My Favorite Workflow Management Tool](http://www.php-master.com/post/352109.html)
[3. A Concise Tutorial on Building Pipelines with Snakemake](https://adoubi.life/posts/2017-11-14/)
[4. Step-by-Step Guide to Building a Bioinformatics Analysis Pipeline with Snakemake](https://mp.weixin.qq.com/s?src=11&timestamp=1552389348&ver=1480&signature=35h4qc5yeXPeiEVHX7XnaGTuKTLy-rV21-ifwKQQRyyE7InHDZH709ZqJSOhxRHt0tI8v*pkfbv5o1NCZUwIA4hX*QrLe389YUp5iFcXlwD6HOUT013NvD*gLutcuhlx&new=1)
[5. Executing Snakemake](https://snakemake.readthedocs.io/en/stable/executable.html) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
