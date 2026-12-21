---
postSlug: rosetta-install-ubuntu
order: 33
title: "Installing Rosetta on Ubuntu"
description: "This post documents the process of installing Rosetta and the other software used to calculate the effect of mutations on the free energy of a complex."
date: 2020-12-16
category: "Protein structures & modeling"
lang: en
draft: false
---
This post documents the process of installing **Rosetta** and the other software used to calculate the effect of mutations on the free energy of a complex.

## 1 Downloading **Rosetta**

**Rosetta** must be purchased (**the academic edition is free**). The download process is similar to buying an e-book online: register an account, purchase access, and receive the download link along with the username and password for logging in.

① Click the link below to open the page shown in the screenshot, then click **Start Here** in the red circle on the left.
**URL:** https://www.rosettacommons.org/software/license-and-download

<img src="/images/blog/rosetta-install-ubuntu/33-1.png" width="1034" height="511" alt="URL: https://www.rosettacommons.org/software/license-and-download (Figure 33-1)" loading="lazy" decoding="async" />

② You will be taken to the page shown below. You can first click **Register** in the red box at the top and then click **ORDER NOW** to purchase after registering. Alternatively, you can click **ORDER NOW** directly; if you are not logged in, you will be redirected to register. To register, fill in the relevant information, copy the activation code from your email, and then set your account password.

<img src="/images/blog/rosetta-install-ubuntu/33-2.png" width="375" height="552" alt="② You will be taken to the page shown below. You can first click Register in the red box at the top and then click ORDER NOW to purchase after registering. Alternatively… (Figure 33-2)" loading="lazy" decoding="async" />

③ After you submit the order, a page containing the following information will appear. I recommend saving this information. The page provides the corresponding **pdf** file for download.

<img src="/images/blog/rosetta-install-ubuntu/33-3.png" width="1130" height="472" alt="③ After you submit the order, a page containing the following information will appear. I recommend saving this information. The page provides the corresponding pdf file f… (Figure 33-3)" loading="lazy" decoding="async" />

④ Open the link after the **URL** above in a browser. You need to enter the Username and **Password** shown above to reach the software version selection page below. You can choose between **Last Numbered Release** and **Weekly Releases**. **Weekly Releases**, as the name suggests, is the version that fixes known **bugs** every week, so releases are more frequent and more recent. Choose either version according to your needs; I chose **Rosetta 2020.46**.

<img src="/images/blog/rosetta-install-ubuntu/33-4.png" width="978" height="469" alt="④ Open the link after the URL above in a browser. You need to enter the Username and Password shown above to reach the software version selection page below. You can choo… (Figure 33-4)" loading="lazy" decoding="async" />

⑤ Click the lower red box in the screenshot above to reach the final download page. This time I downloaded the source-code release, **Rosetta 2020.46 source**, and also the 300 MB **Rosetta 2020.46 Online User Guide**. Because the files are large, **I strongly recommend performing an MD5 check**. The checksums are listed under **MD5 checksum of all files**.

<img src="/images/blog/rosetta-install-ubuntu/33-5.png" width="722" height="367" alt="⑤ Click the lower red box in the screenshot above to reach the final download page. This time I downloaded the source-code release, Rosetta 2020.46 source, and also the 3… (Figure 33-5)" loading="lazy" decoding="async" />

## 2 Downloading and installing **SCons**

Because **Rosetta** recommends compiling with **SCons**, you can install SCons while **Rosetta** is downloading. The link below opens the **SCons** download page.

**SCons Download page**: https://scons.org/pages/download.html

```shell
wget https://nchc.dl.sourceforge.net/project/scons/scons/4.0.0/scons-4.0.0.tar.gz
tar -zxvf scons-4.0.0.tar.gz
cd SCons-4.0.0
python setup.py install
scons --help
```

Note that installing **SCons** requires **python3**!

## 3 Installing **openbabel**

While you wait for **Rosetta** to download, you can also install the software for converting **pdb** to **mol2**, which will be needed later. If you only want to install **Rosetta**, skip this step.

```shell
mamba install openbabel
conda install openbabel
```

If you prefer a source installation, see **Reference 4**.

## 4 Installing **Rosetta**

First, set up the environment variables. `ROSETTA` should be followed by the path where **rosetta_src_2020.46.61480_bundle.tgz** was extracted; leave the rest unchanged. Then copy the block directly into `~/.bashrc` and `source` it.

```shell
#Rosetta
export ROSETTA=/data/yangpp/soft/rosetta_src_2020.46.61480_bundle
export ROSETTA3_DB=$ROSETTA/main/database
export ROSETTA_BIN=$ROSETTA/main/source/bin
export PATH=$PATH:$ROSETTA_BIN
export LD_LIBRARY_PATH=$ROSETTA/main/source/bin:$LD_LIBRARY_PATH
```

After the environment variables are configured, you can start the installation. The steps are as follows:

```shell
# download and unzip
wget https://www.rosettacommons.org/download.php?token=a64t4Q78m&file=rosetta_src_2020.46.61480_bundle.tgz
tar -zxvf rosetta_src_2020.46.61480_bundle.tgz
cd rosetta_src_2020.46.61480_bundle/main/source

# install release
scons -j40 mode=release bin

# test release
./test/run.py -j 40 --one
```

Note:
① The `-j` after `scons` sets the number of threads to use. In this run, **40** threads took about **10** minutes to compile, which means **a single thread** would take **400 minutes**. That is rather slow, so use as many threads as your setup allows.
② By default, `scons` uses **GCC** to compile, but you can also compile with Clang by adding `cxx=clang` at the end. Before installing Rosetta, you can run `g++ --version` and `clang --version` to check whether **GCC** or **Clang** is installed. In this run, only **GCC** was present on the system, so I installed Rosetta using the commands above.
③ If the final **test** step finishes with **All tests passed**, the installation was successful.

The installation is complete. No errors occurred during this installation, so I did not record any troubleshooting steps. If you encounter an error, see **Reference 3** and **Reference 6**.

## 5 How **Rosetta** commands are named

Finally, I should explain how **Rosetta** commands are named, because the names change depending on how Rosetta was installed!!!

Using the `antibody` command below as an example, the name can be split into three parts by `.`, and the name differs depending on the compilation method:
`antibody.default.linuxgccrelease`: the result of this compilation. The middle part is **default** because the program was compiled with the default parameters, and the final part tells you that this version was compiled with **GCC** on **Linux**.
`antibody.mpi.linuxgccrelease`: the middle part is **mpi** because `extras=mpi` was appended when running `scons`.
`antibody.mpi.linuxclangrelease`: this differs from the previous one in that it was compiled with **Clang**.
`antibody.static.linuxgccrelease`: this one uses a different downloaded installation package, **rosetta_bin_linux_2020.46.61480_bundle**, so the middle part is **static**.

----

**References:**
[1.Rosetta download](https://www.rosettacommons.org/software/license-and-download)
[2.Getting started](https://www.rosettacommons.org/docs/latest/getting_started/Getting-Started)
[3.Setting up Rosetta 3](https://www.rosettacommons.org/docs/latest/build_documentation/Build-Documentation#dependencies)
[4.Install Open Babel](https://open-babel.readthedocs.io/en/latest/Installation/install.html)
[5.Open Babel 3.0.1 documentation](https://open-babel.readthedocs.io/en/latest/Command-line_tools/babel.html)
[6.Installing Rosetta on CentOS 7](https://zhuanlan.zhihu.com/p/58384830)
