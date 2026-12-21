---
postSlug: r-python-starter-pack
order: 13
title: "R and Python Starter Pack (Windows)"
description: "This article mainly covers how to install R and Python, along with a few recommended IDEs."
date: 2020-05-03
category: "Linux & environments"
lang: en
draft: false
---
This article mainly covers how to install R and Python, along with a few recommended IDEs.

## 1. Installing R and RStudio

- Install R first, then RStudio
- Double-click the exe and follow the prompts; the default settings will work

## 2. Installing and Using Python

I recommend installing Anaconda directly. It comes with Python, commonly used packages, and Jupyter Notebook, so it is very convenient and beginner-friendly.

### 2.1 Downloading Anaconda

Because Anaconda's servers are located overseas, downloading directly from the official website is **very slow**. I recommend using a mirror in China, such as the USTC, Tsinghua, or Alibaba Cloud mirrors.

The USTC Anaconda mirror (choose the download for your operating system):
https://mirrors.ustc.edu.cn/anaconda/archive/

Anaconda installation notes

- The installation path must not contain spaces (spaces can cause all sorts of unexpected errors later)
- In the installer, check the box to add Anaconda to your environment variables (PATH) so you don't have to set them up yourself later
- Anaconda takes up a fair amount of space, so installing it on the C: drive is not recommended (if you're made of money, feel free to ignore this!)

Anaconda comes with Python preinstalled. Next, you need a handy IDE for writing Python code. The two most widely used IDEs are **PyCharm** and **Jupyter Notebook**. **Jupyter Notebook** is a Python IDE bundled with Anaconda; once customized, it's every bit as convenient as PyCharm and lets you write Python in an attractive, readable format for others.
I personally recommend the Jupyter Notebook IDE. (If you'd rather use PyCharm, you can look up the relevant information yourself; I won't cover it here.)

### 2.2 A Brief Introduction to Jupyter Notebook and Installing Related Plugins

#### 2.2.1 Entering Jupyter Notebook

Open the cmd window and switch to the directory you want to edit (type `cd C:\destop`), then type `jupyter notebook` and press Enter. After a few seconds, your default browser will open the Jupyter Notebook main interface, and you can start working (**there's a handy cmd tool at the end of this article**). The screenshot below shows the main interface and its features.

**Note**: While using Jupyter Notebook, **do not** close the cmd window

<img src="/images/blog/r-python-starter-pack/13-1.png" width="1437" height="451" alt="Note: While using Jupyter Notebook, do not close the cmd window (Figure 13-1)" loading="lazy" decoding="async" />

####  2.2.2 Using Jupyter Notebook

The screenshot below briefly explains the editor interface.

<img src="/images/blog/r-python-starter-pack/13-2.png" width="1440" height="424" alt="Editor interface" loading="lazy" decoding="async" />

For more on using Jupyter Notebook, see the link below (I highly recommend reading it in detail):
[A Guide to Jupyter Notebook: Introduction, Installation, and Usage](https://www.jianshu.com/p/91365f343585)

#### 2.2.3 Exiting Jupyter Notebook

First close the editor in the browser, then switch to the cmd window and press `Control + C`. Wait a few seconds for it to exit, or simply close the cmd window without waiting.

####  2.2.4 Enabling Code Completion in Jupyter Notebook

1. Open the cmd window (you can simply type the commands in the initial cmd window)
1. Install nbextensions and nbextensions_configurator by entering the following commands

```cmd
#install nbextensions
pip install --user jupyter_contrib_nbextensions -i https://pypi.mirrors.ustc.edu.cn/simple
jupyter contrib nbextension install --user
#install nbextensions_configurator
pip install --user jupyter_nbextensions_configurator 
jupyter nbextensions_configurator enable --user
```

After installation, start Jupyter. You'll see an extra `Nbextensions` tab; enter the `Nbextensions` tab page to reach the Jupyter extension center. Check `Hinterland` to enable automatic completion, and then you can happily write code.

**Other optional features**
The extension center has many other useful features:

- Code folding: Codefolding
- Heading folding: Collapsible Headings
- Code formatting: install **yadf** (run `pip install yadf` in cmd), then check **Code prettify** in the extension center. Click the heading to set your own keyboard shortcut.
- Check `Table of Contents ⑵` to generate a **table of contents** in Markdown

Reference:
[Jupyter Notebook code autocompletion](https://blog.csdn.net/qq_37087781/article/details/85110040)

####  2.2.5 Changing the Jupyter Notebook Theme

##### Installing a theme

The default Jupyter Notebook theme is too plain for my taste—at least it doesn't match my aesthetic—and the font and font size can't be adjusted freely. Here's how to change the theme.

1. Open the cmd window (you can type the commands right in the initial cmd window)
1. Install the theme by running the following code in cmd

```cmd
pip install --upgrade jupyterthemes
```

**Note:**

- If you see a warning that your pip version is too old, run the following command
`python -m pip install --upgrade pip`
- If you're prompted to try `--user`, that's a permissions issue; just run the following command
`python -m pip install --upgrade pip --user`

##### Viewing themes

Run `jt -l` in cmd to see how many themes are available.

I made the following adjustments to my liking:
I enlarged the font, widened the editing area, changed the font, and changed the colors... (try it and see for yourself)
The adjustment command is as follows:
`jt -t grade3 -f fira -fs 13 -cellw 90% -ofs 11 -dfs 11 -T`

If you want to customize it yourself, see the parameter descriptions in the links below:
[Changing the Jupyter Notebook theme, font, font size, and more](https://blog.csdn.net/qq_30565883/article/details/79444750)
[Jupyter Notebook theme and font settings, plus automatic code completion](https://www.cnblogs.com/qiuxirufeng/p/9609031.html)

#### 2.2.6 Connecting Jupyter Notebook to conda

In the Conda tab you can perform a variety of operations on conda environments and packages. The conda interface is shown below. (I never got it working myself—this is for whoever has better luck!!!)

<img src="/images/blog/r-python-starter-pack/13-3.png" width="1286" height="640" alt="In the Conda tab you can perform a variety of operations on conda environments and packages. The conda interface is shown below. (I never got it working myself—this is fo… (Figure 13-3)" loading="lazy" decoding="async" />

- Install
`conda install nb_conda`
- If you get a CondaHTTPError, you need to configure a mirror; the commands below should fix it

```
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/msys2/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --set show_channel_urls yes
```

If it still fails, you can refer to the link below:
[CondaHTTPError: HTTP 000 CONNECTION FAILED for url](https://blog.csdn.net/ada0915/article/details/78529877)

#### 2.2.7 Connecting Jupyter Notebook to R (I recommend using RStudio to write R)

Open RStudio and run the following code; once it runs successfully, R will be connected.

```
# Install the required R packages and wait patiently
install.packages(c('repr', 'IRdisplay', 'evaluate', 'crayon', 'pbdZMQ', 'devtools', 'uuid', 'digest'))
devtools::install_github('IRkernel/IRkernel')
# Choose as appropriate (installing system-wide is recommended)
IRkernel::installspec() # Install for the current user only
IRkernel::installspec(user = FALSE) # Install system-wide
```

#### 2.2.8 The cmdhere cmd Utility (Highly Recommended)

cmdhere mainly adds a cmdhere option to the right-click menu, so you don't have to switch to the target directory in cmd. It makes opening cmd in any directory much more convenient.

- Create a new txt file named cmdhere
- Copy the code below into the txt file

```
REGEDIT4
 
[HKEY_CLASSES_ROOT\*\shell\cmdhere]
@="Cmd&Here"
 
[HKEY_CLASSES_ROOT\*\shell\cmdhere\command]
@="cmd.exe /c start cmd.exe /k pushd \"%L\\..\""
 
[HKEY_CLASSES_ROOT\Folder\shell\cmdhere]
@="Cmd&Here"
 
[HKEY_CLASSES_ROOT\Folder\shell\cmdhere\command]
@="cmd.exe /c start cmd.exe /k pushd \"%L\""
```

- After saving, change the file type from **txt** to **reg**, and click **Confirm Change** in the dialog that appears
- Double-click to run it. Once it finishes, right-click any folder or file and a cmdhere option will appear, meaning the setup succeeded

**A few notes:**

- Right-clicking a **folder** and choosing cmdhere switches cmd to that **folder**
- Right-clicking a **file** and choosing cmdhere switches cmd to the **file's location**
- A ready-made **cmdhere.reg** is also included in the folder

## 3. An Introduction to Markdown

After reading this long document, did you notice how clean the layout is? Did you wonder how it was made in Word? If you did, the next few minutes will clear up that mystery.
This document was written in **Markdown**. Markdown's philosophy is **simple and easy to read**: with just a little syntax, you can produce results like this document and save them as PDF, HTML, doc, and other formats. That makes writing in Markdown more **comfortable and convenient** than writing in Word.

### 3.1 Typora

There are many applications that support Markdown. Jupyter Notebook supports it, but it doesn't support all Markdown syntax. There are other dedicated applications too; I recommend **Typora**, which supports Windows, macOS, and Linux, fully supports all Markdown syntax, and has a very clean interface.

-

### 3.2 Markdown Syntax

The **most common Markdown syntax** includes:

**Headings, emphasis, images, and links**, blockquotes, code, tables, horizontal rules, footnotes, and font sizes.

[Common Markdown Syntax (Personal Summary)](https://www.jianshu.com/p/82e730892d42) (**must-read** for getting started with Markdown)
[A Collection of Markdown Syntax (2017)](https://www.jianshu.com/p/b03a8d7b1719) (⚠️ Broken link: HTTP 404, checked on 2026-12-20) (must-read for advanced use)
