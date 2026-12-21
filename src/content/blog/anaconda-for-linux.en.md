---
postSlug: anaconda-for-linux
order: 15
title: "Anaconda for Linux: A Handy Tool"
description: "If you've installed software or configured environments on Linux, you know that calling Anaconda a lifesaver is no exaggeration! If you're curious—especially if you're a beginner—try installing software without conda and see for yourself."
date: 2020-05-09
category: "Linux & environments"
lang: en
draft: false
---
If you've installed software or configured environments on Linux, you know that calling Anaconda a lifesaver is no exaggeration! If you're curious—especially if you're a beginner—try installing software without conda and see for yourself.

## 1. Anaconda

### 1.1 What Is Anaconda?

Anaconda is an open-source package and environment manager built on Python. It can install different versions of software packages and their dependencies on the same machine and switch between environments.
The four key points are that it is based on Python and handles software management, package management, and environment management.

### 1.2 Downloading Anaconda

Visit the [official Anaconda website](https://www.anaconda.com/distribution/#download-section) and choose the download as shown in the screenshot below. (Note: versions below Python 3.0 will eventually be phased out, but some software hasn't yet been updated to 3.0 or higher, so the Python team released a transitional 2.7 version.)

<img src="/images/blog/anaconda-for-linux/15-1.png" width="500" height="268" alt="Visit the official Anaconda website and choose the download as shown in the screenshot below. (Note: versions below Python 3.0 will eventually be phased out, but some sof… (Figure 15-1)" loading="lazy" decoding="async" />

Anaconda's servers are overseas, so download speeds **may be slow in some locations**. To improve download speeds, you can use a mirror in China, such as the [USTC mirror](http://mirrors.ustc.edu.cn/) or the [Tsinghua mirror](https://mirrors.tuna.tsinghua.edu.cn/).
Either method downloads a file ending in `.sh`, which you can upload to the server to install. Of course, you can also download Anaconda directly on the server by entering the commands below.

```shell
# Download Anaconda from the official website
wget https://repo.anaconda.com/archive/Anaconda3-2018.12-Linux-x86_64.sh
# Download Anaconda from the USTC mirror (recommended)
wget http://mirrors.ustc.edu.cn/anaconda/archive/Anaconda3-5.3.1-Linux-x86_64.sh
```

Anaconda also has a stripped-down version called Miniconda. Since it contains only the basic software, this article does not recommend installing it on a server, to avoid having to install other commonly needed packages later. If you have your own setup planned out, feel free to ignore this.

### 1.3 Installing Anaconda

Enter the following command in the directory containing the installer to start the installation.

```shell
bash ./Anaconda3-5.3.1-Linux-x86_64.sh 
```

As shown below, during installation Anaconda asks you to choose whether to accept the license agreement, where to install it, and whether to add it to your environment variables.

<img src="/images/blog/anaconda-for-linux/15-2.png" width="500" height="360" alt="As shown below, during installation Anaconda asks you to choose whether to accept the license agreement, where to install it, and whether to add it to your environment va… (Figure 15-2)" loading="lazy" decoding="async" />

- Enter **yes** to accept the license agreement
- The installation location can be left at the default (`/home/user name/anaconda3`), or you can customize it to suit your preferences
- Many packages will be installed, so be patient. Avoid pressing **Enter** during installation just to check whether it has frozen, because **Enter** becomes the answer to the next prompt. For example, when asked whether to add Anaconda to your environment variables, pressing Enter selects the default, which is **no**
- Enter **yes** when asked whether to add Anaconda to your environment variables. If you accidentally enter **no**, you can add Anaconda to your environment variables with the command below

```shell
# Add Anaconda to your environment variables; use your own installation path
echo 'export PATH="/root/anaconda3/bin:$PATH"' >> ~/.bashrc
```

Finally, enter the following command to reload the configuration file (important!)

```shell
# Reload the Linux Bash configuration file
source ~/.bashrc
```

Type `conda` to check whether the installation succeeded. Seeing conda's help documentation means it succeeded.

### 1.4 Setting Up Channels

Anaconda's channels are hosted overseas by default, which is why Anaconda downloads are slow in China. You can speed up downloads by switching the channels to a mirror in China.

```shell
# Official channels
conda config --add channels bioconda
conda config --add channels msys2
conda config --add channels menpo
conda config --add channels peterjc123
conda config --add channels conda-forge
conda config --add channels pytorch
conda config --add channels r
conda config --add channels defaults
conda config --set show_channel_urls yes

# BFSU mirror
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/pkgs/free/ 
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/bioconda/ 
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/msys2/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/menpo/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/peterjc123/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/pkgs/main/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/conda-forge/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/cloud/pytorch/
conda config --add channels https://mirrors.bfsu.edu.cn/anaconda/pkgs/r/
conda config --set show_channel_urls yes
# Tsinghua mirror (down)
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/bioconda/
# USTC mirror (down)
conda config --add channels https://mirrors.ustc.edu.cn/anaconda/pkgs/free/
conda config --add channels https://mirrors.ustc.edu.cn/anaconda/pkgs/main/
conda config --set show_channel_urls yes
# Tencent mirror (down)
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/pkgs/free/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/bioconda/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/msys2/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/menpo/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/peterjc123/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/pkgs/main/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/conda-forge/
conda config --add channels https://mirrors.cloud.tencent.com/anaconda/cloud/pytorch/
conda config --set show_channel_urls yes
# View the channels that have been added
conda config --get channels 
# View conda's configuration information
conda info
```

## 2. Bioconda

Bioconda is a separate Anaconda channel created specifically for bioinformatics. It contains the vast majority of bioinformatics analysis software and basically all the commonly used tools.

### 2.1 Installing Software

```shell
# Search for a package
conda search <package name>
# Install the latest version by default
conda install <package name>
# Install a specific version
conda install <package name> = <version number>
# Remove a package
conda remove <package name>
```

Common tools include:

- FASTQ sequencing result quality control: fastqc
- Sequence trimming: fastx_toolkit
- Adapter removal: cutadapt
- Alignment software: bwa, bowtie, bowtie2
- RNA alignment software: tophat2, hisat2, star
- SAM/BAM file processing: samtools
- BED file processing: bedtools

Note: For software whose name you're unfamiliar with, look it up at [bioconda / packages](https://anaconda.org/bioconda/repo) to confirm the name before installing it.

### 2.2 Other Commands

```shell
# Update conda
conda update conda
# Update a package
conda update <package name>
# View the list of installed packages
conda list
# View a package's installation path
which <package name>    
```

## 3. Conda Sub-environments

### 3.1 Why Do We Need Sub-environments?

In practice, everyone has different habits: some people use py2, others use py3, and the software they use differs too. If you want to reproduce an analysis result, you need to create a new sub-environment. And when different projects require different software, creating a new sub-environment is equally necessary.
A sub-environment is like a virtual machine installed in Windows: you can install Linux or different versions of Windows inside it to meet different software installation requirements, and it won't affect the original system at all.

### 3.2 Commands for Sub-environments

```shell
# Create a sub-environment and specify Python version 2.7
conda create -n <sub environment name> python=2.7
# Activate the sub-environment
source activate <sub environment name>
# Exit the sub-environment
source deactivate
conda deactivate
# List sub-environments
conda info --envs
# Remove a sub-environment
conda remove -n <sub environment name> --all
```

Note:

- When you create a sub-environment, the system checks for the required software and packages and installs them
- Installing software in a sub-environment is the same as in the outer environment, and software installed in the sub-environment does **not** affect the outer environment
I recommend **one conda sub-environment per project**. This makes it clear which package versions a project used, which helps you rule out errors caused by mismatched versions later and makes it easier for others to take over or reproduce the project.

----

References:
[1. 100 Basic Questions in Bioinformatics — Bonus 2: Quickly Building a Bioinformatics Analysis Platform with Anaconda](https://zhuanlan.zhihu.com/p/35711429)
[2. Bioconda Software Installation](http://blog.genesino.com/2017/09/bioconda/)
[3. Managing Bioinformatics Software on Linux with Bioconda](https://zhuanlan.zhihu.com/p/25085567)
[4. Bioconda: A Great Helper for Bioinformatics Software](https://mp.weixin.qq.com/s?__biz=MzI1MjU5MjMzNA==&mid=2247483873&idx=1&sn=daa6dca017d2128ee53e6d49fbc4ee6c&chksm=e9e02840de97a156754d7774d559c2a6ac3a2dcabd5aaee777dc8b0ac81b178c98f36dd0faa2&scene=21#wechat_redirect)
[5. No Road Is Ever Walked in Vain; Every Step Counts](https://mp.weixin.qq.com/s?__biz=MzI1MjU5MjMzNA==&mid=2247484454&idx=1&sn=65484a705da7ab4aa0caa55ab4513e64&chksm=e9e02d87de97a491323d0c7f445f189545254dee2bacf1ff1324b7d5f07718de7fed3e900fa8&scene=21#wechat_redirect)
