---
postSlug: snakemake-workflows
order: 2
title: "Snakemake搭建数据分析流程"
description: "Snakemake是基于Python3来搭建数据分析流程的一种工具。非常适合处理大量需要按照一定模式处理的数据，不需要一步一步的输入指令来进行分析。"
date: 2019-03-12
category: "生信工具"
lang: zh
draft: false
---
Snakemake是基于**Python3**来搭建数据分析流程的一种工具。非常适合处理大量需要按照一定模式处理的数据，不需要一步一步的输入指令来进行分析。

## Snakemake的安装

由于Snakemake需要Python3的环境，所以一般使用时需要先创建一个py3的环境。关于子环境的创建见`Linux上的神器Anaconda.md`中的相关说明。

```shell
conda create -n py3 python==3.5 
source activate py3
# pip或conda安装均可
pip install snakemake
conda install snakemake
```

## Snakemake的编写

由于Snakemake基于py3，分析流程直接编写在`.py`文件中即可，本文分为两部分说明：`rule all`和`rule function`。

### `rule all`的编辑

`rule all`位于流程的起始部位，作用是获取所有待分析的数据文件名称来作为下一步`rule function`的`input`并且设置需要保留的文件，下面介绍两种编写方法。

#### 利用`expand`（推荐）

```python
# 用一个列表存储需要分析的数据名
SAMPLES = ['Sample1', 'Sample2']
# 用一个列表存储需要分析的数据名
rule all:
    input:
        expand('{sample}.txt', sample=SAMPLES)
# 分别打印出genome.fa、input.r1和input.r2并存储在{sample}.txt中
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

`expend`也可以提供多个参数列表

```python
SAMPLES = ['A', 'B']
expand("sorted_reads/{sample}.{replicate}.bam", sample=SAMPLES, replicate=[0, 1])
# ["sorted_reads/A.0.bam", "sorted_reads/A.1.bam", "sorted_reads/B.0.bam", "sorted_reads/B.1.bam"]
```

#### 利用`glob_wildcards`

假设fastq的目录结构如下：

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

`glob_wildcards`同样也可以接收多个表达式，假设该目录全是`.bam`文件。

```python
samples = ['A', 'B']
genome_builds = ['grch37', 'grch38']
(genome_builds, samples, ...) = glob_wildcards("{pattern1}/{pattern2}.whatever")
# 结果如下
#grch37/A.bam
#grch37/B.bam
#grch38/A.bam
#grch38/B.bam
```

### `rule function`的编辑

```python
# 使用bwa将序列map到参考基因上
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

上面代码为其中的一个示例模块，其中`input`、`output`和`shell`是必须部分，分别表示输入文件、输出文件和shell指令。

- 使用`{dif_part}`来表示名称不同的部分
- 内容部分需使用引号
- 多行中间需要使用逗号

#### `log`

设置输出日志。当工作流程教大时，每一步的日志建议保存，便于出错后的拍错。出错时只有`log`中定义的文件不会删掉。

#### `threads`

指定当前分析所使用**线程数**，和snakema中的`--cores`一起影响能否并行多个任务。

若设置`snakemake --cores 10`，总共分配10个核心，所以一次就只能运行一个占有8个核心的`bwa_map`，这样可以通过设置`threads`和`--cores`来控制任务数。

#### `params`

有时候shell命令还需要一些静态的参数设置。把这些参数放在`input`里会因为找不到文件而出错，所以需要专门的`params`用来设置这些参数。

#### `temp`

将文件标记成**临时文件**，在执行结束后自动删除。

#### `protected`

将文件标记成**受保护文件**，就是修改权限为`-r--r--r--`。

#### `wildcards`

上面代码中是`lambda wildcards: config["samples"][wildcards.sample]`而不是`config["samples"][wildcards.sample]`，这就需要知道Snakemake的工作流程，可以分为三个阶段：

- 在初始化阶段，工作流程会被解析，所有规则都会被实例化
- 在DAG阶段，也就是生成有向无环图，确定依赖关系的时候，所有的通配名部分都会被真正的文件名代替。
- 在调度阶段，DAG的任务按照顺序执行

也就是说在初始化阶段，我们是无法获知通配符所指代的具体文件名，必须要等到第二阶段，才会有wildcards变量出现。也就是说之前的出错的原因都是因为第一个阶段没通过。这个时候就需要输入函数推迟文件名的确定，可以用Python的匿名函数，也可以是普通的函数

#### `run`

snakemake也可以在规则里面写Python脚本，只需要把`shell`改成`run`，并且不需加引号。

## Snakemake的执行

### 运行前检查

```shell
snakemake -n pipline.py
snakemake -np pipline.py
snakemake -nr pipline.py
# --dryrun/-n: 不真正执行
# --printshellcmds/-p: 输出要执行的shell命令
# --reason/-r: 输出每条rule执行的原因
```

### 直接运行

```shell
snakemake -s pipline.py
# 执行pipline，也可不加 -s
snakemake -f pipline.py
# --forece/-f: 强制执行选定的目标，或是第一个规则，无论是否已经完成
snakemake -F pipline.py
# --forceall/-F: 也是强制执行，同时该规则所依赖的规则都要重新执行
snakemake -R some_rule
# --forecerun/-R TARGET: 重新执行给定的规则或生成文件。当你修改规则的时候，使用该命令
```

### 生成网络拓扑图

```shell
snakemake --dag pipline.py | dot -Tpdf > dag.pdf
# --dag: 生成依赖的有向图
snakemake --gui 0.0.0.0:2468
# --gui: 通过网页查看运行状态
```

<img src="/images/blog/snakemake-workflows/2-1.png" width="300" height="261" alt="Snakemake 工作流 DAG 示意图：两个样本分别经过 bwa_map、samtools_sort 和 samtools_index 三个节点" loading="lazy" decoding="async" />

### 集群执行

```shell
snakemake --cluster "qsub -V -cwd -q 投递队列" -j 10
# --cluster /-c CMD: 集群运行指令
## qusb -V -cwd -q， 表示输出当前环境变量(-V),在当前目录下运行(-cwd), 投递到指定的队列(-q), 如果不指定则使用任何可用队列
# --local-cores N: 在每个集群中最多并行N核
# --cluster-config/-u FILE: 集群配置文件
# -j：设置线程数
```

----

主要参考资料：
[1.20190309-使用SnakeMake搭建生信流程](https://www.bilibili.com/video/av45832590)
[2.snakemake--我最喜欢的流程管理工具](http://www.php-master.com/post/352109.html)
[3.利用snakemake搭建流程简明教程](https://adoubi.life/posts/2017-11-14/)
[4.手把手教你使用Snakemake搭建生信分析流程](https://mp.weixin.qq.com/s?src=11&timestamp=1552389348&ver=1480&signature=35h4qc5yeXPeiEVHX7XnaGTuKTLy-rV21-ifwKQQRyyE7InHDZH709ZqJSOhxRHt0tI8v*pkfbv5o1NCZUwIA4hX*QrLe389YUp5iFcXlwD6HOUT013NvD*gLutcuhlx&new=1)
[5.Executing Snakemake](https://snakemake.readthedocs.io/en/stable/executable.html)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）
