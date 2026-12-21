---
postSlug: swiss-pdbviewer-guide
order: 18
title: "Swiss-PdbViewer简要说明"
description: "进入Swiss PDB Viewer官网，如下图指示来下载对应版本的软件，解压即用无需安装，双击spdbv.exe即可。"
date: 2020-05-14
category: "蛋白结构与分子模拟"
lang: zh
draft: false
---
## 1.Swiss-PdbViewer的下载

进入[Swiss PDB Viewer](https://spdbv.vital-it.ch/)官网，如下图指示来下载对应版本的软件，解压即用无需安装，双击`spdbv.exe`即可。

<img src="/images/blog/swiss-pdbviewer-guide/18-1.png" width="700" height="343" alt="进入Swiss PDB Viewer官网，如下图指示来下载对应版本的软件，解压即用无需安装，双击spdbv.exe即可。（图 18-1）" loading="lazy" decoding="async" />

## 2.文件的导入及保存

### 2.1 文件的导入

类似于VMDA软件的导入有两种方式：

- **拖拽**导入：将pdb文件直接拖拽至打开的程序主界面即可
- **点击**导入：点击`File`→`Open PDB File`后，在弹出的对话框中选择需要编辑的pdb文件，快捷键 `Control + O`

### 2.2 文件的保存

可以保存为多种形式，主要保存**pdb**和**png**格式文件。`File`中的`Save`下有`Current Layer`和`Image`分别保存为**pdb**和**png**格式文件。

## 3.主界面按钮简介

<img src="/images/blog/swiss-pdbviewer-guide/18-2.png" width="700" height="283" alt="3.主界面按钮简介（图 18-2）" loading="lazy" decoding="async" />

## 4.Wind中常用窗口简介

### 4.1 Control Panel

<img src="/images/blog/swiss-pdbviewer-guide/18-3.png" width="700" height="430" alt="4.1 Control Panel（图 18-3）" loading="lazy" decoding="async" />

其中每个选项下面的 **V** 通过鼠标**左键点击**或**左键拖动**来选中或移除。通过不同显示效果及颜色标记的组合来达到所需效果。

### 4.2 Layers Info

<img src="/images/blog/swiss-pdbviewer-guide/18-4.png" width="700" height="136" alt="4.2 Layers Info（图 18-4）" loading="lazy" decoding="async" />

其他选项中常见说明如下：

- sel 选中
- grp 分组
- vis 可见
- mov 可移动
- axis 显示坐标轴
- CA 显示α-碳原子
- O 显示骨架氧原子
- H 显示氢原子
- Hbnd 显示氢键
- Hdst 显示氢键间距离
- side 显示侧链
- AlnW 是否出现在比对窗口
- mdl 是否作为同源建模时的模板，星号表示作为模板
- SelGrp 每个分子中当前选中的基团数

### 4.3 Alignment

点击下图箭头所指按钮可以显示序列比对的详细信息。

<img src="/images/blog/swiss-pdbviewer-guide/18-5.png" width="700" height="354" alt="点击下图箭头所指按钮可以显示序列比对的详细信息。（图 18-5）" loading="lazy" decoding="async" />

## 5.Color选项

与Control Panel中类似，需要**先选择着色位置再进行着色**，color选项中提供了一些常用的选项，可以一键着色比Control Panel中着色要方便不少。建议先在Color中着色后，再通过Control Panel进行微调。

按照下图所示对着色位置进行选择后，再进行后续着色。

<img src="/images/blog/swiss-pdbviewer-guide/18-6.png" width="500" height="463" alt="按照下图所示对着色位置进行选择后，再进行后续着色。（图 18-6）" loading="lazy" decoding="async" />

### 5.1 CPK

将所有残基基团颜色恢复到标准状态。

- C原子：白色
- O原子：红色
- N原子：蓝色
- S原子：黄色

<img src="/images/blog/swiss-pdbviewer-guide/18-7.png" width="400" height="317" alt="- S原子：黄色（图 18-7）" loading="lazy" decoding="async" />

### 5.2 Type

根据氨基酸残基的化学类型着色。

- 无极性氨基酸：灰色
- 不带电极性氨基酸：黄色
- 带负电的氨基酸：红色
- 带正电的氨基酸：蓝色

<img src="/images/blog/swiss-pdbviewer-guide/18-8.png" width="400" height="342" alt="- 带正电的氨基酸：蓝色（图 18-8）" loading="lazy" decoding="async" />

### 5.3 B-factor

根据**B因子（温度因子）**着色。B因子对于一个原子来说指的是该原子在一般模型与其他模型的位置间的平均距离，反应分子各部分的摇摆性或活动性。

可以利用B因子来**判断其他模型与一般模型额一致性**。若所测模型中该原子位置**变化不大**用**深蓝色**显示，反之用**红色**显示。

<img src="/images/blog/swiss-pdbviewer-guide/18-9.png" width="400" height="338" alt="可以利用B因子来判断其他模型与一般模型额一致性。若所测模型中该原子位置变化不大用深蓝色显示，反之用红色显示。（图 18-9）" loading="lazy" decoding="async" />

###  5.4 Secondary Structure

根据不同二级结构着色，同一种二级结构使用相同的颜色。

- 螺旋（helix）：红色
- 折叠（strand）：黄色
- 无规卷曲（coil）：灰色

<img src="/images/blog/swiss-pdbviewer-guide/18-10.png" width="400" height="425" alt="- 无规卷曲（coil）：灰色（图 18-10）" loading="lazy" decoding="async" />

### 5.5 Secondary Structure Succession

根据不同的二级结构着色，同一种二级结构也使用不同颜色。

<img src="/images/blog/swiss-pdbviewer-guide/18-11.png" width="400" height="416" alt="根据不同的二级结构着色，同一种二级结构也使用不同颜色。（图 18-11）" loading="lazy" decoding="async" />

### 5.6 其他

- **Layer**：根据图层着色，一个蛋白结构即一个图层，在**比较几个蛋白结构**的时候使用
- **Chain**：根据主链着色
- **Accessibility**：根据每个氨基酸与周围溶剂接触程度着色，接触的少为蓝色，完全暴露在溶剂中为红色

## 6.比较蛋白结构

两种方式比较来实现不同蛋白三维结构间的拟合：

1. 通过主界面中的**叠加按钮**进行拟合，该操作是自主选择需要一一对应的3个原子来进行拟合
2. **Fit** 菜单中，**Magic Fit** 选项进行拟合，该选项主要是通过**序列信息**进行拟合，从而发现差异

----

**参考资料**：
swiss_pdb_viewer软件简介.pdf
Swiss-PdbViewer软件的使用.pdf
